"""Polished Carrara marble for C5 — visible soft veins, clean edges, carved depth."""
from __future__ import annotations

import math
import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance

SRC = r"public/logos/logo-c5-responsive-trio.png"
OUT = r"public/logos/c5"
os.makedirs(OUT, exist_ok=True)
cream = (247, 245, 240)


def make_transparent(im: Image.Image, tol: int = 24) -> Image.Image:
    px = im.load()
    for x in range(im.width):
        for y in range(im.height):
            r, g, b, a = px[x, y]
            if abs(r - cream[0]) < tol and abs(g - cream[1]) < tol and abs(b - cream[2]) < tol:
                px[x, y] = (0, 0, 0, 0)
    return im


def trim_alpha(im: Image.Image, pad: int = 8) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    return im.crop(
        (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))
    )


def carrara(w: int, h: int, seed: int = 42) -> Image.Image:
    """Readable Carrara: cream body + clear cool-gray veins + polish."""
    rng = random.Random(seed)
    img = Image.new("RGB", (w, h), (244, 240, 234))
    px = img.load()

    # Soft body variation (smooth, not noisy)
    for y in range(0, h, 3):
        for x in range(0, w, 3):
            n = (
                math.sin(x * 0.0035 + y * 0.0028) * 6
                + math.sin(x * 0.0012 - y * 0.002) * 8
                + math.cos((x + y * 0.6) * 0.0018) * 5
            )
            v = 244 + n
            c = (
                int(max(230, min(250, v))),
                int(max(226, min(248, v - 2))),
                int(max(220, min(244, v - 6))),
            )
            for dy in range(3):
                for dx in range(3):
                    xx, yy = x + dx, y + dy
                    if xx < w and yy < h:
                        px[xx, yy] = c
    img = img.filter(ImageFilter.GaussianBlur(radius=2.0))

    # Veins — larger scale so they read inside letterforms
    veins = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(veins)
    for _ in range(16):
        x = rng.randint(-w // 2, int(w * 0.8))
        y = rng.randint(0, h)
        pts = [(x, y)]
        for __ in range(rng.randint(8, 18)):
            x += rng.randint(30, 80)
            y += rng.randint(-35, 35)
            pts.append((x, y))
        draw.line(pts, fill=rng.randint(90, 160), width=rng.choice([2, 3, 4]))
        if rng.random() > 0.35:
            pts2 = [(p[0] + rng.randint(6, 18), p[1] + rng.randint(-6, 10)) for p in pts]
            draw.line(pts2, fill=rng.randint(40, 80), width=1)

    soft = veins.filter(ImageFilter.GaussianBlur(radius=8))
    mid = veins.filter(ImageFilter.GaussianBlur(radius=2.5))
    veins = ImageChops.lighter(ImageEnhance.Brightness(soft).enhance(0.7), mid)

    vpx = veins.load()
    px = img.load()
    for y in range(h):
        for x in range(w):
            v = vpx[x, y] / 255.0
            if v < 0.02:
                continue
            amount = min(0.62, v * 0.58)
            r, g, b = px[x, y]
            # Cool gray vein
            px[x, y] = (
                int(r * (1 - amount) + 158 * amount),
                int(g * (1 - amount) + 158 * amount),
                int(b * (1 - amount) + 160 * amount),
            )

    # Diagonal polish band
    sheen = Image.new("L", (w, h), 0)
    sd = ImageDraw.Draw(sheen)
    for i, cy in enumerate([0.22, 0.48, 0.72]):
        yy = int(h * cy)
        sd.ellipse([(-int(w * 0.35), yy - 40), (int(w * 1.35), yy + 40)], fill=40 - i * 6)
    sheen = sheen.filter(ImageFilter.GaussianBlur(radius=22))
    spx = sheen.load()
    for y in range(h):
        for x in range(w):
            a = spx[x, y] / 255.0 * 0.18
            if a <= 0:
                continue
            r, g, b = px[x, y]
            px[x, y] = (
                min(255, int(r + (255 - r) * a)),
                min(255, int(g + (252 - g) * a)),
                min(255, int(b + (248 - b) * a)),
            )

    return img.filter(ImageFilter.GaussianBlur(radius=0.8))


def ink_stone(w: int, h: int, seed: int = 11) -> Image.Image:
    rng = random.Random(seed)
    img = Image.new("RGB", (w, h), (16, 28, 38))
    px = img.load()
    for y in range(0, h, 3):
        for x in range(0, w, 3):
            n = math.sin(x * 0.008 + y * 0.006) * 3
            v = int(16 + abs(n))
            c = (v, min(40, v + 10), min(52, v + 18))
            for dy in range(3):
                for dx in range(3):
                    xx, yy = x + dx, y + dy
                    if xx < w and yy < h:
                        px[xx, yy] = c
    veins = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(veins)
    for _ in range(8):
        x, y = rng.randint(-w // 3, w), rng.randint(0, h)
        pts = [(x, y)]
        for __ in range(14):
            x += rng.randint(20, 50)
            y += rng.randint(-16, 16)
            pts.append((x, y))
        d.line(pts, fill=rng.randint(35, 70), width=2)
    veins = veins.filter(ImageFilter.GaussianBlur(radius=3))
    vpx = veins.load()
    for y in range(h):
        for x in range(w):
            v = vpx[x, y] / 255.0
            if v < 0.04:
                continue
            r, g, b = px[x, y]
            px[x, y] = (min(255, int(r + 28 * v)), min(255, int(g + 32 * v)), min(255, int(b + 36 * v)))
    return img.filter(ImageFilter.GaussianBlur(radius=1.0))


def fill(mask_rgba: Image.Image, texture: Image.Image) -> Image.Image:
    alpha = mask_rgba.split()[-1]
    # Clean soft edge only — no erosion (erosion caused stamped look)
    alpha = alpha.filter(ImageFilter.GaussianBlur(radius=0.25))
    tex = texture.resize(mask_rgba.size, Image.Resampling.LANCZOS)
    out = Image.new("RGBA", mask_rgba.size, (0, 0, 0, 0))
    out.paste(tex, (0, 0))
    out.putalpha(alpha)

    # Subtle carved depth: darken bottom-right edge of opaque region
    r, g, b, a = out.split()
    shadow = ImageChops.subtract(
        a, a.filter(ImageFilter.MaxFilter(3)).point(lambda v: int(v * 0.92))
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=1.2))
    # Apply slight darkening via multiply on RGB where shadow
    sp = shadow.load()
    rp, gp, bp = r.load(), g.load(), b.load()
    for y in range(out.height):
        for x in range(out.width):
            s = sp[x, y] / 255.0
            if s < 0.02:
                continue
            # only along edges
            factor = 1 - s * 0.22
            rp[x, y] = int(rp[x, y] * factor)
            gp[x, y] = int(gp[x, y] * factor)
            bp[x, y] = int(bp[x, y] * factor)
    # Soft highlight top-left
    highlight = ImageChops.subtract(
        a.filter(ImageFilter.MaxFilter(3)), a
    ).filter(ImageFilter.GaussianBlur(radius=1.0))
    hp = highlight.load()
    for y in range(out.height):
        for x in range(out.width):
            s = hp[x, y] / 255.0 * 0.15
            if s < 0.01:
                continue
            rp[x, y] = min(255, int(rp[x, y] + (255 - rp[x, y]) * s))
            gp[x, y] = min(255, int(gp[x, y] + (252 - gp[x, y]) * s))
            bp[x, y] = min(255, int(bp[x, y] + (248 - bp[x, y]) * s))

    return Image.merge("RGBA", (r, g, b, a))


def main() -> None:
    src = Image.open(SRC).convert("RGBA")
    crops = {
        "full": (100, 145, 355, 430),
        "wordmark": (440, 200, 710, 430),
        "seal": (770, 270, 920, 430),
    }
    flat: dict[str, Image.Image] = {}
    for name, box in crops.items():
        im = make_transparent(src.crop(box).convert("RGBA"))
        im = trim_alpha(im, pad=8)
        im = im.resize((im.width * 3, im.height * 3), Image.Resampling.LANCZOS)
        flat[name] = im

    stone = carrara(1600, 1800, seed=42)

    seal = fill(flat["seal"], stone)
    side = max(seal.width, seal.height)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(seal, ((side - seal.width) // 2, (side - seal.height) // 2), seal)
    sq.save(os.path.join(OUT, "seal.png"), optimize=True)

    fill(flat["full"], stone).save(os.path.join(OUT, "full-on-dark.png"), optimize=True)
    fill(flat["wordmark"], stone).save(os.path.join(OUT, "wordmark-on-dark.png"), optimize=True)

    full_flat = flat["full"]
    w, h = full_flat.size
    px = full_flat.load()
    seal_m = Image.new("L", (w, h), 0)
    text_m = Image.new("L", (w, h), 0)
    sp, tp = seal_m.load(), text_m.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 20:
                continue
            if r > 110 and g > 85 and b < 150 and (r - b) > 15:
                sp[x, y] = a
            else:
                tp[x, y] = a

    cream_tex = carrara(w, h, seed=42)
    ink_tex = ink_stone(w, h, seed=11)
    s_layer = Image.new("RGBA", (w, h))
    s_layer.paste(cream_tex, (0, 0))
    s_layer.putalpha(seal_m.filter(ImageFilter.GaussianBlur(0.25)))
    t_layer = Image.new("RGBA", (w, h))
    t_layer.paste(ink_tex, (0, 0))
    t_layer.putalpha(text_m.filter(ImageFilter.GaussianBlur(0.25)))
    Image.alpha_composite(s_layer, t_layer).save(os.path.join(OUT, "full.png"), optimize=True)
    fill(flat["wordmark"], ink_tex).save(os.path.join(OUT, "wordmark.png"), optimize=True)

    fav = Image.new("RGBA", (64, 64), (14, 26, 36, 255))
    s = sq.resize((50, 50), Image.Resampling.LANCZOS)
    fav.paste(s, (7, 7), s)
    fav.save(r"src/app/icon.png", optimize=True)
    print("Polished Carrara assets ready")


if __name__ == "__main__":
    main()
