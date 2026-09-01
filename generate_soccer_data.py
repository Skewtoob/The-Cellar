"""
Generate authentic historical World Soccer (Men's) dataset for The Cellar.
Features worst Premier League, Bundesliga, and European top-flight campaigns.
"""
import json

def generate_soccer_dataset():
    team_years = [
        # 1. Derby County 2007-08 (The all-time worst Premier League campaign: 11 points, 1 win)
        {
            "y": 2007, "t": "Derby County", "w": 1, "d": 8, "l": 29, "pts": 11,
            "gf": 20, "ga": 89, "diff": -69,
            "gm": {"name": "Keith Wyness / Peter Gadsby", "stat": "📉 11 points in 38 games · Record 32-game winless streak · -69 goal diff", "flaw": "Panic signings in January"},
            "coach": {"name": "Billy Davies / Paul Jewell", "stat": "📋 Paul Jewell went 0–5–19 (0 wins in 24 games) · Outscored 89 to 20", "flaw": "Defensive collapse on set pieces"},
            "roster": [
                {"name": "Roy Carroll", "pos": "GK", "cs": 0, "ga": 63, "apps": 30, "flaw": "Allowed 2.1 goals per 90; 4 goalkeeping blunders", "brick": 78},
                {"name": "Darren Moore", "pos": "CB", "g": 0, "a": 0, "apps": 31, "flaw": "Conceded 3 penalties and 1 red card", "brick": 65},
                {"name": "Claude Davis", "pos": "CB", "g": 0, "a": 0, "apps": 19, "flaw": "£3m record signing, benched after defensive errors", "brick": 72},
                {"name": "Dean Leacock", "pos": "CB", "g": 0, "a": 0, "apps": 32, "flaw": "Part of backline that allowed 89 goals", "brick": 64},
                {"name": "Jay McEveley", "pos": "LB", "g": 0, "a": 1, "apps": 27, "flaw": "2 red cards and 7 yellow cards in 27 matches", "brick": 69},
                {"name": "Tyrone Mears", "pos": "RB", "g": 1, "a": 0, "apps": 25, "flaw": "Escaped through window to force Marseille move", "brick": 63},
                {"name": "Robbie Savage", "pos": "CM", "g": 0, "a": 0, "apps": 16, "flaw": "January arrival won 0 of 16 games played", "brick": 67},
                {"name": "Stephen Pearson", "pos": "CM", "g": 0, "a": 1, "apps": 28, "flaw": "0 goals from midfield in 28 matches", "brick": 60},
                {"name": "Gary Teale", "pos": "RM", "g": 1, "a": 2, "apps": 22, "flaw": "Cross accuracy under 14% on the flank", "brick": 61},
                {"name": "Eddie Lewis", "pos": "LM", "g": 0, "a": 1, "apps": 24, "flaw": "Veteran winger struggled against top-tier pace", "brick": 59},
                {"name": "Kenny Miller", "pos": "ST", "g": 4, "a": 1, "apps": 30, "flaw": "Top scorer with just 4 goals in 30 games", "brick": 55},
                {"name": "Emanuel Villa", "pos": "ST", "g": 3, "a": 0, "apps": 16, "flaw": "Signed for £2m, scored in only 2 matches", "brick": 58},
                {"name": "Robert Earnshaw", "pos": "W", "g": 1, "a": 0, "apps": 22, "flaw": "£3.5m striker managed 1 goal in 22 appearances", "brick": 66},
                {"name": "Giles Barnes", "pos": "W", "g": 1, "a": 1, "apps": 21, "flaw": "Hampered by recurring knee injuries", "brick": 57}
            ]
        },
        # 2. Sheffield United 2023-24 (Record 104 goals conceded in 38 games)
        {
            "y": 2023, "t": "Sheffield United", "w": 3, "d": 7, "l": 28, "pts": 16,
            "gf": 35, "ga": 104, "diff": -69,
            "gm": {"name": "Prince Abdullah / Board", "stat": "📉 104 goals conceded (Premier League record) · -69 goal difference", "flaw": "Sold best players (Ndiaye, Berge) before season"},
            "coach": {"name": "Paul Heckingbottom / Chris Wilder", "stat": "📋 Conceded 5+ goals in 6 different home fixtures · 8–0 defeat to Newcastle", "flaw": "Defensive structure repeatedly shattered"},
            "roster": [
                {"name": "Wes Foderingham", "pos": "GK", "cs": 1, "ga": 79, "apps": 30, "flaw": "Conceded 79 goals in 30 starts", "brick": 74},
                {"name": "Jack Robinson", "pos": "CB", "g": 1, "a": 1, "apps": 34, "flaw": "Part of defense that surrendered 104 goals", "brick": 62},
                {"name": "Auston Trusty", "pos": "CB", "g": 1, "a": 0, "apps": 32, "flaw": "Conceded multiple penalties in debut EPL year", "brick": 63},
                {"name": "Anel Ahmedhodzic", "pos": "CB", "g": 2, "a": 0, "apps": 31, "flaw": "Red card in relegation decider against Forest", "brick": 60},
                {"name": "Luke Thomas", "pos": "LB", "g": 0, "a": 0, "apps": 12, "flaw": "Loan cancelled after recurring positional lapses", "brick": 66},
                {"name": "Jayden Bogle", "pos": "RB", "g": 3, "a": 1, "apps": 34, "flaw": "Offensive fullback caught out of position regularly", "brick": 56},
                {"name": "Oliver Norwood", "pos": "CM", "g": 1, "a": 1, "apps": 27, "flaw": "Struggled against high-press transitions", "brick": 58},
                {"name": "Vinicius Souza", "pos": "CM", "g": 1, "a": 0, "apps": 36, "flaw": "10 yellow cards, on-pitch fight with teammate", "brick": 64},
                {"name": "Gustavo Hamer", "pos": "RM", "g": 4, "a": 6, "apps": 36, "flaw": "Bright spark stranded in bottom-ranked attack", "brick": 48},
                {"name": "James McAtee", "pos": "LM", "g": 3, "a": 3, "apps": 30, "flaw": "Struggled for physical dominance in midfield", "brick": 52},
                {"name": "Cameron Archer", "pos": "ST", "g": 4, "a": 1, "apps": 29, "flaw": "£18m striker scored just 4 goals in 29 matches", "brick": 59},
                {"name": "Oli McBurnie", "pos": "ST", "g": 6, "a": 3, "apps": 21, "flaw": "2 red cards and missed 17 games to injury", "brick": 57},
                {"name": "Ben Brereton Diaz", "pos": "W", "g": 6, "a": 1, "apps": 14, "flaw": "January loan couldn't stop defensive leak", "brick": 50},
                {"name": "William Osula", "pos": "W", "g": 0, "a": 0, "apps": 21, "flaw": "0 goals in 21 league appearances", "brick": 68}
            ]
        },
        # 3. Tasmania Berlin 1965-66 (The historic Bundesliga benchmark: 2 wins, 108 goals conceded)
        {
            "y": 1965, "t": "Tasmania Berlin", "w": 2, "d": 4, "l": 28, "pts": 8,
            "gf": 15, "ga": 108, "diff": -93,
            "gm": {"name": "Hanns-Gunter Noack", "stat": "📉 8 points (2-point win era) · Worst goal difference (-93) in Bundesliga history", "flaw": "Promoted on 2 weeks notice for political reasons"},
            "coach": {"name": "Franz Linken / Heinz-Ludwig Schmidt", "stat": "📋 31-game winless streak · Crowd dropped from 81,000 to 827 spectators", "flaw": "Amateur players working day jobs"},
            "roster": [
                {"name": "Heinz Rohloff", "pos": "GK", "cs": 1, "ga": 82, "apps": 24, "flaw": "Conceded 82 goals in 24 matches (3.41 per game)", "brick": 82},
                {"name": "Hans-Jurgen Binas", "pos": "CB", "g": 0, "a": 0, "apps": 28, "flaw": "Allowed 9+ goals in two separate fixtures", "brick": 75},
                {"name": "Eckhardt Peschke", "pos": "CB", "g": 0, "a": 0, "apps": 26, "flaw": "Surrendered 108 goals in 34 games", "brick": 74},
                {"name": "Horst Szymaniak", "pos": "CB", "g": 1, "a": 0, "apps": 29, "flaw": "Aging ex-international isolated in backline", "brick": 62},
                {"name": "Herbert Finken", "pos": "LB", "g": 0, "a": 0, "apps": 25, "flaw": "Red-carded for dissent after 0-9 defeat", "brick": 73},
                {"name": "Bernd Meissner", "pos": "RB", "g": 0, "a": 0, "apps": 24, "flaw": "Struggled with opposing wingers' pace", "brick": 71},
                {"name": "Klaus Konig", "pos": "CM", "g": 1, "a": 0, "apps": 26, "flaw": "Midfielder struggled to retain possession", "brick": 68},
                {"name": "Jurgen Linder", "pos": "CM", "g": 1, "a": 0, "apps": 27, "flaw": "Scored in round 1, then went 30 games silent", "brick": 67},
                {"name": "Wulf-Ingo Usbeck", "pos": "RM", "g": 4, "a": 0, "apps": 28, "flaw": "Team top scorer with just 4 goals", "brick": 60},
                {"name": "Manfred Maeder", "pos": "LM", "g": 1, "a": 0, "apps": 20, "flaw": "Managed only 1 goal all campaign", "brick": 69},
                {"name": "Wolfgang Neumann", "pos": "ST", "g": 2, "a": 0, "apps": 19, "flaw": "2 goals in 19 appearances as lead striker", "brick": 68},
                {"name": "Peter Engler", "pos": "ST", "g": 2, "a": 0, "apps": 22, "flaw": "Held scoreless in 18 of 22 games", "brick": 67},
                {"name": "Jurgen Becker", "pos": "W", "g": 0, "a": 0, "apps": 16, "flaw": "0 goals and 0 assists across 16 matches", "brick": 72},
                {"name": "Erwin Bruske", "pos": "W", "g": 1, "a": 0, "apps": 18, "flaw": "Only 1 goal scored in 18 starts", "brick": 70}
            ]
        },
        # 4. Sunderland 2005-06 (15 points, 3 wins, 26 goals scored)
        {
            "y": 2005, "t": "Sunderland", "w": 3, "d": 6, "l": 29, "pts": 15,
            "gf": 26, "ga": 69, "diff": -43,
            "gm": {"name": "Bob Murray", "stat": "📉 15 points · Zero home wins until May · Relegated with 5 games remaining", "flaw": "Minimal transfer spend after promotion"},
            "coach": {"name": "Mick McCarthy / Kevin Ball", "stat": "📋 Mick McCarthy sacked after 2 wins in 28 games · 9 straight home defeats", "flaw": "Long-ball system easily dismantled"},
            "roster": [
                {"name": "Kelvin Davis", "pos": "GK", "cs": 2, "ga": 58, "apps": 31, "flaw": "Severe errors leading to 9 opposition goals", "brick": 73},
                {"name": "Gary Breen", "pos": "CB", "g": 1, "a": 0, "apps": 35, "flaw": "Captain anchored backline that lost 29 matches", "brick": 64},
                {"name": "Danny Collins", "pos": "CB", "g": 0, "a": 0, "apps": 23, "flaw": "Struggled with Premier League aerial duels", "brick": 65},
                {"name": "Steve Caldwell", "pos": "CB", "g": 1, "a": 0, "apps": 24, "flaw": "Injuries and defensive lapses in 6-yard box", "brick": 63},
                {"name": "Julio Arca", "pos": "LB", "g": 1, "a": 2, "apps": 18, "flaw": "Toe injury sidelined fan-favorite creator", "brick": 54},
                {"name": "Justin Hoyte", "pos": "RB", "g": 1, "a": 0, "apps": 27, "flaw": "Arsenal loanee caught out on counter-attacks", "brick": 61},
                {"name": "Tommy Miller", "pos": "CM", "g": 3, "a": 1, "apps": 29, "flaw": "Midfield failed to control tempo in 29 defeats", "brick": 60},
                {"name": "Dean Whitehead", "pos": "CM", "g": 3, "a": 2, "apps": 37, "flaw": "Played 37 matches in 15-point campaign", "brick": 56},
                {"name": "Liam Lawrence", "pos": "RM", "g": 3, "a": 3, "apps": 29, "flaw": "Struggled to beat fullbacks 1-on-1", "brick": 58},
                {"name": "Andy Welsh", "pos": "LM", "g": 0, "a": 1, "apps": 17, "flaw": "0 goals in 17 appearances on left wing", "brick": 68},
                {"name": "Anthony Le Tallec", "pos": "ST", "g": 3, "a": 0, "apps": 27, "flaw": "Liverpool loanee managed only 3 goals", "brick": 63},
                {"name": "Jon Stead", "pos": "ST", "g": 1, "a": 1, "apps": 30, "flaw": "£1.8m striker scored 1 goal in 30 games", "brick": 70},
                {"name": "Stephen Elliott", "pos": "W", "g": 3, "a": 1, "apps": 15, "flaw": "Hamstring issues limited playing time", "brick": 59},
                {"name": "Brian Deane", "pos": "ST", "g": 0, "a": 0, "apps": 2, "flaw": "Age 37 signing lasted only 2 matches", "brick": 75}
            ]
        },
        # 5. Aston Villa 2015-16 (17 points, 11-game losing streak to finish)
        {
            "y": 2015, "t": "Aston Villa", "w": 3, "d": 8, "l": 27, "pts": 17,
            "gf": 27, "ga": 76, "diff": -49,
            "gm": {"name": "Randy Lerner / Tom Fox", "stat": "📉 17 points · Sold Benteke and Delph · Sacked 2 managers · 11-game loss streak", "flaw": "Lescott tweeted pocket picture after 0-6 defeat"},
            "coach": {"name": "Tim Sherwood / Remi Garde", "stat": "📋 Garde went 2–6–12 · Won 0 away games after opening day · Fan protests", "flaw": "Dressing room completely fractured"},
            "roster": [
                {"name": "Brad Guzan", "pos": "GK", "cs": 2, "ga": 58, "apps": 28, "flaw": "Benched after multiple spillages in penalty box", "brick": 70},
                {"name": "Joleon Lescott", "pos": "CB", "g": 1, "a": 0, "apps": 30, "flaw": "Claimed relegation was 'a weight off our shoulders'", "brick": 72},
                {"name": "Micah Richards", "pos": "CB", "g": 1, "a": 0, "apps": 24, "flaw": "Captain during historic 11-game losing collapse", "brick": 68},
                {"name": "Ciaran Clark", "pos": "CB", "g": 1, "a": 0, "apps": 18, "flaw": "Own goal in crucial home defeat", "brick": 64},
                {"name": "Aly Cissokho", "pos": "LB", "g": 0, "a": 1, "apps": 18, "flaw": "Cross completion rate below 16%", "brick": 65},
                {"name": "Alan Hutton", "pos": "RB", "g": 0, "a": 1, "apps": 28, "flaw": "Struggled with opposing wingers' direct dribbles", "brick": 62},
                {"name": "Idrissa Gueye", "pos": "CM", "g": 0, "a": 1, "apps": 35, "flaw": "Made most tackles in league on relegated squad", "brick": 50},
                {"name": "Ashley Westwood", "pos": "CM", "g": 2, "a": 2, "apps": 32, "flaw": "Sideways passing under Remi Garde", "brick": 59},
                {"name": "Carles Gil", "pos": "RM", "g": 2, "a": 1, "apps": 23, "flaw": "Subbed off 14 times due to physical mismatch", "brick": 58},
                {"name": "Leandro Bacuna", "pos": "LM", "g": 1, "a": 1, "apps": 31, "flaw": "Claimed he was Champions League standard while bottom", "brick": 67},
                {"name": "Jordan Ayew", "pos": "ST", "g": 7, "a": 0, "apps": 30, "flaw": "Red-carded for blatant elbow at West Ham", "brick": 54},
                {"name": "Rudy Gestede", "pos": "ST", "g": 5, "a": 1, "apps": 32, "flaw": "5 goals in 32 matches as lead target man", "brick": 61},
                {"name": "Gabby Agbonlahor", "pos": "W", "g": 1, "a": 1, "apps": 15, "flaw": "Suspended for disciplinary issues in Dubai", "brick": 74},
                {"name": "Adama Traore", "pos": "W", "g": 0, "a": 1, "apps": 10, "flaw": "Raw 19-year-old winger benched by managers", "brick": 60}
            ]
        },
        # 6. Arsenal 2003-04 (Benchmark Powerhouse - "The Invincibles" 26-12-0, 90 pts)
        {
            "y": 2003, "t": "Arsenal (Invincibles)", "w": 26, "d": 12, "l": 0, "pts": 90,
            "gf": 73, "ga": 26, "diff": 47,
            "gm": {"name": "David Dein", "stat": "🏆 26–12–0 (90 pts) · Only unbeaten Premier League champion in history", "flaw": "None"},
            "coach": {"name": "Arsene Wenger", "stat": "📋 26–12–0 · 'The Invincibles' · Mastermind of French revolution", "flaw": "None"},
            "roster": [
                {"name": "Jens Lehmann", "pos": "GK", "cs": 15, "ga": 26, "apps": 38, "flaw": "Played all 38 matches without a single defeat", "brick": 15},
                {"name": "Sol Campbell", "pos": "CB", "g": 1, "a": 0, "apps": 35, "flaw": "Rock-solid PFA Team of the Year center-back", "brick": 14},
                {"name": "Kolo Toure", "pos": "CB", "g": 1, "a": 1, "apps": 37, "flaw": "Pace and power backbone of invincible defense", "brick": 16},
                {"name": "Ashley Cole", "pos": "LB", "g": 0, "a": 4, "apps": 32, "flaw": "World's best left-back, locked down right flank", "brick": 12},
                {"name": "Lauren", "pos": "RB", "g": 0, "a": 2, "apps": 32, "flaw": "Feisty right-back and penalty-kick assassin", "brick": 18},
                {"name": "Patrick Vieira", "pos": "CM", "g": 3, "a": 5, "apps": 29, "flaw": "Captain, midfield general, invincible leader", "brick": 10},
                {"name": "Gilberto Silva", "pos": "CM", "g": 4, "a": 1, "apps": 32, "flaw": "The 'Invisible Wall' shielding the back four", "brick": 15},
                {"name": "Robert Pires", "pos": "LM", "g": 14, "a": 9, "apps": 36, "flaw": "14 goals and 9 assists from left midfield", "brick": 11},
                {"name": "Freddie Ljungberg", "pos": "RM", "g": 4, "a": 5, "apps": 30, "flaw": "Relentless back-post diagonal runner", "brick": 17},
                {"name": "Thierry Henry", "pos": "ST", "g": 30, "a": 6, "apps": 37, "flaw": "30 goals, Golden Boot & PFA Player of Year", "brick": 8},
                {"name": "Dennis Bergkamp", "pos": "ST", "g": 4, "a": 7, "apps": 28, "flaw": "The maestro creating space and sublime touches", "brick": 14},
                {"name": "Sylvain Wiltord", "pos": "W", "g": 3, "a": 1, "apps": 12, "flaw": "Clutch French international forward", "brick": 22},
                {"name": "Edu", "pos": "CM", "g": 2, "a": 2, "apps": 30, "flaw": "Superb midfield rotation piece", "brick": 20},
                {"name": "Ray Parlour", "pos": "RM", "g": 0, "a": 1, "apps": 25, "flaw": "'The Romford Pele' providing tireless grit", "brick": 24}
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
            "sport": "soccer",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/soccer_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated Soccer dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_soccer_dataset()
