import re

with open('post-1070.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Find all background-color, background: in css
bg_matches = set(re.findall(r'background(?:-color)?:\s*([^;]+);', css))
print("Background styles found:")
for b in sorted(bg_matches):
    if any(k in b for k in ['#', 'rgb', 'var']):
        print(" ", b)

# Find all box-shadow
shadow_matches = set(re.findall(r'box-shadow:\s*([^;]+);', css))
print("\nBox-shadow styles found:")
for s in sorted(shadow_matches):
    print(" ", s)

# Find all border-radius
radius_matches = set(re.findall(r'border-radius:\s*([^;]+);', css))
print("\nBorder-radius styles found:")
for r in sorted(radius_matches):
    print(" ", r)
