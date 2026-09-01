"""
Generate authentic historical Women's World Soccer dataset for The Cellar.
Features worst NWSL and Women's Super League campaigns and champions.
"""
import json

def generate_wsoccer_dataset():
    team_years = [
        # 1. 2018 Sky Blue FC (1 win in 24 games, 23-game winless start)
        {
            "y": 2018, "t": "Sky Blue FC", "w": 1, "d": 6, "l": 17, "pts": 9,
            "gf": 21, "ga": 52, "diff": -31,
            "gm": {"name": "Tony Novo", "stat": "📉 1 win in 24 games · 23-game winless skid · Facility controversies", "flaw": "Substandard training facilities and housing"},
            "coach": {"name": "Denise Reddy", "stat": "📋 1–6–17 (.167) · Failed to win until final game of the year", "flaw": "Conceded 2.16 goals per game"},
            "roster": [
                {"name": "Kailen Sheridan", "pos": "GK", "cs": 1, "ga": 52, "apps": 23, "flaw": "Led NWSL with 108 saves while conceding 52 goals", "brick": 60},
                {"name": "Christie Pearce Rampone", "pos": "CB", "g": 0, "a": 0, "apps": 15, "flaw": "Injuries forced legendary veteran to miss games", "brick": 55},
                {"name": "Erica Skroski", "pos": "CB", "g": 0, "a": 0, "apps": 22, "flaw": "Anchored backline that surrendered 52 goals", "brick": 64},
                {"name": "Mandy Freeman", "pos": "CB", "g": 0, "a": 0, "apps": 21, "flaw": "Struggled with opposing counter-attacks", "brick": 63},
                {"name": "Christina Gibbons", "pos": "LB", "g": 0, "a": 1, "apps": 20, "flaw": "Under pressure across 20 appearances", "brick": 61},
                {"name": "Amandine Pierre-Louis", "pos": "RB", "g": 0, "a": 0, "apps": 14, "flaw": "Rookie fullback faced heavy wing traffic", "brick": 65},
                {"name": "Carli Lloyd", "pos": "CM", "g": 4, "a": 1, "apps": 18, "flaw": "USWNT icon frustrated in winless skid", "brick": 48},
                {"name": "Sarah Killion", "pos": "CM", "g": 4, "a": 1, "apps": 24, "flaw": "Played every single minute in 9-point season", "brick": 52},
                {"name": "Raquel Rodriguez", "pos": "RM", "g": 2, "a": 0, "apps": 19, "flaw": "Costa Rican playmaker starved of service", "brick": 54},
                {"name": "Madison Tiernan", "pos": "LM", "g": 1, "a": 0, "apps": 17, "flaw": "Physical winger struggled for finishing touch", "brick": 62},
                {"name": "Shea Groom", "pos": "ST", "g": 2, "a": 2, "apps": 21, "flaw": "Suffered multiple broken ribs and injuries", "brick": 58},
                {"name": "Savannah McCaskill", "pos": "ST", "g": 3, "a": 3, "apps": 20, "flaw": "Rookie of Year finalist on 1-win team", "brick": 50},
                {"name": "Imani Dorsey", "pos": "W", "g": 4, "a": 1, "apps": 13, "flaw": "Rookie of the Year burst too late in season", "brick": 46},
                {"name": "Janine Beckie", "pos": "W", "g": 0, "a": 1, "apps": 15, "flaw": "Transferred midseason to Manchester City", "brick": 56}
            ]
        },
        # 2. 2022 NJ/NY Gotham FC (4-1-17, 13-game losing streak)
        {
            "y": 2022, "t": "NJ/NY Gotham FC", "w": 4, "d": 1, "l": 17, "pts": 13,
            "gf": 16, "ga": 46, "diff": -30,
            "gm": {"name": "Yael Averbuch West", "stat": "📉 13-game losing streak (NWSL record) · Last place finish", "flaw": "Mid-season coaching carousel"},
            "coach": {"name": "Scott Parkinson / Hue Menzies", "stat": "📋 Sacked Parkinson in August · Surrendered 46 goals in 22 matches", "flaw": "Scored only 16 goals in 22 games"},
            "roster": [
                {"name": "Ashlyn Harris", "pos": "GK", "cs": 2, "ga": 36, "apps": 17, "flaw": "Veteran netminder faced 18.2 shots per game", "brick": 62},
                {"name": "Ali Krieger", "pos": "CB", "g": 0, "a": 0, "apps": 19, "flaw": "World Cup veteran battled through 13-game skid", "brick": 54},
                {"name": "Estelle Johnson", "pos": "CB", "g": 0, "a": 0, "apps": 16, "flaw": "Cameroon captain couldn't stop defensive leak", "brick": 59},
                {"name": "Gina Lewandowski", "pos": "CB", "g": 0, "a": 0, "apps": 8, "flaw": "Retired midseason during losing streak", "brick": 66},
                {"name": "Imani Dorsey", "pos": "LB", "g": 0, "a": 0, "apps": 18, "flaw": "Converted to left-back, struggled defensively", "brick": 60},
                {"name": "Caprice Dydasco", "pos": "RB", "g": 0, "a": 1, "apps": 18, "flaw": "Traded away to Houston Dash in August", "brick": 55},
                {"name": "McCall Zerboni", "pos": "CM", "g": 2, "a": 0, "apps": 21, "flaw": "Captain accumulated 6 yellow cards and 1 red", "brick": 61},
                {"name": "Jennifer Cudjoe", "pos": "CM", "g": 0, "a": 0, "apps": 14, "flaw": "Midfield turnover rate above 24%", "brick": 63},
                {"name": "Nahomi Kawasumi", "pos": "RM", "g": 1, "a": 1, "apps": 19, "flaw": "Japanese legend isolated on the touchline", "brick": 58},
                {"name": "Kristie Mewis", "pos": "LM", "g": 2, "a": 3, "apps": 18, "flaw": "Created 36 chances but strikers failed to convert", "brick": 49},
                {"name": "Midge Purce", "pos": "ST", "g": 3, "a": 2, "apps": 16, "flaw": "Shot conversion rate dipped below 9%", "brick": 53},
                {"name": "Ifeoma Onumonu", "pos": "ST", "g": 3, "a": 1, "apps": 20, "flaw": "Nigerian international scoreless in 12 straight", "brick": 57},
                {"name": "Paige Monaghan", "pos": "W", "g": 3, "a": 0, "apps": 22, "flaw": "Fast winger lacked end product on crosses", "brick": 56},
                {"name": "Taylor Smith", "pos": "W", "g": 2, "a": 1, "apps": 14, "flaw": "Struggled for starting consistency", "brick": 60}
            ]
        },
        # 3. 2021 Kansas City NWSL (3-5-16, 14 points, 15 goals scored)
        {
            "y": 2021, "t": "Kansas City NWSL", "w": 3, "d": 5, "l": 16, "pts": 14,
            "gf": 15, "ga": 36, "diff": -21,
            "gm": {"name": "Huw Williams", "stat": "📉 Relocated Utah Royals roster · 13-game winless start to franchise existence", "flaw": "Scored league-worst 15 goals"},
            "coach": {"name": "Huw Williams", "stat": "📋 3–5–16 (.229) · Went scoreless in 12 of 24 matches", "flaw": "Zero multi-goal games across first 15 fixtures"},
            "roster": [
                {"name": "Nicole Barnhart", "pos": "GK", "cs": 2, "ga": 24, "apps": 12, "flaw": "Legendary keeper forced to endure high shot volumes", "brick": 63},
                {"name": "Rachel Corsie", "pos": "CB", "g": 1, "a": 0, "apps": 21, "flaw": "Scotland captain battled through 15-goal attack", "brick": 57},
                {"name": "Elizabeth Ball", "pos": "CB", "g": 0, "a": 0, "apps": 20, "flaw": "Clearance errors led to 6 opposition goals", "brick": 62},
                {"name": "Kiki Pickett", "pos": "LB", "g": 0, "a": 0, "apps": 16, "flaw": "#4 overall draft pick thrown into struggling squad", "brick": 64},
                {"name": "Taylor Leach", "pos": "RB", "g": 0, "a": 0, "apps": 14, "flaw": "Struggled against dynamic wide attackers", "brick": 65},
                {"name": "Desiree Scott", "pos": "CM", "g": 0, "a": 0, "apps": 18, "flaw": "'The Destroyer' won tackles on 14-point squad", "brick": 51},
                {"name": "Victoria Pickett", "pos": "CM", "g": 1, "a": 1, "apps": 20, "flaw": "Rookie midfielder fouled often in transition", "brick": 56},
                {"name": "Lo'eau LaBonta", "pos": "RM", "g": 1, "a": 0, "apps": 19, "flaw": "High-energy midfielder held to 1 goal", "brick": 55},
                {"name": "Addie McCain", "pos": "LM", "g": 0, "a": 0, "apps": 15, "flaw": "Rookie draft pick went scoreless", "brick": 66},
                {"name": "Amy Rodriguez", "pos": "ST", "g": 2, "a": 0, "apps": 8, "flaw": "Captain traded to NC Courage in July", "brick": 52},
                {"name": "Darian Jenkins", "pos": "ST", "g": 3, "a": 1, "apps": 22, "flaw": "Team top scorer with just 3 goals", "brick": 56},
                {"name": "Mariana Larroquette", "pos": "ST", "g": 2, "a": 0, "apps": 19, "flaw": "Argentine forward struggled for box touches", "brick": 58},
                {"name": "Mallory Weber", "pos": "W", "g": 1, "a": 1, "apps": 22, "flaw": "Moved between winger and outside back", "brick": 60},
                {"name": "Kristen Edmonds", "pos": "W", "g": 1, "a": 0, "apps": 18, "flaw": "Veteran utility player on 3-win squad", "brick": 61}
            ]
        },
        # 4. 2018 North Carolina Courage (Benchmark Powerhouse - 17-6-1, 57 pts, Championship)
        {
            "y": 2018, "t": "North Carolina Courage", "w": 17, "d": 6, "l": 1, "pts": 57,
            "gf": 53, "ga": 17, "diff": 36,
            "gm": {"name": "Curt Johnson", "stat": "🏆 17–6–1 (57 pts) · Shield & Championship Double · +36 goal diff", "flaw": "None"},
            "coach": {"name": "Paul Riley", "stat": "📋 17–6–1 · Dominant high-pressing system across 24 games", "flaw": "None"},
            "roster": [
                {"name": "Katelyn Rowland", "pos": "GK", "cs": 8, "ga": 17, "apps": 19, "flaw": "Anchored stingiest defense in NWSL (17 GA)", "brick": 14},
                {"name": "Abby Erceg", "pos": "CB", "g": 2, "a": 1, "apps": 24, "flaw": "NWSL Defender of the Year & captain", "brick": 10},
                {"name": "Abby Dahlkemper", "pos": "CB", "g": 0, "a": 2, "apps": 21, "flaw": "Precision long-range passing center-back", "brick": 12},
                {"name": "Jaelene Daniels", "pos": "LB", "g": 2, "a": 3, "apps": 24, "flaw": "Relentless two-way threat down left wing", "brick": 15},
                {"name": "Merritt Mathias", "pos": "RB", "g": 3, "a": 4, "apps": 22, "flaw": "Dynamic attacking fullback with 4 assists", "brick": 16},
                {"name": "McCall Zerboni", "pos": "CM", "g": 3, "a": 1, "apps": 20, "flaw": "NWSL Best XI midfield general", "brick": 12},
                {"name": "Sam Mewis", "pos": "CM", "g": 3, "a": 3, "apps": 17, "flaw": "'Tower of Power' World Cup midfield ace", "brick": 10},
                {"name": "Debinha", "pos": "RM", "g": 8, "a": 3, "apps": 21, "flaw": "Brazilian magician; 8 goals and Championship MVP", "brick": 9},
                {"name": "Crystal Dunn", "pos": "LM", "g": 8, "a": 7, "apps": 22, "flaw": "8 goals and 7 assists from attacking wing", "brick": 8},
                {"name": "Lynn Williams", "pos": "ST", "g": 14, "a": 5, "apps": 21, "flaw": "14 goals and electric pressing forward", "brick": 9},
                {"name": "Jessica McDonald", "pos": "ST", "g": 7, "a": 8, "apps": 23, "flaw": "7 goals, 8 assists, and Championship Final MVP", "brick": 11},
                {"name": "Kristen Hamilton", "pos": "W", "g": 3, "a": 1, "apps": 21, "flaw": "Super-sub forward providing constant depth", "brick": 20},
                {"name": "Denise O'Sullivan", "pos": "CM", "g": 0, "a": 1, "apps": 22, "flaw": "Irish maestro keeping midfield tempo intact", "brick": 14},
                {"name": "Kaleigh Kurtz", "pos": "CB", "g": 0, "a": 0, "apps": 6, "flaw": "Reliable backup center-back", "brick": 22}
            ]
        }
    ]

    names_list = []
    name_to_id = {}
    def get_name_id(name):
        if name not in name_to_id:
            name_to_id[name] = len(names_list)
            names_list.append(name)
        return name_to_id[name]

    POS_CODES = {"GK": 0, "CB": 1, "LB": 2, "RB": 3, "CM": 4, "LM": 5, "RM": 6, "ST": 7, "W": 8}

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
                p.get("apps", 0),
                p.get("ga", 0),
                p.get("cs", 0),
                p["brick"]
            ])
        encoded_tys.append({
            "y": ty["y"],
            "t": ty["t"],
            "w": ty["w"],
            "d": ty["d"],
            "l": ty["l"],
            "pts": ty["pts"],
            "gf": ty["gf"],
            "ga": ty["ga"],
            "diff": ty["diff"],
            "gm": ty["gm"],
            "coach": ty["coach"],
            "R": encoded_roster
        })

    dataset = {
        "names": names_list,
        "ty": encoded_tys,
        "meta": {
            "sport": "wsoccer",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/wsoccer_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated Women's Soccer dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_wsoccer_dataset()
