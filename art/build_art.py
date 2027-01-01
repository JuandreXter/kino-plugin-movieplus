"""Genera los PNG base64 del tema Sala Movie+ (livianos, sin texto)."""
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent


def png_data_uri(img: Image.Image, fmt: str = "PNG") -> str:
    buf = BytesIO()
    import base64
    if fmt == "JPEG":
        bg = Image.new("RGB", img.size, (7, 7, 11))
        if img.mode == "RGBA":
            bg.paste(img, mask=img.split()[3])
        else:
            bg.paste(img)
        bg.save(buf, format="JPEG", quality=78, optimize=True)
        return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
    out = img
    if img.mode == "RGBA":
        out = img.quantize(colors=48, method=Image.Quantize.FASTOCTREE)
    out.save(buf, format="PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()


def shrink(img: Image.Image, factor: float = 0.5) -> Image.Image:
    return img.resize((max(1, int(img.width * factor)), max(1, int(img.height * factor))), Image.LANCZOS)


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


# ---------- Arte extra: butacas, taquilla y proyector ----------

def curtain_panel(w=120, h=420, flip=False) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    import math
    for y in range(h):
        t = y / max(1, h - 1)
        base = int(7 * (1 - t) + 34 * t)
        for x in range(w):
            fx = x / max(1, w - 1)
            wave = 0.5 + 0.5 * math.sin(fx * 16 + t * 5)
            shade = int(44 + 68 * wave * (1 - fx * 0.35))
            alpha = int(255 * min(1.0, (1 - fx) * 1.9))
            d.point((x, y), fill=(shade + 38, int(8 + 6 * t), int(18 + 10 * t), alpha))
    # Cordón dorado
    d.arc((-20, h * 0.58, w * 1.1, h * 0.82), 300, 60, fill=(232, 176, 74, 220), width=4)
    d.ellipse((w - 26, h * 0.66, w - 10, h * 0.70), fill=(232, 176, 74, 230))
    if flip:
        img = img.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return img


def projector(w=240, h=180) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((24, 62, 150, 132), radius=10, fill=(14, 11, 16, 235), outline=GOLD, width=3)
    d.rectangle((44, 44, 96, 62), fill=(14, 11, 16, 235), outline=GOLD, width=3)
    d.ellipse((34, 30, 86, 82), fill=(20, 15, 18, 255), outline=GOLD, width=3)
    d.ellipse((48, 44, 72, 68), outline=GOLD, width=2)
    d.ellipse((112, 28, 172, 88), fill=(20, 15, 18, 255), outline=GOLD, width=3)
    for i in range(5):
        import math
        a = i * 1.2566
        cx = 142 + math.cos(a) * 20
        cy = 58 + math.sin(a) * 20
        d.ellipse((cx - 6, cy - 6, cx + 6, cy + 6), outline=GOLD, width=2)
    d.polygon([(150, 86), (238, 46), (238, 138), (150, 110)], fill=(232, 176, 74, 36))
    d.line([(150, 96), (238, 70)], fill=(232, 176, 74, 110), width=2)
    d.line([(150, 102), (238, 120)], fill=(232, 176, 74, 90), width=2)
    d.rectangle((48, 132, 64, 156), fill=(14, 11, 16, 235), outline=GOLD, width=3)
    d.rectangle((112, 132, 128, 156), fill=(14, 11, 16, 235), outline=GOLD, width=3)
    return img


def clapper(w=160, h=160) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((18, 48, 142, 142), radius=8, fill=(14, 11, 16, 240), outline=GOLD, width=3)
    d.line([(30, 68), (130, 68)], fill=(232, 176, 74, 130), width=2)
    d.line([(30, 88), (130, 88)], fill=(232, 176, 74, 90), width=2)
    d.line([(30, 108), (96, 108)], fill=(232, 176, 74, 90), width=2)
    d.polygon([(16, 46), (138, 18), (146, 42), (24, 68)], fill=(232, 176, 74, 240))
    for i in range(5):
        x0 = 28 + i * 24
        d.polygon([(x0, 43 - i * 5), (x0 + 12, 40 - i * 5), (x0 + 20, 56 - i * 5), (x0 + 8, 60 - i * 5)], fill=(14, 11, 16, 255))
    return img


def film_frames(w=480, h=140) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle((0, 8, w, h - 8), fill=(12, 9, 14, 120))
    for x in range(12, w, 26):
        d.rounded_rectangle((x, 14, x + 10, 22), radius=2, fill=(232, 176, 74, 150))
        d.rounded_rectangle((x, h - 22, x + 10, h - 14), radius=2, fill=(232, 176, 74, 150))
    for i in range(4):
        x0 = 18 + i * (w - 36) / 4
        x1 = x0 + (w - 36) / 4 - 12
        d.rounded_rectangle((x0, 30, x1, h - 30), radius=6, outline=(232, 176, 74, 155), width=2)
        d.rectangle((x0 + 8, h - 54, x1 - 8, h - 38), fill=(232, 176, 74, 22))
    return img


def ticket_card(w=480, h=170) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((4, 6, w - 4, h - 6), radius=14, fill=(16, 12, 18, 238), outline=GOLD, width=3)
    d.rounded_rectangle((14, 16, w - 14, h - 16), radius=8, outline=(232, 176, 74, 90), width=1)
    for y in range(22, h - 20, 12):
        d.ellipse((w - 96 - 3, y - 3, w - 96 + 3, y + 3), fill=(232, 176, 74, 150))
    d.ellipse((w - 112, h // 2 - 14, w - 84, h // 2 + 14), outline=(232, 176, 74, 190), width=2)
    d.polygon([(w - 104, h // 2), (w - 94, h // 2 - 9), (w - 84, h // 2), (w - 94, h // 2 + 9)], fill=(232, 176, 74, 190))
    return img


def gold_plaque(w=480, h=120) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = img.load()
    for y in range(h):
        for x in range(w):
            t = y / max(1, h - 1)
            edge = min(x, w - 1 - x, y, h - 1 - y)
            if edge < 5:
                continue
            g = int(178 + 38 * (1 - abs(t * 2 - 1)) - edge * 0.05)
            px[x, y] = (232, min(255, g + 16), 74, 255)
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((4, 4, w - 4, h - 4), radius=18, outline=(255, 226, 150, 220), width=3)
    d.rounded_rectangle((12, 12, w - 12, h - 12), radius=12, outline=(7, 7, 11, 90), width=1)
    return img


def poster_frame(w=400, h=600) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((4, 4, w - 4, h - 4), radius=18, outline=(232, 176, 74, 230), width=5)
    d.rounded_rectangle((16, 16, w - 16, h - 16), radius=12, outline=(232, 176, 74, 90), width=1)
    for cx, cy in ((26, 26), (w - 26, 26), (26, h - 26), (w - 26, h - 26)):
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), outline=(232, 176, 74, 220), width=2)
    d.line([(w // 2, 12), (w // 2, 24)], fill=(232, 176, 74, 200), width=2)
    d.line([(w // 2, h - 24), (w // 2, h - 12)], fill=(232, 176, 74, 200), width=2)
    return img


def popcorn(w=120, h=150) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.polygon([(26, 58), (94, 58), (84, 138), (36, 138)], fill=(232, 176, 74, 235))
    for i in range(3):
        d.line([(40 + i * 16, 60), (46 + i * 16, 136)], fill=(7, 7, 11, 160), width=3)
    for i in range(14):
        import math
        x = 30 + (i * 23) % 60
        y = 34 + (i * 17) % 22
        r = 10 + (i % 3) * 2
        d.ellipse((x - r, y - r, x + r, y + r), fill=(245, 238, 210, 255), outline=(210, 180, 110, 255), width=1)
    return img


# ---------- Arte editorial: placas inclinadas, barras y letreros ----------

def _font(paths, size):
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def shade_hero(w=412, h=600) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = img.load()
    for y in range(h):
        t = y / max(1, h - 1)
        a = int(60 * max(0.0, 1 - t * 4.0) + 252 * (t ** 2.2))
        for x in range(w):
            px[x, y] = (7, 7, 11, min(255, a))
    return img


def bar_track(w=200, h=16) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.rounded_rectangle((0, 0, w - 1, h - 1), radius=h // 2, fill=(58, 38, 72, 255))
    return img


def bar_fill(w=200, h=16) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = img.load()
    for x in range(w):
        t = x / max(1, w - 1)
        r = int(244 - 18 * t)
        g = int(196 - 26 * t)
        b = int(82 - 16 * t)
        for y in range(h):
            px[x, y] = (r, g, b, 255)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=h // 2, fill=255)
    img.putalpha(mask)
    return img


def slab(color="gold", w=340, h=60) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    skew = int(h * 0.34)
    pts = [(skew, 0), (w, 0), (w - skew, h), (0, h)]
    if color == "gold":
        px = img.load()
        mask = Image.new("L", (w, h), 0)
        ImageDraw.Draw(mask).polygon(pts, fill=255)
        for y in range(h):
            t = y / max(1, h - 1)
            r = int(250 - 20 * t)
            g = int(206 - 34 * t)
            b = int(96 - 26 * t)
            for x in range(w):
                px[x, y] = (r, g, b, 255)
        img.putalpha(mask)
        d.polygon(pts, outline=(255, 226, 150, 200))
        d.line([(skew + 2, 2), (w - 2, 2)], fill=(255, 240, 190, 190), width=2)
    elif color == "white":
        d.polygon(pts, fill=(245, 242, 234, 255))
    else:
        d.polygon(pts, fill=(12, 11, 16, 246))
        d.polygon(pts, outline=(232, 176, 74, 120))
    return img


def corners(w=80, h=112) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    L = 18
    t = 4
    G = (232, 176, 74, 255)
    d.rectangle((0, 0, L, t), fill=G)
    d.rectangle((0, 0, t, L), fill=G)
    d.rectangle((w - L, 0, w, t), fill=G)
    d.rectangle((w - t, 0, w, L), fill=G)
    d.rectangle((0, h - t, L, h), fill=G)
    d.rectangle((0, h - L, t, h), fill=G)
    d.rectangle((w - L, h - t, w, h), fill=G)
    d.rectangle((w - t, h - L, w, h), fill=G)
    d.rectangle((w // 2 - 14, h - 8, w // 2 + 14, h), fill=(232, 176, 74, 255))
    return img


def lettering(text, size=46, color=CREAM) -> Image.Image:
    font = _font([r"C:\Windows\Fonts\impact.ttf", r"C:\Windows\Fonts\arialbd.ttf"], size)
    tmp = Image.new("RGBA", (10, 10))
    bb = ImageDraw.Draw(tmp).textbbox((0, 0), text, font=font)
    tw = bb[2] - bb[0] + 12
    th = bb[3] - bb[1] + 12
    img = Image.new("RGBA", (tw + 14, th + 8), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    d.text((10 - bb[0] + 3, 6 - bb[1] + 3), text, font=font, fill=(0, 0, 0, 190))
    d.text((10 - bb[0], 6 - bb[1]), text, font=font, fill=color + (255,))
    shear = 0.18
    img = img.transform((img.width + int(img.height * shear), img.height), Image.AFFINE, (1, shear, -shear * img.height, 0, 1, 0), resample=Image.BICUBIC)
    return img


def display_set() -> dict:
    texts = {
        "L_ESTRENO": "ELIGE TU ESTRENO",
        "L_HOY": "HOY EN LA SALA",
        "L_CARTELERA": "EN CARTELERA",
        "L_FUNCION": "ELIGE TU FUNCIÓN",
        "L_FICHA": "FICHA",
        "L_BUSCAR": "BUSCAR",
        "L_REPARTO": "REPARTO",
        "L_TEMPORADAS": "TEMPORADAS",
        "L_MAS": "TAMBIÉN EN MOVIE+",
        "L_SINOPSIS": "SINOPSIS",
        "L_BUTACA": "UNA SOLA BUTACA",
    }
    out = {}
    for name, text in texts.items():
        img = shrink(lettering(text), 0.5)
        # Kino caps a custom aspect at 5:1; pad wide lettering instead of stretching it.
        need = int(img.width / 4.6) + 1
        if img.height < need:
            canvas = Image.new("RGBA", (img.width, need), (0, 0, 0, 0))
            canvas.paste(img, (0, (need - img.height) // 2))
            img = canvas
        out[name] = img
    return out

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
        "CINEMA_HALL": (shrink(cinema_hall(480, 300), 0.6), "JPEG"),
        "CINEMA_BG": (shrink(cinema_bg(480, 900), 0.45), "JPEG"),
        "CURTAIN": shrink(curtain_valance(), 0.5),
        "SEATS": shrink(seat_row(), 0.5),
        "REEL": shrink(reel(), 0.5),
        "TICKET": shrink(ticket_stub(), 0.5),
        "MARQUEE": shrink(marquee(), 0.5),
        "SPOTLIGHT": shrink(spotlight(320, 320), 0.25),
        "CURTAIN_L": shrink(curtain_panel(), 0.45),
        "CURTAIN_R": shrink(curtain_panel(flip=True), 0.45),
        "PROJECTOR": shrink(projector(), 0.5),
        "CLAPPER": shrink(clapper(), 0.5),
        "FILM_FRAMES": shrink(film_frames(), 0.5),
        "TICKET_CARD": shrink(ticket_card(), 0.5),
        "PLAQUE": shrink(gold_plaque(), 0.5),
        "POSTER_FRAME": shrink(poster_frame(), 0.5),
        "POPCORN": shrink(popcorn(), 0.5),
        "SHADE_HERO": shade_hero(412, 600),
        "BAR_TRACK": bar_track(200, 16),
        "BAR_FILL": bar_fill(200, 16),
        "SLAB_GOLD": slab("gold", 340, 60),
        "SLAB_DARK": slab("dark", 340, 60),
        "SLAB_WHITE": slab("white", 340, 60),
        "CORNERS": corners(80, 112),
        **display_set(),
    }
    lines = ["// Generado por art/build_art.py. No editar a mano.", "export const ART = {"]
    for name, value in assets.items():
        if isinstance(value, tuple):
            img, fmt = value
            uri = png_data_uri(img, fmt)
        else:
            uri = png_data_uri(value)
        lines.append(f'  {name}: "{uri}",')
    lines.append("};")
    (HERE / "art.js").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("art.js bytes:", (HERE / "art.js").stat().st_size)


if __name__ == "__main__":
    main()
