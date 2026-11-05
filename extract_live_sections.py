import urllib.request
from bs4 import BeautifulSoup
import json

headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request('https://shilohoak.health/', headers=headers)
html = urllib.request.urlopen(req).read().decode('utf-8', errors='ignore')
soup = BeautifulSoup(html, 'html.parser')

sections = soup.find_all('section', class_='elementor-element')
print(f"Total elementor sections: {len(sections)}")

# Let's inspect the main top-level containers/sections
main = soup.find('main') or soup.find('article') or soup.find('div', class_='entry-content')
top_sections = main.find_all(['section', 'div'], recursive=False) if main else []
print(f"Top sections in main: {len(top_sections)}")

# Let's list all elements with class containing 'elementor-top-section' or 'e-con'
e_sections = soup.find_all(class_=lambda c: c and ('elementor-top-section' in c or 'e-con--top' in c))
print(f"e_sections found: {len(e_sections)}")

for i, sec in enumerate(e_sections):
    sec_id = sec.get('id', '')
    sec_classes = " ".join(sec.get('class', []))
    headings = [h.get_text(strip=True) for h in sec.find_all(['h1', 'h2', 'h3', 'h4'])]
    print(f"\n--- Section {i+1} [id='{sec_id}'] classes: {sec_classes[:60]}... ---")
    print("Headings:", headings[:5])
    # check images
    imgs = [img.get('src') or img.get('data-src') for img in sec.find_all('img')]
    print("Images count:", len(imgs), imgs[:3])
