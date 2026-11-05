import urllib.request, ssl, re, json
from bs4 import BeautifulSoup

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

req = urllib.request.Request("https://shilohoak.health/", headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8', errors='ignore')
soup = BeautifulSoup(html, 'html.parser')

print("=== LOGO INSPECTION ===")
logo_imgs = soup.find_all('img', class_=lambda c: c and ('logo' in str(c).lower() or 'custom-logo' in str(c).lower()))
for img in logo_imgs:
    print("Logo tag:", img)
    print("Parent:", img.parent)

# Check all images in header
header = soup.find('header')
if header:
    for img in header.find_all('img'):
        print("Header img src:", img.get('src'))
        print("Header img data-public-id:", img.get('data-public-id'))
        print("Header img srcset:", img.get('srcset'))

# Check all stylesheets
css_links = [l.get('href') for l in soup.find_all('link', rel='stylesheet')]
print("\n=== CSS LINKS ===")
for c in css_links:
    if 'elementor' in c or 'astra' in c or 'custom' in c:
        print("CSS:", c)
