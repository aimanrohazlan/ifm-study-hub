"""Extract the figures embedded in the Eun textbook .pptx decks.

Writes assets/img/eun/ch<NN>/s<NN>-<k>.webp (<= 1200px wide) and merges
{deck, slide, file, title} entries into tools/out/slide-index.json.
Run: C:\\ProgramData\\anaconda3\\python.exe -I tools/extract_pptx_media.py
"""
import io
import json
import os
import re
import sys
import zipfile

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.abspath(os.path.join(ROOT, '..', 'Study Materials'))
OUT = os.path.join(ROOT, 'assets', 'img', 'eun')
INDEX = os.path.join(ROOT, 'tools', 'out', 'slide-index.json')
MIN_BYTES = 20 * 1024  # skip logos and icons

T_RE = re.compile(r'<a:t>([^<]*)</a:t>')


def slide_no(name):
    return int(re.search(r'slide(\d+)\.xml', name).group(1))


def main():
    index = json.load(open(INDEX, encoding='utf-8')) if os.path.exists(INDEX) else []
    total = 0
    for fname in sorted(os.listdir(SRC)):
        m = re.search(r'_Ch(\d+)_', fname, re.I)
        if not (fname.lower().endswith('.pptx') and m):
            continue
        ch = int(m.group(1))
        deck = f'eun-ch{ch:02d}'
        index = [e for e in index if e.get('deck') != deck]
        z = zipfile.ZipFile(os.path.join(SRC, fname))
        out_dir = os.path.join(OUT, f'ch{ch:02d}')
        os.makedirs(out_dir, exist_ok=True)
        seen = set()
        rels = [n for n in z.namelist() if re.match(r'ppt/slides/_rels/slide\d+\.xml\.rels$', n)]
        for rel in sorted(rels, key=slide_no):
            s = slide_no(rel)
            xml = z.read(f'ppt/slides/slide{s}.xml').decode('utf-8', 'ignore')
            texts = [t.strip() for t in T_RE.findall(xml) if t.strip()]
            title = texts[0] if texts else ''
            if title.startswith('Accessibility Content') or 'Extended Description' in ' '.join(texts[:2]):
                continue
            targets = re.findall(r'Target="\.\./media/([^"]+)"', z.read(rel).decode('utf-8', 'ignore'))
            k = 0
            for t in targets:
                media = 'ppt/media/' + t
                if media in seen or media not in z.namelist():
                    continue
                data = z.read(media)
                if len(data) < MIN_BYTES or not re.search(r'\.(png|jpe?g|gif|bmp|tiff?)$', t, re.I):
                    continue
                seen.add(media)
                k += 1
                img = Image.open(io.BytesIO(data))
                if img.mode not in ('RGB', 'RGBA'):
                    img = img.convert('RGBA')
                if img.width > 1200:
                    img = img.resize((1200, round(img.height * 1200 / img.width)))
                out = os.path.join(out_dir, f's{s:02d}-{k}.webp')
                img.save(out, 'WEBP', quality=80)
                index.append({'deck': deck, 'slide': s, 'file': os.path.relpath(out, ROOT).replace('\\', '/'),
                              'title': title, 'text': ' '.join(texts)[:400]})
                total += 1
        print(f'{deck}: {len([e for e in index if e["deck"] == deck])} figures')
    os.makedirs(os.path.dirname(INDEX), exist_ok=True)
    json.dump(index, open(INDEX, 'w', encoding='utf-8'), indent=1)
    print('total', total)


if __name__ == '__main__':
    sys.exit(main())
