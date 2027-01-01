"""Genera los PNG base64 del tema Sala Movie+ (livianos, sin texto)."""
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def png_data_uri(img: Image.Image) -> str:
    buf = BytesIO()
    img.save(buf, format="PNG", optimize=True)
    import base64

    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()


def vertical_scrim(w=8, h=64, top=0, bottom=245, rgb=(7, 7, 11)) -> Image.Image:
    img = Image.new("RGBA", (w, h))
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        a = int(top + (bottom - top) * (t ** 1.8))
        for x in range(w):
            px[x, y] = (rgb[0], rgb[1], rgb[2], a)
    return img


def horizontal_fade(w=64, h=8, left=245, right=0, rgb=(7, 7, 11)) -> Image.Image:
    img = Image.new("RGBA", (w, h))
    px = img.load()
    for x in range(w):
        t = x / max(1, w - 1)
        a = int(left + (right - left) * t)
        for y in range(h):
            px[x, y] = (rgb[0], rgb[1], rgb[2], a)
    return img


def gold_rule(w=240, h=48) -> Image.Image:
    img = Image.new("RGBA", (w, h))
    px = img.load()
    for x in range(w):
        t = x / max(1, w - 1)
        fade = 0.25 + 0.75 * (1 - abs(t * 2 - 1))
        for y in range(h):
            ly = abs(y - (h - 1) / 2) / (h / 2)
            a = int(255 * fade * max(0.0, 1 - ly * 2.4))
            px[x, y] = (232, 176, 74, a)
    return img


def film_perf(w=240, h=48) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    for x in range(8, w - 8, 22):
        draw.rounded_rectangle((x, 4, x + 12, 12), radius=3, fill=(232, 176, 74, 170))
        draw.rounded_rectangle((x, h - 13, x + 12, h - 5), radius=3, fill=(232, 176, 74, 170))
    return img


def grain_tile(w=32, h=32) -> Image.Image:
    img = Image.new("RGBA", (w, h))
    px = img.load()
    seed = 1337
    for y in range(h):
        for x in range(w):
            seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
            v = 255 if (seed >> 16) % 5 == 0 else 0
            px[x, y] = (v, v, v, 14 if v else 0)
    return img


def wordmark() -> Image.Image:
    img = Image.new("RGBA", (264, 64), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    font_path = None
    for candidate in (
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\bahnschrift.ttf",
    ):
        if Path(candidate).exists():
            font_path = candidate
            break
    font = ImageFont.truetype(font_path, 42) if font_path else ImageFont.load_default()
    draw.text((6, 6), "MOVIE", font=font, fill=(245, 242, 234, 255))
    plus = draw.textbbox((0, 0), "MOVIE", font=font)
    draw.text((plus[2] + 8, 6), "+", font=font, fill=(232, 176, 74, 255))
    draw.rectangle((6, 54, 258, 57), fill=(232, 176, 74, 190))
    return img


def badge_logo() -> Image.Image:
    src = Image.open(ROOT / "icon.png").convert("RGBA")
    return src.resize((64, 64), Image.LANCZOS)



# ---------- Arte temático: sala de cine ----------

GOLD = (232, 176, 74)
CREAM = (245, 242, 234)
INK = (7, 7, 11)
MAROON = (58, 12, 22)


def _lerp(a, b, t):
    return int(a + (b - a) * t)


def cinema_hall(w=480, h=300) -> Image.Image:
    img = Image.new("RGBA", (w, h), (7, 7, 11, 255))
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        r = _lerp(7, 24, t)
        g = _lerp(7, 9, t)
        b = _lerp(11, 20, t)
        for x in range(w):
            px[x, y] = (r, g, b, 255)
    d = ImageDraw.Draw(img, "RGBA")
    # Resplandor de la pantalla
    for i in range(18):
        a = (18 - i) * 5
        d.ellipse((w * 0.5 - 190 - i * 8, -150 - i * 6, w * 0.5 + 190 + i * 8, 150 + i * 6), fill=(232, 176, 74, a))
    d.rounded_rectangle((w * 0.14, 22, w * 0.86, 150), radius=10, fill=(20, 18, 24, 255), outline=(232, 176, 74, 150), width=3)
    d.rounded_rectangle((w * 0.17, 28, w * 0.83, 144), radius=6, fill=(245, 242, 234, 34))
    # Cortinas laterales
    for x in range(0, int(w * 0.13)):
        tt = x / max(1, int(w * 0.13))
        for y in range(0, h):
            fold = int(230 * (0.45 + 0.35 * abs(((x // 7) % 2) - 0.5)))
            d.point((x, y), fill=(92, 14, 28, int(255 * (1 - tt * 0.55))))
            d.point((w - 1 - x, y), fill=(92, 14, 28, int(255 * (1 - tt * 0.55))))
    # Filas de butacas
    for row, (base, scale) in enumerate(((h - 96, 0.95), (h - 62, 0.8), (h - 34, 0.65))):
        seat_w = int(54 * scale)
        seat_h = int(46 * scale)
        step = int(seat_w * 1.18)
        x = -step // 2
        while x < w:
            d.rounded_rectangle((x, base, x + seat_w, base + seat_h), radius=int(12 * scale), fill=(10 + row * 4, 8 + row * 3, 14 + row * 5, 255))
            d.arc((x, base - int(10 * scale), x + seat_w, base + int(24 * scale)), 180, 360, fill=(232, 176, 74, 95), width=2)
            x += step
    d.rectangle((0, h - 18, w, h), fill=(7, 7, 11, 255))
    return img


def cinema_bg(w=480, h=900) -> Image.Image:
    img = Image.new("RGBA", (w, h), (7, 7, 11, 255))
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        r = _lerp(10, 7, t)
        g = _lerp(10, 7, t)
        b = _lerp(16, 11, t)
        for x in range(w):
            px[x, y] = (r, g, b, 255)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse((w * 0.5 - 220, -210, w * 0.5 + 220, 280), fill=(36, 22, 34, 255))
    for i in range(14):
        d.ellipse((w * 0.5 - 210 + i * 8, -180 + i * 6, w * 0.5 + 210 - i * 8, 260 - i * 6), fill=(232, 176, 74, 4 + i))
    # Estrellas tenues
    seed = 99
    for _ in range(140):
        seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
        x = seed % w
        seed = (1103515245 * seed + 12345) & 0x7FFFFFFF
        y = seed % max(1, h // 2)
        a = 30 + (seed >> 16) % 70
        d.point((x, y), fill=(245, 242, 234, a))
    # Silueta de butacas al pie
    for row, (base, scale) in enumerate(((h - 120, 0.9), (h - 72, 0.7))):
        seat_w = int(52 * scale)
        seat_h = int(44 * scale)
        step = int(seat_w * 1.16)
        x = -step // 2
        while x < w:
            d.rounded_rectangle((x, base, x + seat_w, base + seat_h), radius=10, fill=(7, 7, 12, 255))
            x += step
    return img


def curtain_valance(w=480, h=84) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    sw = w / 8.0
    for i in range(8):
        x0 = i * sw
        for j in range(5):
            shade = 110 - j * 14
            d.rounded_rectangle((x0 + j * 2, -20 + j * 3, x0 + sw - j * 2, 40 + (i % 2) * 10 - j * 2), radius=18, fill=(shade, 12, 26, 255))
        d.arc((x0, 22 + (i % 2) * 10, x0 + sw, 78 + (i % 2) * 10), 0, 180, fill=(232, 176, 74, 170), width=3)
    for x in range(8, w, 22):
        d.ellipse((x - 3, h - 10, x + 3, h - 4), fill=(232, 176, 74, 190))
    d.rectangle((0, h - 5, w, h), fill=(232, 176, 74, 90))
    return img


def seat_row(w=480, h=64) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    for base, scale, alpha in ((10, 1.0, 255), (34, 0.85, 235)):
        sw = int(56 * scale)
        sh = int(46 * scale)
        step = int(sw * 1.12)
        x = -step // 2
        while x < w:
            d.rounded_rectangle((x, base, x + sw, base + sh), radius=14, fill=(10, 8, 14, alpha))
            d.arc((x, base - 8, x + sw, base + 24), 180, 360, fill=(232, 176, 74, 120), width=2)
            x += step
    return img


def reel(w=160, h=160) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    c = (w // 2, h // 2)
    d.ellipse((8, 8, w - 8, h - 8), fill=(18, 14, 18, 210), outline=GOLD, width=4)
    d.ellipse((24, 24, w - 24, h - 24), outline=(232, 176, 74, 130), width=2)
    for i in range(5):
        import math
        a = i * (2 * math.pi / 5) - math.pi / 2
        cx = c[0] + math.cos(a) * 42
        cy = c[1] + math.sin(a) * 42
        d.ellipse((cx - 17, cy - 17, cx + 17, cy + 17), fill=(7, 7, 11, 255), outline=GOLD, width=2)
    d.ellipse((c[0] - 14, c[1] - 14, c[0] + 14, c[1] + 14), fill=GOLD)
    d.ellipse((c[0] - 6, c[1] - 6, c[0] + 6, c[1] + 6), fill=(7, 7, 11, 255))
    return img


def ticket_stub(w=160, h=96) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((4, 8, w - 4, h - 8), radius=10, fill=(232, 176, 74, 255))
    for x in range(4, w - 4, 10):
        d.point((x, 8), fill=(7, 7, 11, 255))
        d.point((x, h - 8), fill=(7, 7, 11, 255))
    for y in range(20, h - 16, 9):
        d.point((w - 40, y), fill=(7, 7, 11, 220))
    d.rounded_rectangle((12, 16, w - 48, h - 16), radius=6, outline=(7, 7, 11, 110), width=2)
    d.polygon([(w - 20, 40), (w - 10, 48), (w - 20, 56), (w - 10, 64)], fill=(7, 7, 11, 180))
    return img


def marquee(w=640, h=160) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((10, 16, w - 10, h - 16), radius=16, fill=(14, 10, 16, 235), outline=GOLD, width=4)
    d.rounded_rectangle((24, 30, w - 24, h - 30), radius=10, outline=(232, 176, 74, 120), width=2)
    for x in range(44, w - 40, 34):
        d.ellipse((x - 5, 12, x + 5, 22), fill=(245, 242, 234, 255))
        d.ellipse((x - 5, h - 22, x + 5, h - 12), fill=(245, 242, 234, 255))
    try:
        font_big = ImageFont.truetype(r"C:\Windows\Fonts\bahnschrift.ttf", 54)
        font_small = ImageFont.truetype(r"C:\Windows\Fonts\bahnschrift.ttf", 18)
    except Exception:
        font_big = ImageFont.load_default()
        font_small = ImageFont.load_default()
    d.text((w / 2, 68), "MOVIE+", font=font_big, fill=CREAM, anchor="mm")
    d.text((w / 2, 112), "S A L A   D E   C I N E", font=font_small, fill=GOLD, anchor="mm")
    return img


def spotlight(w=320, h=320) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = img.load()
    cx, cy = w / 2, h / 2
    for y in range(h):
        for x in range(w):
            dist = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5 / (w / 2)
            a = max(0, int(70 * (1 - dist) ** 2))
            px[x, y] = (232, 176, 74, a)
    return img

def main() -> None:
    assets = {
        "SCRIM": vertical_scrim(),
        "SCRIM_SOFT": vertical_scrim(bottom=170),
        "FADE_RIGHT": horizontal_fade(),
        "GOLD_RULE": gold_rule(),
        "FILM_PERF": film_perf(),
        "GRAIN": grain_tile(),
        "WORDMARK": wordmark(),
        "APP_ICON": badge_logo(),
        "CINEMA_HALL": cinema_hall(),
        "CINEMA_BG": cinema_bg(),
        "CURTAIN": curtain_valance(),
        "SEATS": seat_row(),
        "REEL": reel(),
        "TICKET": ticket_stub(),
        "MARQUEE": marquee(),
        "SPOTLIGHT": spotlight(),
    }
    lines = ["// Generado por art/build_art.py. No editar a mano.", "export const ART = {"]
    for name, img in assets.items():
        lines.append(f'  {name}: "{png_data_uri(img)}",')
    lines.append("};")
    (HERE / "art.js").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("art.js bytes:", (HERE / "art.js").stat().st_size)


if __name__ == "__main__":
    main()
