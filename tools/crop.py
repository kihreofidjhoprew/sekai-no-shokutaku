#!/usr/bin/env python3
"""ブラウザのスクリーンショットから画像部分だけを切り出し、サイト用サイズに整える。
使い方: python3 tools/crop.py <screenshot.png> <出力パス> <square|wide|flag> [元画像の表示サイズ 例 960x720]
  表示サイズはページタイトル末尾の (960×720) を指定すると、暗い画像でも正確に切り出せる。
  square: 600x600 JPEG(料理の写真)  wide: 960x540 JPEG(歴史・背景の写真)  flag: 高さ72pxのPNG(国旗)
画像を直接開いたページ(暗い背景の中央に画像)を撮ったスクリーンショットを想定。"""
import sys
from PIL import Image, ImageChops
src,dst,mode=sys.argv[1],sys.argv[2],sys.argv[3]
im=Image.open(src).convert('RGB')
if len(sys.argv)>4:
    nw,nh=map(int,sys.argv[4].lower().split('x'));VW,VH=im.size
    sc=min(1,VW/nw,VH/nh);dw,dh=round(nw*sc),round(nh*sc);l,t=(VW-dw)//2,(VH-dh)//2
    im=im.crop((l,t,l+dw,t+dh));box=None
else:
    bg=Image.new('RGB',im.size,im.getpixel((2,2)))
    diff=ImageChops.difference(im,bg).convert('L').point(lambda v:255 if v>18 else 0)
    box=diff.getbbox()
    if not box: sys.exit('画像部分が見つかりません')
    im=im.crop(box)
w,h=im.size
print('切り出した画像:',w,'x',h)
if mode=='flag':
    im=im.resize((max(1,round(w*72/h)),72),Image.LANCZOS);im.save(dst,optimize=True);print('保存',dst,im.size);sys.exit()
W,H=(600,600) if mode=='square' else (960,540)
if min(w/W,h/H)<0.6: print('注意: 元画像が小さく、拡大でぼやけます',file=sys.stderr)
s=max(W/w,H/h);cw,ch=W/s,H/s;l,t=(w-cw)/2,(h-ch)/2
im=im.crop((round(l),round(t),round(l+cw),round(t+ch))).resize((W,H),Image.LANCZOS)
im.save(dst,quality=82,optimize=True,progressive=True);print('保存',dst,im.size)
