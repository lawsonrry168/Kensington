"""Crop authentic C5 assets from original board — keep brass seal + ink text as designed."""
from __future__ import annotations

import os
from PIL import Image, ImageFilter

SRC = r"public/logos/logo-c5-responsive-trio.png"
OUT = r"public/logos/c5"
os.makedirs(OUT, exist_ok=True)
cream = (247, 245, 240)


def make_transparent(im: Image.Image, tol: int = 22) -> Image.Image:
    px = im.load()
    for x in range(im.width):
        for y in range(im.height):
            r, g, b, a = px[x, y]
            if abs(r - cream[0]) < tol and abs(g - cream[1]) < tol and abs(b - cream[2]) < tol:
                px[x, y] = (0, 0, 0, 0)
    return im


def trim_alpha(im: Image.Image, pad: int = 10) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    return im.crop(
        (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))
    )


def upscale(im: Image.Image, n: int = 3) -> Image.Image:
    return im.resize((im.width * n, im.height * n), Image.Resampling.LANCZOS)


def invert_ink_keep_brass(im: Image.Image) -> Image.Image:
    """For dark backgrounds: ink navy → paper cream; keep brass/gold untouched."""
    out = im.copy()
    px = out.load()
    paper = (247, 245, 240)
    muted = (210, 205, 196)
    for y in range(out.height):
        for x in range(out.width):
            r, g, b, a = px[x, y]
            if a < 15:
                continue
            # Brass / gold — keep (warm, r>=g, g>b)
            if r > 100 and g > 75 and b < 160 and (r - b) > 12 and g >= b - 8:
                continue
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if lum < 70:
                px[x, y] = (*paper, a)
            elif lum < 130:
                # mid tones (letter edges) → soft paper
                px[x, y] = (*muted, a)
    return out


def main() -> None:
    src = Image.open(SRC).convert("RGBA")

    # Exclude caption labels under each column
    crops = {
        "full": (100, 145, 355, 430),
        "wordmark": (440, 200, 710, 430),
        "seal": (770, 270, 920, 430),
    }

    for name, box in crops.items():
        im = make_transparent(src.crop(box).convert("RGBA"))
        im = trim_alpha(im, pad=10)
        im = upscale(im, 3)
        if name == "seal":
            side = max(im.width, im.height)
            sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
            sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2), im)
            im = sq
        path = os.path.join(OUT, f"{name}.png")
        im.save(path, optimize=True)
        print(name, im.size, path)

    # Dark-bg full: authentic brass + inverted ink text
    full = Image.open(os.path.join(OUT, "full.png")).convert("RGBA")
    dark = invert_ink_keep_brass(full)
    dark.save(os.path.join(OUT, "full-on-dark.png"), optimize=True)
    print("full-on-dark", dark.size)

    # Dark wordmark (text only inverted)
    wm = Image.open(os.path.join(OUT, "wordmark.png")).convert("RGBA")
    invert_ink_keep_brass(wm).save(os.path.join(OUT, "wordmark-on-dark.png"), optimize=True)

    # Favicon: brass seal on ink
    seal = Image.open(os.path.join(OUT, "seal.png")).convert("RGBA")
    fav = Image.new("RGBA", (64, 64), (14, 26, 36, 255))
    s = seal.resize((50, 50), Image.Resampling.LANCZOS)
    fav.paste(s, (7, 7), s)
    fav.save(r"src/app/icon.png", optimize=True)
    print("favicon ok — authentic brass C5")


if __name__ == "__main__":
    main()
