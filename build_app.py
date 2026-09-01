import os
import sys
import json

def build():
    # Read gamedata directly from data/gamedata.json
    if os.path.exists('data/gamedata.json'):
        with open('data/gamedata.json', 'r', encoding='utf-8') as f:
            json_str = f.read().strip()
    else:
        print("data/gamedata.json not found!")
        sys.exit(1)

    json_data_block = f'<script id="gamedata" type="application/json">{json_str}</script>'

    # Read our separate template parts
    with open('head_and_styles.html', 'r', encoding='utf-8') as f:
        head_html = f.read()

    with open('body_markup.html', 'r', encoding='utf-8') as f:
        body_html = f.read()

    with open('app_logic.js', 'r', encoding='utf-8') as f:
        js_code = f.read()

    full_output = head_html + "\n" + body_html + "\n" + json_data_block + "\n<script>\n" + js_code + "\n</script>\n</body>\n</html>"

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(full_output)

    print("index.html successfully updated! Total length:", len(full_output))

if __name__ == '__main__':
    build()
