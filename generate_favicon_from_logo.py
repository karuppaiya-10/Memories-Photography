import base64
from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
import shutil

src = Image.open('client/public/images/aperture-clean-circle.png').convert('RGBA')

# Target size 256x256 with 8px margin
canvas = Image.new('RGBA', (256, 256), (0, 0, 0, 0))

# Subtle dark outline/shadow for high contrast on both light and dark browser tabs
shadow = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
s_draw = ImageDraw.Draw(shadow)
s_draw.ellipse((8, 8, 248, 248), fill=(0, 0, 0, 180))
shadow = shadow.filter(ImageFilter.GaussianBlur(radius=3))
canvas.paste(shadow, (0, 0), shadow)

# Paste resized aperture (240x240)
ap_240 = src.resize((240, 240), Image.Resampling.LANCZOS)
canvas.paste(ap_240, (8, 8), ap_240)

# Save high-res PNGs
canvas.save('client/public/favicon-256x256.png')

# 180x180 Apple touch icon with dark rounded square background
apple = Image.new('RGBA', (180, 180), (12, 13, 17, 255))
ap_160 = src.resize((156, 156), Image.Resampling.LANCZOS)
apple.paste(ap_160, (12, 12), ap_160)
apple.save('client/public/apple-touch-icon.png')

# 48x48, 32x32, 16x16
icon_48 = canvas.resize((48, 48), Image.Resampling.LANCZOS)
icon_48.save('client/public/favicon-48x48.png')

icon_32 = canvas.resize((32, 32), Image.Resampling.LANCZOS)
icon_32.save('client/public/favicon-32x32.png')

icon_16 = canvas.resize((16, 16), Image.Resampling.LANCZOS)
icon_16.save('client/public/favicon-16x16.png')

# Multi-resolution ICO
canvas.save('client/public/favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# Generate SVG embedding the 256x256 PNG as data URI for razor-sharp rendering in modern browser tabs
with open('client/public/favicon-256x256.png', 'rb') as f:
    b64 = base64.b64encode(f.read()).decode('utf-8')

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="100%" height="100%">
  <image href="data:image/png;base64,{b64}" width="256" height="256" />
</svg>'''

with open('client/public/favicon.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content)

# Copy to dist
dist = Path('client/dist')
if dist.exists():
    for name in ['favicon.ico', 'favicon.svg', 'favicon-32x32.png', 'favicon-16x16.png', 'favicon-48x48.png', 'apple-touch-icon.png']:
        shutil.copy2(f'client/public/{name}', dist / name)

print('All favicon assets generated and synced!')
