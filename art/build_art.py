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
    }
    lines = ["// Generado por art/build_art.py. No editar a mano.", "export const ART = {"]
    for name, img in assets.items():
        lines.append(f'  {name}: "{png_data_uri(img)}",')
    lines.append("};")
    (HERE / "art.js").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("art.js bytes:", (HERE / "art.js").stat().st_size)


if __name__ == "__main__":
    main()
