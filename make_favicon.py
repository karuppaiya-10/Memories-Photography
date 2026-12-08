from PIL import Image

img = Image.open('client/public/images/admin-login-logo-clean.png').convert('RGBA')

# The top shutter icon is centered at x=162, y=30
# Radius is about 28px: x in [134, 190], y in [2, 58]
box = (133, 2, 191, 60)
aperture = img.crop(box)

# Crop exactly to non-transparent pixels
bbox = aperture.getbbox()
if bbox:
    aperture = aperture.crop(bbox)

# Create high-res circular badge with dark luxury background
size = 256
canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))

# Resize aperture to 230x230 with high-quality resampling
aw, ah = aperture.size
scale = 230 / max(aw, ah)
new_w = int(aw * scale)
new_h = int(ah * scale)
aperture_resized = aperture.resize((new_w, new_h), Image.Resampling.LANCZOS)

offset = ((size - new_w) // 2, (size - new_h) // 2)
canvas.paste(aperture_resized, offset, aperture_resized)

# Save high-res PNG, 32x32, 16x16, apple-touch, and ICO
canvas.save('client/public/favicon-256x256.png')

icon_32 = canvas.resize((32, 32), Image.Resampling.LANCZOS)
icon_32.save('client/public/favicon-32x32.png')

icon_16 = canvas.resize((16, 16), Image.Resampling.LANCZOS)
icon_16.save('client/public/favicon-16x16.png')

# Apple touch icon on luxury dark background
apple_touch = Image.new('RGBA', (180, 180), (12, 13, 16, 255))
icon_150 = canvas.resize((150, 150), Image.Resampling.LANCZOS)
apple_touch.paste(icon_150, ((180 - 150) // 2, (180 - 150) // 2), icon_150)
apple_touch.save('client/public/apple-touch-icon.png')

# Multi-resolution ICO
canvas.save('client/public/favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

print("Updated favicons generated successfully!")
