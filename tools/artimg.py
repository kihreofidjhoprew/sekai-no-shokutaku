#!/usr/bin/env python3
"""特集記事の写真(site/art-*)を、長い辺 1600px・JPEG品質82 に縮める。webp.py の前に実行。"""
import os, sys
from PIL import Image, ImageOps
d = sys.argv[1]
for n in os.listdir(d):
    if not n.startswith('art-') or not n.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
        continue
    p = os.path.join(d, n)
    im = ImageOps.exif_transpose(Image.open(p))
    im.thumbnail((1600, 1600))
    if n.lower().endswith(('.jpg', '.jpeg')):
        im.convert('RGB').save(p, 'JPEG', quality=82, optimize=True)
    else:
        im.save(p)
    print('縮小:', n, im.size)
