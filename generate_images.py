"""Generate placeholder photography images efficiently using Pillow + numpy."""
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

Palettes = [
    [(0, 0, 0), (8, 8, 12), (212, 175, 55, 40), (30, 30, 30)],
    [(10, 8, 5), (15, 12, 8), (248, 245, 240, 30), (212, 175, 55, 30)],
    [(3, 8, 15), (10, 15, 25), (212, 175, 55, 25), (40, 45, 50)],
    [(5, 5, 5), (15, 10, 5), (212, 175, 55, 35), (50, 30, 15)],
    [(15, 10, 0), (20, 15, 5), (212, 175, 55, 45), (40, 30, 15)],
    [(0, 0, 5), (5, 5, 10), (212, 175, 55, 20), (25, 25, 30)],
]

def create_image(width, height, palette_idx):
    palette = Palettes[palette_idx]
    bg = palette[0]
    gold = palette[2][:3]

    y_idx, x_idx = np.ogrid[:height, :width]
    dist = (x_idx + y_idx) / (width + height)
    intensity = (15 + dist * palette[2][3]).astype(np.float32)

    arr = np.zeros((height, width, 3), dtype=np.float32)
    for c in range(3):
        base = float(bg[c])
        arr[:, :, c] = np.clip(base + intensity * (gold[c] / 255.0), 0, 255)

    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), 'RGB')
    draw = ImageDraw.Draw(img)

    for j in range(0, 12):
        x = int(width * 0.08 + j * (width * 0.84 / 12))
        draw.line([(x, 0), (x + height // 4, height)], fill=gold, width=2)

    arr2 = np.array(img, dtype=np.int16)
    noise = np.random.randint(-5, 6, (height, width, 3), dtype=np.int16)
    arr2 = np.clip(arr2 + noise, 0, 255).astype(np.uint8)
    img = Image.fromarray(arr2, 'RGB')

    return img

def main():
    os.makedirs('client/public/images/services', exist_ok=True)
    os.makedirs('client/public/images/projects', exist_ok=True)
    os.makedirs('client/public/images/gallery', exist_ok=True)
    os.makedirs('client/public/images/team', exist_ok=True)

    create_image(1920, 1080, 5).save('client/public/images/hero-bg.jpg', quality=90)
    create_image(800, 1000, 0).save('client/public/images/team/arun-kannan.jpg', quality=90)
    create_image(800, 600, 3).save('client/public/images/contact.jpg', quality=90)
    create_image(1920, 600, 0).save('client/public/images/cta-bg.jpg', quality=90)
    create_image(1200, 800, 4).save('client/public/images/about.jpg', quality=90)

    for i, name in enumerate(['wedding', 'candid', 'videography', 'pre-wedding', 'traditional', 'events', 'portrait', 'outdoor']):
        create_image(800, 600, [0, 1, 5, 4, 3, 2, 0, 1][i]).save(f'client/public/images/services/{name}.jpg', quality=88)

    for i, name in enumerate(['traditional-wedding', 'temple-wedding', 'pre-wedding', 'couple-portraits', 'cultural-celebration', 'birthday']):
        create_image(1200, 800, [1, 3, 4, 1, 3, 2][i]).save(f'client/public/images/projects/{name}.jpg', quality=88)

    ratios = [(400, 500), (500, 500), (400, 500), (500, 333), (400, 500), (500, 500), (500, 400), (500, 375)]
    for i in range(16):
        w, h = ratios[i % len(ratios)]
        create_image(w, h, [0, 5, 1, 3, 4, 2, 0, 1][i % 8]).save(f'client/public/images/gallery/img-{i+1:02d}.jpg', quality=85)

    print("All images generated!")

if __name__ == '__main__':
    main()
