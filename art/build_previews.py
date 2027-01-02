"""Genera previews/1..3.jpg (1080x1350) con los screencaps reales de Movie+.

Mismo formato que las previews de MegaVideo: fondo de marca, titular + bajada,
y el telefono con la captura sangrando por el borde inferior.
"""
from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "preview_src"
OUT = ROOT.parent / "previews"
OUT.mkdir(exist_ok=True)

W, H = 1080, 1350
PHONE_W = 648
PHONE_TOP = 336
PHONE_X = (W - PHONE_W) // 2
RADIUS = 58

INK = (4, 2, 3)
HALL = (11, 3, 5)
SURFACE = (23, 7, 11)
RED = (190, 18, 48)
RED_HOT = (226, 43, 74)
CREAM = (255, 244, 236)
MUTED = (211, 185, 179)


def font(name: str, size: int, weight: str | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(SRC / name), size)
    if weight:
        try:
            f.set_variation_by_name(weight)
        except Exception:
            pass
    return f


def background() -> Image.Image:
    """Gradiente vertical oscuro + resplandor rojo arriba a la derecha."""
    img = Image.new("RGB", (W, H), INK)
    px = img.load()
    for y in range(H):
        t = y / (H - 1)
        # HALL arriba, INK abajo, con leve campana en el medio
        k = math.sin(t * math.pi) ** 1.4
        r = int(HALL[0] * (1 - t) + INK[0] * t + 10 * k)
        g = int(HALL[1] * (1 - t) + INK[1] * t + 3 * k)
        b = int(HALL[2] * (1 - t) + INK[2] * t + 6 * k)
        for x in range(W):
            px[x, y] = (r, g, b)

    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for rr, a in [(760, 70), (560, 80), (380, 90), (240, 95)]:
        cx, cy = W + 60, -40
        gd.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=(RED[0], RED[1], RED[2], a))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.alpha_composite(img.convert("RGBA"), glow)

    glow2 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g2 = ImageDraw.Draw(glow2)
    g2.ellipse((-420, 760, 300, 1500), fill=(110, 10, 27, 110))
    glow2 = glow2.filter(ImageFilter.GaussianBlur(160))
    img = Image.alpha_composite(img, glow2)

    # grano fino para que el degradado no vende bandas
    noise = Image.effect_noise((W, H), 7).convert("L")
    noise_rgba = Image.merge("RGBA", (noise, noise, noise, Image.new("L", (W, H), 10)))
    img = Image.alpha_composite(img, noise_rgba)
    return img.convert("RGB")


def phone_mask(w: int, h: int) -> Image.Image:
    """Esquinas superiores redondeadas; el telefono sangra por abajo."""
    m = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, w - 1, h * 2), radius=RADIUS, fill=255)
    return m


def compose(src_name: str, crop_top: int, kicker: str, title: str, subtitle: str, out_name: str) -> None:
    base = background()
    draw = ImageDraw.Draw(base)

    # etiqueta editorial
    f_kick = font("Inter.ttf", 27, "Bold")
    draw.text((64, 76), kicker, font=f_kick, fill=RED_HOT)

    # titular
    f_title = font("Anton-Regular.ttf", 96)
    draw.text((60, 120), title, font=f_title, fill=CREAM)

    # bajada (puede ocupar dos lineas si hace falta)
    f_sub = font("Inter.ttf", 37, "Medium")
    draw.text((64, 244), subtitle, font=f_sub, fill=MUTED)

    # telefono: sombra + bisel
    screen = Image.open(SRC / src_name).convert("RGB")
    scale = PHONE_W / screen.width
    new_h = round(screen.height * scale)
    screen = screen.resize((PHONE_W, new_h), Image.LANCZOS)

    vis_h = H - PHONE_TOP
    src_top = round(crop_top * scale)
    window = screen.crop((0, src_top, PHONE_W, min(new_h, src_top + vis_h)))
    if window.height < vis_h:
        # relleno por si la captura no alcanza: extiende el ultimo pixel
        pad = Image.new("RGB", (PHONE_W, vis_h), INK)
        pad.paste(window, (0, 0))
        window = pad

    mask = phone_mask(PHONE_W, vis_h)

    phone = Image.new("RGB", (PHONE_W, vis_h), INK)
    phone.paste(window, (0, 0), mask)

    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle((PHONE_X - 4, PHONE_TOP - 4, PHONE_X + PHONE_W + 4, H + 80), radius=RADIUS, fill=(0, 0, 0, 200))
    shadow = shadow.filter(ImageFilter.GaussianBlur(34))
    base = Image.alpha_composite(base.convert("RGBA"), shadow).convert("RGB")

    draw = ImageDraw.Draw(base)
    bezel = 12
    draw.rounded_rectangle(
        (PHONE_X - bezel, PHONE_TOP - bezel, PHONE_X + PHONE_W + bezel, H + bezel * 2),
        radius=RADIUS + bezel, fill=(27, 10, 14),
    )
    draw.rounded_rectangle(
        (PHONE_X - bezel, PHONE_TOP - bezel, PHONE_X + PHONE_W + bezel, H + bezel * 2),
        radius=RADIUS + bezel, outline=(70, 28, 36), width=2,
    )
    base.paste(phone, (PHONE_X, PHONE_TOP), mask)

    # pill de marca abajo a la izquierda sobre el fondo
    f_brand = font("Anton-Regular.ttf", 30)
    draw = ImageDraw.Draw(base)
    draw.text((66, H - 64), "MOVIE+", font=f_brand, fill=(255, 244, 236, 60))

    base.save(OUT / out_name, "JPEG", quality=90, optimize=True, progressive=True)
    print(out_name, base.size)


SHOTS = [
    (
        "home.jpg", 0, "MOVIE+  ·  SALA DE CINE",
        "La cartelera de Movie+",
        "Portada a sangre, medidores y copias reales.",
        "1.jpg",
    ),
    (
        "copies.jpg", 215, "COPIA VERIFICADA  ·  MOVIEPLUS",
        "Elige tu función",
        "1080p y 720p, sin otros portales.",
        "2.jpg",
    ),
    (
        "detail.jpg", 0, "FICHA DE CINE  ·  MOVIE+",
        "Ficha de cine",
        "Sinopsis, reparto, tráiler y descarga.",
        "3.jpg",
    ),
]

for args in SHOTS:
    compose(*args)
