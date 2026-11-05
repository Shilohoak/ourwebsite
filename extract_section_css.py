import re

with open('post-1070.css', 'r', encoding='utf-8') as f:
    css = f.read()

section_ids = [
    '8dd6', '32fd', 'bd0c', '142d', '5c6e', '49b5', 
    '5b77', '2255', '745d', 'abba', 'a9d5', '847b', 'cc24'
]

for sid in section_ids:
    print(f"\n==================== SECTION {sid} ====================")
    # Find all selectors matching elementor-element-{sid}
    pattern = rf'(\.elementor-element-{sid}[^{{]*)\{{([^}}]+)\}}'
    matches = re.findall(pattern, css)
    for selector, rules in matches:
        rules_clean = [r.strip() for r in rules.split(';') if r.strip()]
        # Filter for backgrounds, borders, paddings, colors, fonts
        relevant = [r for r in rules_clean if any(k in r for k in [
            'background', 'border', 'padding', 'margin', 'width', 'max-width', 'color', 'radius', 'box-shadow'
        ])]
        if relevant:
            print(f"Selector: {selector.strip()}")
            for r in relevant:
                print(f"   {r};")
