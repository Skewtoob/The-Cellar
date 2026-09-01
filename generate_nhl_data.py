"""
Generate a complete, authentic historical NHL dataset for The Cellar (Hockey Edition),
including General Managers (GM) and Head Coaches (HC) with real futility metrics.
"""
import json

def generate_nhl_dataset():
    team_years = [
        # --- ALL-TIME NHL FUTILITY TITANS ---
        {
            "y": 1974, "t": "Washington Capitals", "w": 8, "l": 67, "t_tie": 5, "pts": 21,
            "gf": 181, "ga": 446, "diff": -265,
            "gm": {"name": "Milt Schmidt", "stat": "📉 8–67–5 (.131) · Worst goal differential (-265) in modern sports history", "flaw": "Expansion draft full of minor leaguers"},
            "coach": {"name": "Jimmy Anderson / Red Sullivan", "stat": "📋 Fired after 4–54–3 · 'I\\'d rather find out my wife was cheating than keep losing like this'", "flaw": "Allowed 5.58 goals per game"},
            "roster": [
                {"name": "Ron Low", "pos": "G", "gaa": 5.45, "sv": 0.855, "w": 8, "l": 36, "pm": 0, "flaw": "Allowed 236 goals in 48 games played", "brick": 75},
                {"name": "Michel Belhumeur", "pos": "G", "gaa": 5.36, "sv": 0.860, "w": 0, "l": 24, "pm": 0, "flaw": "0–24–3 record in 35 appearances", "brick": 78},
                {"name": "Tommy Williams", "pos": "C", "g": 22, "a": 36, "pts": 58, "pm": -45, "flaw": "Team leading scorer with -45 plus/minus", "brick": 58},
                {"name": "Denis Dupere", "pos": "LW", "g": 20, "a": 15, "pts": 35, "pm": -36, "flaw": "Only 35 points in 53 games", "brick": 62},
                {"name": "Stan Gilbertson", "pos": "RW", "g": 18, "a": 15, "pts": 33, "pm": -38, "flaw": "Averaged a goal every 4.3 games", "brick": 60},
                {"name": "Yvon Labre", "pos": "D", "g": 3, "a": 24, "pts": 27, "pm": -54, "flaw": "-54 plus/minus & 182 penalty minutes", "brick": 68},
                {"name": "Bill Mikkelson", "pos": "D", "g": 3, "a": 8, "pts": 11, "pm": -82, "flaw": "-82 plus/minus (Worst in NHL history)", "brick": 82},
                {"name": "Nelson Pyatt", "pos": "F", "g": 6, "a": 5, "pts": 11, "pm": -26, "flaw": "Minus-26 in just 16 games played", "brick": 64}
            ]
        },
        {
            "y": 1992, "t": "San Jose Sharks", "w": 11, "l": 71, "t_tie": 2, "pts": 24,
            "gf": 218, "ga": 414, "diff": -196,
            "gm": {"name": "Jack Ferreira / Chuck Grillo", "stat": "📉 11–71–2 (.143) · Tied NHL record with 71 regulation losses · 17-game losing streak", "flaw": "Traded away top veteran depth"},
            "coach": {"name": "George Kingston", "stat": "📋 28–129–7 over 2 seasons · 17-game losing skid · Outscored by 196 goals", "flaw": "Overly complicated European system in Cow Palace"},
            "roster": [
                {"name": "Jeff Hackett", "pos": "G", "gaa": 5.28, "sv": 0.856, "w": 2, "l": 30, "pm": 0, "flaw": "2–30–1 record with 5.28 GAA", "brick": 76},
                {"name": "Arturs Irbe", "pos": "G", "gaa": 4.11, "sv": 0.886, "w": 7, "l": 20, "pm": 0, "flaw": "Faced 38.5 shots per 60 minutes", "brick": 60},
                {"name": "Kelly Kisio", "pos": "C", "g": 26, "a": 52, "pts": 78, "pm": -43, "flaw": "-43 rating despite leading team in points", "brick": 55},
                {"name": "Johan Garpenlov", "pos": "LW", "g": 22, "a": 44, "pts": 66, "pm": -28, "flaw": "Held scoreless in 18 straight road games", "brick": 57},
                {"name": "Rob Gaudreau", "pos": "RW", "g": 23, "a": 20, "pts": 43, "pm": -30, "flaw": "Scored 9 goals in 2 games, then disappeared", "brick": 59},
                {"name": "Doug Wilson", "pos": "D", "g": 3, "a": 17, "pts": 20, "pm": -42, "flaw": "Age 35 Hall of Famer battered by injuries", "brick": 61},
                {"name": "Neil Wilkinson", "pos": "D", "g": 1, "a": 7, "pts": 8, "pm": -45, "flaw": "107 penalty minutes and -45 rating", "brick": 67},
                {"name": "Robin Bawa", "pos": "F", "g": 5, "a": 0, "pts": 5, "pm": -18, "flaw": "0 assists in 42 games played", "brick": 66}
            ]
        },
        {
            "y": 1992, "t": "Ottawa Senators", "w": 10, "l": 70, "t_tie": 4, "pts": 24,
            "gf": 202, "ga": 395, "diff": -193,
            "gm": {"name": "Randy Sexton", "stat": "📉 10–70–4 (.143) · 1–40–1 road record · Lost 38 consecutive road games", "flaw": "'Fall for Daigle' draft lottery strategy"},
            "coach": {"name": "Rick Bowness", "stat": "📋 10–70–4 · 38 consecutive road losses · -193 goal differential", "flaw": "39–178–13 career Senators coaching record"},
            "roster": [
                {"name": "Peter Sidorkiewicz", "pos": "G", "gaa": 4.43, "sv": 0.856, "w": 8, "l": 46, "pm": 0, "flaw": "NHL-record 46 goaltender losses in one season", "brick": 79},
                {"name": "Daniel Berthiaume", "pos": "G", "gaa": 4.54, "sv": 0.871, "w": 2, "l": 17, "pm": 0, "flaw": "Allowed 4+ goals in 14 of 19 starts", "brick": 72},
                {"name": "Norm Maciver", "pos": "D", "g": 17, "a": 46, "pts": 63, "pm": -46, "flaw": "Offensive defenseman with -46 rating", "brick": 59},
                {"name": "Sylvain Turgeon", "pos": "LW", "g": 25, "a": 18, "pts": 43, "pm": -39, "flaw": "25 goals overshadowed by -39 rating", "brick": 58},
                {"name": "Bob Kudelski", "pos": "RW", "g": 21, "a": 14, "pts": 35, "pm": -35, "flaw": "Averaged only 1.8 shots per game", "brick": 61},
                {"name": "Jamie Baker", "pos": "C", "g": 9, "a": 10, "pts": 19, "pm": -38, "flaw": "-38 plus/minus across 76 games", "brick": 65},
                {"name": "Brad Shaw", "pos": "D", "g": 7, "a": 16, "pts": 23, "pm": -49, "flaw": "-49 plus/minus as top-pairing blueliner", "brick": 69},
                {"name": "Darcy Loewen", "pos": "F", "g": 4, "a": 5, "pts": 9, "pm": -30, "flaw": "145 penalty minutes in 79 games", "brick": 67}
            ]
        },
        {
            "y": 1980, "t": "Winnipeg Jets", "w": 9, "l": 57, "t_tie": 14, "pts": 32,
            "gf": 246, "ga": 400, "diff": -154,
            "gm": {"name": "John Ferguson", "stat": "📉 30-game winless streak (NHL record) · 9–57–14 record", "flaw": "Merged WHA roster stripped of top talent"},
            "coach": {"name": "Tom McVie / Bill Sutherland", "stat": "📋 30 consecutive games without a victory · Fired in December", "flaw": "Allowed 5.0 goals per game"},
            "roster": [
                {"name": "Markus Mattsson", "pos": "G", "gaa": 4.54, "sv": 0.865, "w": 3, "l": 21, "pm": 0, "flaw": "3–21–4 in 31 starts", "brick": 73},
                {"name": "Lindsay Middlebrook", "pos": "G", "gaa": 5.12, "sv": 0.852, "w": 2, "l": 8, "pm": 0, "flaw": "Surrendered 5+ goals in 6 straight starts", "brick": 75},
                {"name": "Dave Christian", "pos": "RW", "g": 28, "a": 43, "pts": 71, "pm": -26, "flaw": "'Miracle on Ice' Olympic hero on 9-win team", "brick": 50},
                {"name": "Morris Lukowich", "pos": "LW", "g": 33, "a": 34, "pts": 67, "pm": -42, "flaw": "-42 plus/minus rating", "brick": 54},
                {"name": "Ron Wilson", "pos": "C", "g": 18, "a": 33, "pts": 51, "pm": -29, "flaw": "Struggled in defensive zone faceoffs", "brick": 59},
                {"name": "Barry Long", "pos": "D", "g": 6, "a": 26, "pts": 32, "pm": -48, "flaw": "-48 rating as captain blueliner", "brick": 66},
                {"name": "Craig Norwich", "pos": "D", "g": 3, "a": 13, "pts": 16, "pm": -35, "flaw": "Traded mid-season after defensive struggles", "brick": 63},
                {"name": "Jimmy Mann", "pos": "F", "g": 3, "a": 3, "pts": 6, "pm": -20, "flaw": "105 penalty minutes in 37 games", "brick": 68}
            ]
        },
        {
            "y": 1999, "t": "Atlanta Thrashers", "w": 14, "l": 57, "t_tie": 7, "pts": 39,
            "gf": 170, "ga": 313, "diff": -143,
            "gm": {"name": "Don Waddell", "stat": "📉 14–57–7 (.224) · Expansion draft that yielded Patrik Stefan #1 overall pick", "flaw": "Drafted Patrik Stefan over Sedin twins"},
            "coach": {"name": "Curt Fraser", "stat": "📋 14–57–7 · Surrendered 313 goals · Scored league-worst 170 goals", "flaw": "Averaged only 2.07 goals for per game"},
            "roster": [
                {"name": "Damian Rhodes", "pos": "G", "gaa": 2.88, "sv": 0.903, "w": 5, "l": 19, "pm": 0, "flaw": "Missed 54 games due to neck and shoulder injuries", "brick": 58},
                {"name": "Norm Maracle", "pos": "G", "gaa": 3.49, "sv": 0.890, "w": 4, "l": 19, "pm": 0, "flaw": "Struggled as primary replacement netminder", "brick": 67},
                {"name": "Ray Ferraro", "pos": "C", "g": 19, "a": 25, "pts": 44, "pm": -33, "flaw": "Veteran leader with -33 rating", "brick": 52},
                {"name": "Andrew Brunette", "pos": "LW", "g": 23, "a": 27, "pts": 50, "pm": -32, "flaw": "Team leading point producer at 50 points", "brick": 50},
                {"name": "Donald Audette", "pos": "RW", "g": 19, "a": 13, "pts": 32, "pm": -24, "flaw": "Small winger pushed around along boards", "brick": 56},
                {"name": "Yannick Tremblay", "pos": "D", "g": 10, "a": 21, "pts": 31, "pm": -39, "flaw": "-39 rating as top offensive defenseman", "brick": 62},
                {"name": "Darryl Shannon", "pos": "D", "g": 5, "a": 13, "pts": 18, "pm": -29, "flaw": "Physical defenseman struggled against speed", "brick": 60},
                {"name": "Patrik Stefan", "pos": "F", "g": 5, "a": 20, "pts": 25, "pm": -22, "flaw": "#1 overall draft pick managed 5 goals", "brick": 64}
            ]
        },
        {
            "y": 2016, "t": "Colorado Avalanche", "w": 22, "l": 56, "t_tie": 4, "pts": 48,
            "gf": 166, "ga": 278, "diff": -112,
            "gm": {"name": "Joe Sakic", "stat": "📉 22–56–4 (48 pts) · 21 points behind 29th place · Worst cap-era season", "flaw": "Patrick Roy resigned right before training camp"},
            "coach": {"name": "Jared Bednar", "stat": "📋 Hired in August with 2 weeks prep · 48 points · -112 goal differential", "flaw": "Lost 24 of final 30 games"},
            "roster": [
                {"name": "Calvin Pickard", "pos": "G", "gaa": 2.98, "sv": 0.904, "w": 15, "l": 31, "pm": 0, "flaw": "31 regulation losses in 50 games", "brick": 62},
                {"name": "Semyon Varlamov", "pos": "G", "gaa": 3.38, "sv": 0.898, "w": 6, "l": 17, "pm": 0, "flaw": "Injured groin cut season to 24 games", "brick": 63},
                {"name": "Nathan MacKinnon", "pos": "C", "g": 16, "a": 37, "pts": 53, "pm": -14, "flaw": "Only 16 goals across 82 games", "brick": 48},
                {"name": "Matt Duchene", "pos": "C", "g": 18, "a": 23, "pts": 41, "pm": -34, "flaw": "Locker room trade drama; -34 plus/minus", "brick": 54},
                {"name": "Gabriel Landeskog", "pos": "LW", "g": 18, "a": 15, "pts": 33, "pm": -25, "flaw": "33 points in 72 games; -25 rating", "brick": 52},
                {"name": "Mikko Rantanen", "pos": "RW", "g": 20, "a": 18, "pts": 38, "pm": -25, "flaw": "Rookie forward on broken offense", "brick": 50},
                {"name": "Tyson Barrie", "pos": "D", "g": 7, "a": 31, "pts": 38, "pm": -34, "flaw": "-34 rating as offensive quarterback", "brick": 57},
                {"name": "Francois Beauchemin", "pos": "D", "g": 5, "a": 13, "pts": 18, "pm": -14, "flaw": "Age 36 blueliner bought out next summer", "brick": 60}
            ]
        },
        # --- BENCHMARK DYNASTIES ---
        {
            "y": 1976, "t": "Montreal Canadiens", "w": 60, "l": 8, "t_tie": 12, "pts": 132,
            "gf": 387, "ga": 171, "diff": +216,
            "gm": {"name": "Sam Pollock", "stat": "🏆 60–8–12 (132 pts) · +216 goal differential · 9 future Hall of Famers", "flaw": "None"},
            "coach": {"name": "Scotty Bowman", "stat": "📋 60–8–12 (.825) · 9x Stanley Cup Champion Head Coach · Historic dominance", "flaw": "None"},
            "roster": [
                {"name": "Ken Dryden", "pos": "G", "gaa": 2.14, "sv": 0.920, "w": 41, "l": 6, "pm": 0, "flaw": "Hall of Fame 5x Vezina trophy winner", "brick": 26},
                {"name": "Michel Larocque", "pos": "G", "gaa": 2.09, "sv": 0.922, "w": 19, "l": 2, "pm": 0, "flaw": "Elite Vezina tandem backup", "brick": 28},
                {"name": "Guy Lafleur", "pos": "RW", "g": 56, "a": 80, "pts": 136, "pm": +89, "flaw": "Hart & Art Ross MVP; +89 rating", "brick": 22},
                {"name": "Steve Shutt", "pos": "LW", "g": 60, "a": 45, "pts": 105, "pm": +88, "flaw": "NHL-leading 60 goals; +88 rating", "brick": 24},
                {"name": "Jacques Lemaire", "pos": "C", "g": 34, "a": 41, "pts": 75, "pm": +70, "flaw": "Hall of Fame two-way center", "brick": 30},
                {"name": "Larry Robinson", "pos": "D", "g": 19, "a": 66, "pts": 85, "pm": +120, "flaw": "NHL-record +120 plus/minus in one season", "brick": 20},
                {"name": "Guy Lapointe", "pos": "D", "g": 25, "a": 51, "pts": 76, "pm": +69, "flaw": "Hall of Fame powerhouse blueliner", "brick": 27},
                {"name": "Bob Gainey", "pos": "F", "g": 14, "a": 19, "pts": 33, "pm": +28, "flaw": "4x Selke trophy defensive forward", "brick": 35}
            ]
        },
        {
            "y": 1983, "t": "Edmonton Oilers", "w": 57, "l": 18, "t_tie": 5, "pts": 119,
            "gf": 446, "ga": 314, "diff": +132,
            "gm": {"name": "Glen Sather", "stat": "🏆 446 goals scored (5.58 per game) · Wayne Gretzky 205 points", "flaw": "None"},
            "coach": {"name": "Glen Sather", "stat": "📋 57–18–5 · 5.58 goals per game · First Stanley Cup in franchise history", "flaw": "None"},
            "roster": [
                {"name": "Grant Fuhr", "pos": "G", "gaa": 3.91, "sv": 0.883, "w": 30, "l": 10, "pm": 0, "flaw": "Hall of Fame clutch money goaltender", "brick": 39},
                {"name": "Andy Moog", "pos": "G", "gaa": 3.77, "sv": 0.882, "w": 27, "l": 8, "pm": 0, "flaw": "William Jennings trophy tandem", "brick": 40},
                {"name": "Wayne Gretzky", "pos": "C", "g": 87, "a": 118, "pts": 205, "pm": +76, "flaw": "'The Great One' 205 points & 87 goals", "brick": 15},
                {"name": "Mark Messier", "pos": "LW", "g": 37, "a": 64, "pts": 101, "pm": +40, "flaw": "Conn Smythe playoff MVP", "brick": 25},
                {"name": "Jari Kurri", "pos": "RW", "g": 52, "a": 61, "pts": 113, "pm": +38, "flaw": "Hall of Fame Finnish sniper", "brick": 26},
                {"name": "Glenn Anderson", "pos": "RW", "g": 54, "a": 45, "pts": 99, "pm": +25, "flaw": "Speedy Hall of Fame winger", "brick": 29},
                {"name": "Paul Coffey", "pos": "D", "g": 40, "a": 86, "pts": 126, "pm": +52, "flaw": "40 goals from the blue line", "brick": 22},
                {"name": "Charlie Huddy", "pos": "D", "g": 8, "a": 34, "pts": 42, "pm": +62, "flaw": "+62 plus/minus defensive anchor", "brick": 34}
            ]
        }
    ]

    name_to_id = {}
    names_list = []

    def get_name_id(name):
        if name not in name_to_id:
            name_to_id[name] = len(names_list)
            names_list.append(name)
        return name_to_id[name]

    POS_CODES = {"C": 0, "LW": 1, "RW": 2, "D": 3, "G": 4, "F": 5}

    encoded_tys = []
    for ty in team_years:
        encoded_roster = []
        for p in ty["roster"]:
            nid = get_name_id(p["name"])
            pcode = POS_CODES.get(p["pos"], 0)
            encoded_roster.append([
                nid,
                pcode,
                p.get("g", 0),
                p.get("a", 0),
                p.get("pts", 0),
                p.get("pm", 0),
                round(p.get("gaa", 0.0) * 100),
                round(p.get("sv", 0.0) * 1000),
                p.get("w", 0),
                p.get("l", 0),
                p["brick"]
            ])
        encoded_tys.append({
            "y": ty["y"],
            "t": ty["t"],
            "w": ty["w"],
            "l": ty["l"],
            "pts": ty.get("pts", ty["w"] * 2),
            "gf": ty.get("gf", 200),
            "ga": ty.get("ga", 300),
            "gm": ty.get("gm", {"name": "Front Office", "stat": "General Manager", "flaw": "Draft bust"}),
            "coach": ty.get("coach", {"name": "Head Coach", "stat": "Head Coach", "flaw": "Bad tactics"}),
            "R": encoded_roster
        })

    dataset = {
        "names": names_list,
        "ty": encoded_tys,
        "meta": {
            "sport": "nhl",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/nhl_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated NHL dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_nhl_dataset()
