from bs4 import BeautifulSoup

with open('live_html.html', 'w', encoding='utf-8') as f:
    pass

import urllib.request
headers = {'User-Agent': 'Mozilla/5.0'}
req = urllib.request.Request('https://shilohoak.health/', headers=headers)
content = urllib.request.urlopen(req).read().decode('utf-8', errors='ignore')
with open('live_html.html', 'w', encoding='utf-8') as f:
    f.write(content)

soup = BeautifulSoup(content, 'html.parser')
containers = soup.find_all(class_=lambda c: c and 'e-con' in c)
print(f"Total e-con elements: {len(containers)}")

# Get direct children of .elementor
elementor_div = soup.find(class_='elementor')
if elementor_div:
    top_children = elementor_div.find_all(recursive=False)
    print(f"Direct children of .elementor: {len(top_children)}")
    for i, c in enumerate(top_children):
        cls = " ".join(c.get('class', []))
        text_sample = c.get_text(" ", strip=True)[:100]
        print(f"Child {i}: tag={c.name}, class={cls[:40]}, text={text_sample}")
