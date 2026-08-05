from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


SOURCE = Path(
    "/var/folders/90/pl91xnj54p57sv2prylywn8m0000gp/T/TemporaryItems/"
    "NSIRD_screencaptureui_GwWLCQ/截屏2026-08-04 17.34.22.png"
)
IMPLEMENTATION = Path(__file__).with_name("implementation-venue-1392x618.png")
OUTPUT = Path(__file__).with_name("venue-comparison.png")


source = Image.open(SOURCE).convert("RGB")
implementation = Image.open(IMPLEMENTATION).convert("RGB")
implementation = implementation.resize(source.size, Image.Resampling.LANCZOS)

label_height = 36
canvas = Image.new("RGB", (source.width * 2, source.height + label_height), "#080b0f")
canvas.paste(source, (0, label_height))
canvas.paste(implementation, (source.width, label_height))

draw = ImageDraw.Draw(canvas)
font = ImageFont.load_default()
draw.text((14, 12), "SOURCE / BEFORE", fill="#dbe4ef", font=font)
draw.text((source.width + 14, 12), "IMPLEMENTATION / AFTER", fill="#dbe4ef", font=font)
draw.line((source.width, 0, source.width, canvas.height), fill="#34404d", width=1)

canvas.save(OUTPUT, optimize=True)
print(OUTPUT)
