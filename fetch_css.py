import urllib.request
import re
import json

urls = [
    "https://shilohoak.health/wp-content/uploads/elementor/css/post-392.css",
    "https://shilohoak.health/wp-content/uploads/elementor/css/post-1070.css",
    "https://shilohoak.health/wp-content/themes/astra/assets/css/minified/frontend.min.css"
]

headers = {'User-Agent': 'Mozilla/5.0'}

for url in urls:
    filename = url.split('/')[-1].split('?')[0]
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as resp:
            content = resp.read().decode('utf-8', errors='ignore')
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Downloaded {filename} ({len(content)} bytes)")
    except Exception as e:
        print(f"Error {url}: {e}")
