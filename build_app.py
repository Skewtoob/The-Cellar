import os
import sys
import json

def build():
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()

    gamedata_tag = '<script id="gamedata" type="application/json">'
    gamedata_idx = html.find(gamedata_tag)
    gamedata_end_tag = '</script>'
    gamedata_end_idx = html.find(gamedata_end_tag, gamedata_idx)

    if gamedata_idx == -1:
        print("Could not find gamedata script tag!")
        sys.exit(1)

    json_data_block = html[gamedata_idx:gamedata_end_idx + len(gamedata_end_tag)]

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
