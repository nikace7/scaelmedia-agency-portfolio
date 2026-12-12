"""Builds the Scael Media logo files in public/ from the site's own fonts, with the text turned into outlines so the
SVGs look the same anywhere (no font needed). Run from site/:  python scripts/make-logo.py  then  node scripts/make-icons.mjs

Concept 1 (the partner's original, refined): the two-piece S mark, lowercase "scael" in Newsreader, and "MEDIA" in
JetBrains Mono spread to the same width. Geometry follows the original: two 2.5:1 half-pills with a thin gap; the mark's
top meets the ascender of the l and its bottom meets the baseline of MEDIA.
"""
import io
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FILES = Path('node_modules/@fontsource-variable')
OUT = Path('public')
INK, BONE, AMBER, ASH = '#0A0908', '#EEE8DC', '#F0A848', '#8E877C'


def font(path, wght):
    f = TTFont(path)
    return instantiateVariableFont(f, {'wght': wght}) if 'fvar' in f else f


serif = font(FILES / 'newsreader/files/newsreader-latin-wght-normal.woff2', 500)
mono = font(FILES / 'jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2', 400)


def glyph(f, ch):
    return f.getBestCmap()[ord(ch)]


def outline(f, ch, x, base, size):
    """SVG path data for one character, scaled to `size` px per em, left edge at x, baseline at base."""
    gs, upm = f.getGlyphSet(), f['head'].unitsPerEm
    s = size / upm
    pen = SVGPathPen(gs, lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    gs[glyph(f, ch)].draw(TransformPen(pen, (s, 0, 0, -s, x, base)))
    return pen.getCommands()


def advance(f, ch, size):
    return f['hmtx'][glyph(f, ch)][0] * size / f['head'].unitsPerEm


def ink_bounds(f, ch, size):
    gs = f.getGlyphSet()
    pen = BoundsPen(gs)
    gs[glyph(f, ch)].draw(pen)
    s = size / f['head'].unitsPerEm
    return [v * s for v in pen.bounds]  # xMin, yMin, xMax, yMax (y up)


# --- The mark: two half-pills, 2.5:1 at the original's proportions (piece 125 tall, 216 wide, gap 9). ---
H, W, GAP = 50.0, 86.4, 3.6
R = H / 2
MARK_H = 2 * H + GAP


def mark(x, y, top, bottom):
    t = f'M{x + R} {y}H{x + W}V{y + H}H{x + R}A{R} {R} 0 0 1 {x + R} {y}Z'
    b = f'M{x} {y + H + GAP}H{x + W - R}A{R} {R} 0 0 1 {x + W - R} {y + MARK_H}H{x}Z'
    return f'<path d="{t}" fill="{top}"/><path d="{b}" fill="{bottom}"/>'


# --- The wordmark, sized so the l's ascender meets the mark's top and MEDIA's baseline meets its bottom. ---
# In the original the l's ascender is 0.625 of the mark's height and MEDIA's cap height 0.14 of it.
WORD, TRACK = 'scael', -0.015
SIZE = 0.625 * MARK_H / ink_bounds(serif, 'l', 1)[3]
asc = ink_bounds(serif, 'l', SIZE)[3]
GAP_X = 26.0
x0 = W + GAP_X
base = asc  # baseline sits ascender-height below the top (y=0)
word_paths, x = [], x0
first_left = ink_bounds(serif, WORD[0], SIZE)[0]
x -= first_left  # first glyph's ink starts exactly at x0
for ch in WORD:
    word_paths.append(outline(serif, ch, x, base, SIZE))
    x += advance(serif, ch, SIZE) + TRACK * SIZE
word_right = x - TRACK * SIZE - (advance(serif, WORD[-1], SIZE) - ink_bounds(serif, WORD[-1], SIZE)[2])

# MEDIA: spread from x0 to the end of "scael".
MSIZE = 0.14 * MARK_H / ink_bounds(mono, 'M', 1)[3]
cap = ink_bounds(mono, 'M', MSIZE)[3]
mbase = MARK_H
letters = 'MEDIA'
lefts = [ink_bounds(mono, c, MSIZE)[0] for c in letters]
rights = [ink_bounds(mono, c, MSIZE)[2] for c in letters]
inner = sum(r - l for l, r in zip(lefts, rights))
step = (word_right - x0 - inner) / (len(letters) - 1)
media_paths, cx = [], x0
for c, l, r in zip(letters, lefts, rights):
    media_paths.append(outline(mono, c, cx - l, mbase, MSIZE))
    cx += (r - l) + step

VB_W = round(word_right + 1, 1)
VB_H = round(MARK_H, 1)
assert asc + 0.15 * MARK_H < mbase - cap, 'MEDIA would touch scael'


def logo(top, bottom, word, media):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VB_W} {VB_H}" role="img" aria-label="Scael Media">'
            f'<title>Scael Media</title>{mark(0, 0, top, bottom)}'
            f'<path fill="{word}" d="{"".join(word_paths)}"/><path fill="{media}" d="{"".join(media_paths)}"/></svg>\n')


def square(size, pad):
    """The mark centred on an ink square: favicon and app icon."""
    s = (size - 2 * pad) / MARK_H
    mx = (size - W * s) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}"><rect width="{size}" height="{size}" '
            f'rx="{size * 0.18:.1f}" fill="{INK}"/><g transform="translate({mx:.2f} {pad}) scale({s:.4f})">'
            f'{mark(0, 0, BONE, AMBER)}</g></svg>\n')


(OUT / 'brand').mkdir(exist_ok=True)
files = {
    'brand/scael-logo.svg': logo(BONE, AMBER, BONE, ASH),            # on dark backgrounds (the site)
    'brand/scael-logo-light.svg': logo(INK, AMBER, INK, '#5C564D'),  # on white: documents, email signatures
    'brand/scael-mark.svg': (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {MARK_H}" role="img" '
                             f'aria-label="Scael Media"><title>Scael Media</title>{mark(0, 0, BONE, AMBER)}</svg>\n'),
    'brand/scael-mark-light.svg': (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {MARK_H}" role="img" '
                                   f'aria-label="Scael Media"><title>Scael Media</title>{mark(0, 0, INK, AMBER)}</svg>\n'),
    'favicon.svg': square(32, 5),
    'brand/app-icon.svg': square(180, 34),  # source for apple-touch-icon.png
}
for name, svg in files.items():
    (OUT / name).write_text(svg, encoding='utf-8', newline='\n')
    print(f'{name}: {len(svg.encode()) // 1024 or 1} KB')
print(f'logo viewBox {VB_W} x {VB_H} (aspect {VB_W / VB_H:.3f})')
