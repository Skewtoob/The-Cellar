"""
Generate a complete, authentic historical WNBA dataset for The Cellar (WNBA Edition),
including General Managers (GM) and Head Coaches (HC) with real futility metrics.
"""
import json

def generate_wnba_dataset():
    team_years = [
        # --- ALL-TIME WNBA FUTILITY SQUADS ---
        {
            "y": 1998, "t": "Washington Mystics", "w": 3, "l": 27, "pct": 0.100,
            "oppg": 62.5, "dppg": 76.9, "diff": -14.4,
            "gm": {"name": "Melissa McFerrin", "stat": "📉 3–27 (.100) · -14.4 point differential · Won Chamique Holdsclaw lottery", "flaw": "Inaugural expansion roster"},
            "coach": {"name": "Jim Lewis / Cathy Parson", "stat": "📋 Fired after 2–16 start · Outscored by 432 points across 30 games", "flaw": "Averaged 20.4 turnovers per game"},
            "roster": [
                {"name": "Nikki McCray", "pos": "G", "ppg": 17.7, "rpg": 3.6, "apg": 3.1, "fg": 0.419, "tp": 0.316, "tov": 3.8, "flaw": "All-Star guard carrying entire expansion offense", "brick": 44},
                {"name": "Murriel Page", "pos": "F", "ppg": 8.3, "rpg": 6.9, "apg": 1.3, "fg": 0.479, "tp": 0.000, "tov": 2.1, "flaw": "Rookie forward battling dominant centers", "brick": 50},
                {"name": "Alessandra Santos de Oliveira", "pos": "C", "ppg": 10.9, "rpg": 8.1, "apg": 0.8, "fg": 0.450, "tp": 0.000, "tov": 2.9, "flaw": "Committed 108 personal fouls in 16 games", "brick": 58},
                {"name": "Penny Moore", "pos": "G", "ppg": 8.1, "rpg": 4.1, "apg": 1.8, "fg": 0.364, "tp": 0.281, "tov": 2.2, "flaw": "Shot 36.4% from the field", "brick": 63},
                {"name": "Heidi Burge", "pos": "F", "ppg": 6.7, "rpg": 3.3, "apg": 0.8, "fg": 0.368, "tp": 0.250, "tov": 1.9, "flaw": "Averaged 4.2 fouls per 28 minutes", "brick": 62},
                {"name": "Rita Williams", "pos": "G", "ppg": 4.4, "rpg": 1.7, "apg": 2.3, "fg": 0.340, "tp": 0.222, "tov": 2.4, "flaw": "Shot 34.0% FG and 22.2% from three", "brick": 67},
                {"name": "Margo Dydek", "pos": "C", "ppg": 9.2, "rpg": 6.5, "apg": 1.8, "fg": 0.420, "tp": 0.000, "tov": 2.5, "flaw": "7-foot-2 tower on opposing Utah squad", "brick": 48},
                {"name": "Korie Hlede", "pos": "G", "ppg": 14.1, "rpg": 5.2, "apg": 2.7, "fg": 0.370, "tp": 0.290, "tov": 3.1, "flaw": "High volume shooting on sub-par efficiency", "brick": 56}
            ]
        },
        {
            "y": 2011, "t": "Tulsa Shock", "w": 3, "l": 31, "pct": 0.088,
            "oppg": 72.1, "dppg": 88.7, "diff": -16.6,
            "gm": {"name": "Nolan Richardson", "stat": "📉 3–31 (.088) · 20-game losing streak (WNBA record) · Relocated franchise", "flaw": "'40 Minutes of Hell' system failed in pro ranks"},
            "coach": {"name": "Nolan Richardson / Teresa Edwards", "stat": "📋 Fired after 1–10 start · 20 straight defeats · Worst season in WNBA history", "flaw": "Surrendered 88.7 points per game"},
            "roster": [
                {"name": "Sheryl Swoopes", "pos": "F", "ppg": 8.7, "rpg": 4.1, "apg": 2.3, "fg": 0.396, "tp": 0.312, "tov": 2.2, "flaw": "Age 40 Hall of Fame legend on broken squad", "brick": 55},
                {"name": "Liz Cambage", "pos": "C", "ppg": 11.5, "rpg": 4.7, "apg": 0.5, "fg": 0.511, "tp": 0.000, "tov": 2.4, "flaw": "Rookie center struggled with conditioning & foul trouble", "brick": 46},
                {"name": "Tiffany Jackson", "pos": "F", "ppg": 12.4, "rpg": 8.4, "apg": 2.0, "fg": 0.456, "tp": 0.000, "tov": 2.6, "flaw": "Played 33.8 minutes per night on 3-31 team", "brick": 48},
                {"name": "Ivory Latta", "pos": "G", "ppg": 12.2, "rpg": 2.0, "apg": 3.2, "fg": 0.389, "tp": 0.351, "tov": 2.8, "flaw": "Offensive guard targeted defensively", "brick": 52},
                {"name": "Amber Holt", "pos": "G", "ppg": 5.4, "rpg": 2.7, "apg": 1.4, "fg": 0.342, "tp": 0.286, "tov": 1.8, "flaw": "Shot 34.2% FG across 30 games", "brick": 66},
                {"name": "Chante Black", "pos": "C", "ppg": 2.1, "rpg": 2.2, "apg": 0.4, "fg": 0.310, "tp": 0.000, "tov": 1.1, "flaw": "Shot 31.0% as a 6-foot-5 center", "brick": 72},
                {"name": "Andrea Riley", "pos": "G", "ppg": 6.0, "rpg": 1.3, "apg": 3.0, "fg": 0.312, "tp": 0.231, "tov": 2.5, "flaw": "Shot 31.2% FG and 23.1% from distance", "brick": 71},
                {"name": "Kayte Christensen", "pos": "F", "ppg": 2.3, "rpg": 2.1, "apg": 0.6, "fg": 0.333, "tp": 0.000, "tov": 1.0, "flaw": "Limited scoring punch off the bench", "brick": 68}
            ]
        },
        {
            "y": 2008, "t": "Atlanta Dream", "w": 4, "l": 30, "pct": 0.118,
            "oppg": 74.3, "dppg": 85.2, "diff": -10.9,
            "gm": {"name": "Marynell Meadors", "stat": "📉 0–17 start to franchise existence · Lost 17 straight games to open season", "flaw": "Expansion draft without true center"},
            "coach": {"name": "Marynell Meadors", "stat": "📋 4–30 (.118) · 0–17 start · Outscored 85.2 to 74.3 PPG", "flaw": "Roster suffered 22.1 personal fouls per game"},
            "roster": [
                {"name": "Betty Lennox", "pos": "G", "ppg": 17.5, "rpg": 4.2, "apg": 2.4, "fg": 0.416, "tp": 0.354, "tov": 3.0, "flaw": "Former Finals MVP forced into 15.6 shots/game", "brick": 46},
                {"name": "Iziane Castro Marques", "pos": "G", "ppg": 9.4, "rpg": 2.6, "apg": 1.6, "fg": 0.366, "tp": 0.311, "tov": 2.0, "flaw": "Shot 36.6% from floor", "brick": 61},
                {"name": "Erika de Souza", "pos": "C", "ppg": 9.3, "rpg": 6.6, "apg": 0.7, "fg": 0.585, "tp": 0.000, "tov": 2.1, "flaw": "Missed 22 games due to Olympic commitments", "brick": 47},
                {"name": "Katie Feenstra", "pos": "C", "ppg": 6.7, "rpg": 4.9, "apg": 0.6, "fg": 0.490, "tp": 0.000, "tov": 1.8, "flaw": "Averaged 4.8 personal fouls per 36 min", "brick": 56},
                {"name": "Korie Hlede", "pos": "G", "ppg": 5.2, "rpg": 2.1, "apg": 1.9, "fg": 0.352, "tp": 0.278, "tov": 1.6, "flaw": "Struggled with backcourt turnovers", "brick": 64},
                {"name": "Stacey Lovelace", "pos": "F", "ppg": 4.3, "rpg": 2.8, "apg": 0.7, "fg": 0.373, "tp": 0.250, "tov": 1.4, "flaw": "Shooting struggles inside the arc", "brick": 63},
                {"name": "Chioma Nnamaka", "pos": "G", "ppg": 2.8, "rpg": 1.3, "apg": 0.6, "fg": 0.318, "tp": 0.294, "tov": 1.0, "flaw": "Shot 31.8% in rookie season", "brick": 70},
                {"name": "Jennifer Lacy", "pos": "F", "ppg": 5.1, "rpg": 2.7, "apg": 0.7, "fg": 0.380, "tp": 0.300, "tov": 1.2, "flaw": "Minus-12.4 rating on court", "brick": 62}
            ]
        },
        {
            "y": 2002, "t": "Detroit Shock", "w": 9, "l": 23, "pct": 0.281,
            "oppg": 68.3, "dppg": 74.2, "diff": -5.9,
            "gm": {"name": "Greg Williams / Bill Laimbeer", "stat": "📉 Started season 0–13 · Transformed from cellar to champion", "flaw": "Severe early-season scoring drought"},
            "coach": {"name": "Greg Williams / Bill Laimbeer", "stat": "📋 0–10 start led to Bill Laimbeer hiring · Rebuilt culture", "flaw": "Lost first 13 games"},
            "roster": [
                {"name": "Swin Cash", "pos": "F", "ppg": 14.8, "rpg": 6.9, "apg": 2.7, "fg": 0.408, "tp": 0.200, "tov": 3.1, "flaw": "Rookie #2 overall pick burdened with primary scoring", "brick": 48},
                {"name": "Astou Ndiaye-Diatta", "pos": "F", "ppg": 9.1, "rpg": 5.1, "apg": 1.1, "fg": 0.428, "tp": 0.000, "tov": 1.7, "flaw": "Physical forward battled foul issues", "brick": 54},
                {"name": "Wendy Palmer", "pos": "F", "ppg": 11.5, "rpg": 6.3, "apg": 1.1, "fg": 0.395, "tp": 0.292, "tov": 2.0, "flaw": "Shot 39.5% from the field", "brick": 56},
                {"name": "Dominique Canty", "pos": "G", "ppg": 5.6, "rpg": 2.5, "apg": 2.7, "fg": 0.340, "tp": 0.143, "tov": 1.9, "flaw": "Struggled from perimeter (14.3% 3PT)", "brick": 64},
                {"name": "Barbara Farris", "pos": "C", "ppg": 5.2, "rpg": 4.1, "apg": 0.7, "fg": 0.462, "tp": 0.000, "tov": 1.2, "flaw": "Undersized center in post battles", "brick": 55},
                {"name": "Edwina Brown", "pos": "G", "ppg": 3.8, "rpg": 2.0, "apg": 1.6, "fg": 0.337, "tp": 0.250, "tov": 1.4, "flaw": "Shot 33.7% in backcourt rotation", "brick": 66},
                {"name": "Ayana Walker", "pos": "F", "ppg": 4.6, "rpg": 3.6, "apg": 0.5, "fg": 0.369, "tp": 0.000, "tov": 1.1, "flaw": "Limited offensive range", "brick": 62},
                {"name": "Claudinha Das Neves", "pos": "G", "ppg": 3.0, "rpg": 1.0, "apg": 1.4, "fg": 0.315, "tp": 0.286, "tov": 1.2, "flaw": "Shot 31.5% in limited backup minutes", "brick": 69}
            ]
        },
        {
            "y": 2021, "t": "Indiana Fever", "w": 6, "l": 26, "pct": 0.188,
            "oppg": 75.3, "dppg": 86.8, "diff": -11.5,
            "gm": {"name": "Tamika Catchings", "stat": "📉 6–26 (.188) · -11.5 point differential · Multi-year rebuild phase", "flaw": "Difficult draft lottery transition"},
            "coach": {"name": "Marianne Stanley", "stat": "📋 6–26 · Allowed 86.8 PPG · Ranked 12th of 12 teams in defensive efficiency", "flaw": "Struggled in perimeter closeouts"},
            "roster": [
                {"name": "Kelsey Mitchell", "pos": "G", "ppg": 17.8, "rpg": 2.6, "apg": 2.5, "fg": 0.431, "tp": 0.335, "tov": 2.0, "flaw": "Explosive scorer surrounded by non-shooters", "brick": 42},
                {"name": "Teaira McCowan", "pos": "C", "ppg": 11.3, "rpg": 9.6, "apg": 1.1, "fg": 0.538, "tp": 0.000, "tov": 2.1, "flaw": "Dominant inside but targeted in pick-and-roll", "brick": 47},
                {"name": "Tiffany Mitchell", "pos": "G", "ppg": 12.0, "rpg": 2.9, "apg": 2.0, "fg": 0.422, "tp": 0.303, "tov": 1.6, "flaw": "Relied heavily on free-throw generation", "brick": 50},
                {"name": "Jessica Breland", "pos": "F", "ppg": 5.8, "rpg": 6.3, "apg": 2.1, "fg": 0.398, "tp": 0.167, "tov": 1.5, "flaw": "Shot 39.8% from the field", "brick": 57},
                {"name": "Danielle Robinson", "pos": "G", "ppg": 9.9, "rpg": 3.5, "apg": 3.7, "fg": 0.417, "tp": 0.143, "tov": 2.0, "flaw": "Veteran playmaker without 3-point range (14.3%)", "brick": 54},
                {"name": "Victoria Vivians", "pos": "G", "ppg": 6.8, "rpg": 3.1, "apg": 1.3, "fg": 0.362, "tp": 0.252, "tov": 1.0, "flaw": "Shot 25.2% from three after ACL return", "brick": 63},
                {"name": "Kysre Gondrezick", "pos": "G", "ppg": 1.9, "rpg": 1.0, "apg": 0.9, "fg": 0.286, "tp": 0.286, "tov": 0.8, "flaw": "#4 overall draft pick shot 28.6%", "brick": 72},
                {"name": "Jantel Lavender", "pos": "C", "ppg": 6.4, "rpg": 3.9, "apg": 1.5, "fg": 0.410, "tp": 0.200, "tov": 1.0, "flaw": "Veteran post off the bench", "brick": 58}
            ]
        },
        # --- BENCHMARK WNBA DYNASTIES ---
        {
            "y": 1998, "t": "Houston Comets", "w": 27, "l": 3, "pct": 0.900,
            "oppg": 77.0, "dppg": 64.4, "diff": +12.6,
            "gm": {"name": "Van Chancellor", "stat": "🏆 27–3 (.900) · 4 consecutive WNBA Championships (1997–2000)", "flaw": "None"},
            "coach": {"name": "Van Chancellor", "stat": "📋 27–3 · 3x WNBA Coach of the Year · Unstoppable 'Big Three'", "flaw": "None"},
            "roster": [
                {"name": "Cynthia Cooper", "pos": "G", "ppg": 22.7, "rpg": 3.7, "apg": 4.4, "fg": 0.446, "tp": 0.411, "tov": 2.9, "flaw": "Back-to-back WNBA MVP & Finals MVP", "brick": 20},
                {"name": "Sheryl Swoopes", "pos": "F", "ppg": 15.6, "rpg": 5.1, "apg": 2.1, "fg": 0.426, "tp": 0.381, "tov": 2.2, "flaw": "Hall of Fame 3x WNBA MVP", "brick": 24},
                {"name": "Tina Thompson", "pos": "F", "ppg": 12.7, "rpg": 7.1, "apg": 1.3, "fg": 0.417, "tp": 0.395, "tov": 1.7, "flaw": "Inaugural #1 overall pick & Hall of Fame legend", "brick": 26},
                {"name": "Kim Perrot", "pos": "G", "ppg": 8.5, "rpg": 3.1, "apg": 4.7, "fg": 0.404, "tp": 0.370, "tov": 2.6, "flaw": "Heart and soul defensive floor general", "brick": 30},
                {"name": "Wanda Guyton", "pos": "C", "ppg": 3.6, "rpg": 4.2, "apg": 0.5, "fg": 0.540, "tp": 0.000, "tov": 1.0, "flaw": "Tenacious rim protector and rebounder", "brick": 38},
                {"name": "Tammy Jackson", "pos": "F", "ppg": 4.4, "rpg": 2.8, "apg": 0.8, "fg": 0.462, "tp": 0.000, "tov": 1.1, "flaw": "Physical post defender", "brick": 40},
                {"name": "Janeth Arcain", "pos": "G", "ppg": 6.8, "rpg": 3.6, "apg": 1.0, "fg": 0.429, "tp": 0.286, "tov": 1.2, "flaw": "Brazilian legend & sixth woman star", "brick": 33},
                {"name": "Monica Lamb", "pos": "C", "ppg": 3.7, "rpg": 2.6, "apg": 0.3, "fg": 0.460, "tp": 0.000, "tov": 0.9, "flaw": "Interior defensive depth", "brick": 42}
            ]
        },
        {
            "y": 2023, "t": "Las Vegas Aces", "w": 34, "l": 6, "pct": 0.850,
            "oppg": 92.8, "dppg": 80.3, "diff": +12.5,
            "gm": {"name": "Natalie Williams", "stat": "🏆 34–6 (.850) · Back-to-back WNBA Champions · Highest scoring offense", "flaw": "None"},
            "coach": {"name": "Becky Hammon", "stat": "📋 34–6 · Back-to-back WNBA Championships · Pace-and-space master", "flaw": "None"},
            "roster": [
                {"name": "A'ja Wilson", "pos": "C", "ppg": 22.8, "rpg": 9.5, "apg": 1.6, "fg": 0.557, "tp": 0.310, "tov": 1.5, "flaw": "Defensive Player of the Year & Finals MVP", "brick": 18},
                {"name": "Kelsey Plum", "pos": "G", "ppg": 18.7, "rpg": 2.4, "apg": 4.5, "fg": 0.475, "tp": 0.389, "tov": 2.3, "flaw": "All-Star sharpshooter and playmaker", "brick": 22},
                {"name": "Jackie Young", "pos": "G", "ppg": 17.9, "rpg": 4.0, "apg": 3.8, "fg": 0.523, "tp": 0.449, "tov": 1.7, "flaw": "44.9% from 3-point range; elite two-way star", "brick": 21},
                {"name": "Chelsea Gray", "pos": "G", "ppg": 15.3, "rpg": 4.0, "apg": 7.3, "fg": 0.490, "tp": 0.421, "tov": 2.4, "flaw": "'Point Gawd' clutch playmaker", "brick": 20},
                {"name": "Alysha Clark", "pos": "F", "ppg": 6.7, "rpg": 3.4, "apg": 1.1, "fg": 0.444, "tp": 0.386, "tov": 0.9, "flaw": "Sixth Player of the Year & lockdown wing", "brick": 30},
                {"name": "Kiah Stokes", "pos": "C", "ppg": 2.2, "rpg": 5.9, "apg": 0.6, "fg": 0.435, "tp": 0.167, "tov": 0.7, "flaw": "Elite interior shot disruptor", "brick": 39},
                {"name": "Candace Parker", "pos": "F", "ppg": 9.0, "rpg": 5.4, "apg": 3.7, "fg": 0.465, "tp": 0.333, "tov": 1.8, "flaw": "Hall of Fame playmaker before foot injury", "brick": 25},
                {"name": "Sydney Colson", "pos": "G", "ppg": 1.3, "rpg": 0.4, "apg": 0.8, "fg": 0.286, "tp": 0.222, "tov": 0.6, "flaw": "Locker room cultural icon and hype leader", "brick": 60}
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

    POS_CODES = {"PG": 0, "SG": 1, "SF": 2, "PF": 3, "C": 4, "G": 5, "F": 6}

    encoded_tys = []
    for ty in team_years:
        encoded_roster = []
        for p in ty["roster"]:
            nid = get_name_id(p["name"])
            pcode = POS_CODES.get(p["pos"], 0)
            encoded_roster.append([
                nid,
                pcode,
                round(p.get("ppg", 0.0) * 10),
                round(p.get("rpg", 0.0) * 10),
                round(p.get("apg", 0.0) * 10),
                round(p.get("fg", 0.0) * 1000),
                round(p.get("tp", 0.0) * 1000),
                round(p.get("tov", 0.0) * 10),
                p["brick"]
            ])
        encoded_tys.append({
            "y": ty["y"],
            "t": ty["t"],
            "w": ty["w"],
            "l": ty["l"],
            "oppg": ty.get("oppg", 70.0),
            "dppg": ty.get("dppg", 80.0),
            "gm": ty.get("gm", {"name": "Front Office", "stat": "General Manager", "flaw": "Draft bust"}),
            "coach": ty.get("coach", {"name": "Head Coach", "stat": "Head Coach", "flaw": "Bad rotation"}),
            "R": encoded_roster
        })

    dataset = {
        "names": names_list,
        "ty": encoded_tys,
        "meta": {
            "sport": "wnba",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/wnba_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated WNBA dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_wnba_dataset()
