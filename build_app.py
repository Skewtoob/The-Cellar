import os
import sys
import json

def build():
    # Read baseball gamedata
    if os.path.exists('data/gamedata.json'):
        with open('data/gamedata.json', 'r', encoding='utf-8') as f:
            mlb_json_str = f.read().strip()
    else:
        print("data/gamedata.json not found!")
        sys.exit(1)

    # Read NBA gamedata
    if os.path.exists('data/nba_gamedata.json'):
        with open('data/nba_gamedata.json', 'r', encoding='utf-8') as f:
            nba_json_str = f.read().strip()
    else:
        print("data/nba_gamedata.json not found!")
        sys.exit(1)

    # Read NFL gamedata
    if os.path.exists('data/nfl_gamedata.json'):
        with open('data/nfl_gamedata.json', 'r', encoding='utf-8') as f:
            nfl_json_str = f.read().strip()
    else:
        nfl_json_str = "{}"

    # Read NHL gamedata
    if os.path.exists('data/nhl_gamedata.json'):
        with open('data/nhl_gamedata.json', 'r', encoding='utf-8') as f:
            nhl_json_str = f.read().strip()
    else:
        nhl_json_str = "{}"

    # Read WNBA gamedata
    if os.path.exists('data/wnba_gamedata.json'):
        with open('data/wnba_gamedata.json', 'r', encoding='utf-8') as f:
            wnba_json_str = f.read().strip()
    else:
        wnba_json_str = "{}"

    # Read Soccer gamedata
    if os.path.exists('data/soccer_gamedata.json'):
        with open('data/soccer_gamedata.json', 'r', encoding='utf-8') as f:
            soccer_json_str = f.read().strip()
    else:
        soccer_json_str = "{}"

    # Read Women's Soccer gamedata
    if os.path.exists('data/wsoccer_gamedata.json'):
        with open('data/wsoccer_gamedata.json', 'r', encoding='utf-8') as f:
            wsoccer_json_str = f.read().strip()
    else:
        wsoccer_json_str = "{}"

    # Read Tennis gamedata
    if os.path.exists('data/tennis_gamedata.json'):
        with open('data/tennis_gamedata.json', 'r', encoding='utf-8') as f:
            tennis_json_str = f.read().strip()
    else:
        tennis_json_str = "{}"

    # Read Women's Tennis gamedata
    if os.path.exists('data/wtennis_gamedata.json'):
        with open('data/wtennis_gamedata.json', 'r', encoding='utf-8') as f:
            wtennis_json_str = f.read().strip()
    else:
        wtennis_json_str = "{}"

    # Read Golf gamedata
    if os.path.exists('data/golf_gamedata.json'):
        with open('data/golf_gamedata.json', 'r', encoding='utf-8') as f:
            golf_json_str = f.read().strip()
    else:
        golf_json_str = "{}"

    # Read Women's Golf gamedata
    if os.path.exists('data/wgolf_gamedata.json'):
        with open('data/wgolf_gamedata.json', 'r', encoding='utf-8') as f:
            wgolf_json_str = f.read().strip()
    else:
        wgolf_json_str = "{}"

    json_data_block = (
        f'<script id="mlb_gamedata" type="application/json">{mlb_json_str}</script>\n'
        f'<script id="nba_gamedata" type="application/json">{nba_json_str}</script>\n'
        f'<script id="nfl_gamedata" type="application/json">{nfl_json_str}</script>\n'
        f'<script id="nhl_gamedata" type="application/json">{nhl_json_str}</script>\n'
        f'<script id="wnba_gamedata" type="application/json">{wnba_json_str}</script>\n'
        f'<script id="soccer_gamedata" type="application/json">{soccer_json_str}</script>\n'
        f'<script id="wsoccer_gamedata" type="application/json">{wsoccer_json_str}</script>\n'
        f'<script id="tennis_gamedata" type="application/json">{tennis_json_str}</script>\n'
        f'<script id="wtennis_gamedata" type="application/json">{wtennis_json_str}</script>\n'
        f'<script id="golf_gamedata" type="application/json">{golf_json_str}</script>\n'
        f'<script id="wgolf_gamedata" type="application/json">{wgolf_json_str}</script>\n'
        f'<script id="gamedata" type="application/json">{mlb_json_str}</script>'
    )

    with open('head_and_styles.html', 'r', encoding='utf-8') as f:
        head_html = f.read()

    with open('body_markup.html', 'r', encoding='utf-8') as f:
        body_html = f.read()

    # Load JS modules
    js_files = [
        'js/shared_data.js',
        'js/mlb_engine.js',
        'js/nba_engine.js',
        'js/nfl_engine.js',
        'js/nhl_engine.js',
        'js/wnba_engine.js',
        'js/soccer_engine.js',
        'js/wsoccer_engine.js',
        'js/tennis_engine.js',
        'js/wtennis_engine.js',
        'js/golf_engine.js',
        'js/wgolf_engine.js',
        'js/scorebook_renderer.js',
        'js/app_main.js'
    ]
    
    js_contents = []
    for js_f in js_files:
        if os.path.exists(js_f):
            with open(js_f, 'r', encoding='utf-8') as f:
                js_contents.append(f.read())
        else:
            print(f"Warning: {js_f} not found yet.")

    combined_js = "\n\n".join(js_contents)

    full_output = (
        head_html + "\n" +
        body_html + "\n" +
        json_data_block + "\n" +
        "<script>\n" +
        combined_js + "\n" +
        "</script>\n</body>\n</html>"
    )

    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(full_output)

    print("index.html successfully generated! Total length:", len(full_output))

if __name__ == '__main__':
    build()
