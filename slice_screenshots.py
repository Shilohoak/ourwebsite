from PIL import Image

def slice_image(img_path, prefix):
    img = Image.open(img_path)
    w, h = img.size
    print(f"{img_path}: {w}x{h}")
    slice_height = 1500
    slices = []
    for y in range(0, h, slice_height):
        box = (0, y, w, min(y + slice_height, h))
        slice_img = img.crop(box)
        slice_name = f"C:\\Users\\RP\\.gemini\\antigravity\\brain\\5be8dbf4-65cd-4a68-8478-c952139e47aa\\{prefix}_slice_{y}.png"
        slice_img.save(slice_name)
        slices.append(slice_name)
    return slices

print("Live slices:")
slice_image("live_home_full.png", "live")
print("Local slices:")
slice_image("local_home_full.png", "local")
