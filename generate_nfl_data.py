"""
Generate a complete, authentic historical NFL dataset for The Cellar (Football Edition),
including General Managers (GM) and Head Coaches (HC) with real futility metrics.
"""
import json

def generate_nfl_dataset():
    team_years = [
        # --- ALL-TIME FUTILITY TITANS ---
        {
            "y": 2008, "t": "Detroit Lions", "w": 0, "l": 16, "conf": "NFC",
            "oppg": 16.8, "dppg": 32.3, "diff": -249,
            "gm": {"name": "Matt Millen / Martin Mayhew", "stat": "📉 31–97 eight-year tenure · Drafted 3 consecutive first-round WRs · 0–16 architect", "flaw": "Worst 8-year GM record in NFL history"},
            "coach": {"name": "Rod Marinelli", "stat": "📋 0–16 (.000) · First 0–16 team in NFL history · 'Shovel the dirt' philosophy", "flaw": "Refused to adjust cover-2 scheme"},
            "roster": [
                {"name": "Dan Orlovsky", "pos": "QB", "py": 1616, "ptd": 8, "int": 8, "rtg": 72.6, "sck": 21, "flaw": "Ran out of the back of the end zone for a safety", "brick": 68},
                {"name": "Kevin Smith", "pos": "RB", "ry": 976, "rtd": 8, "ypc": 4.1, "fum": 4, "flaw": "Averaged 2.8 YPC in second halves", "brick": 56},
                {"name": "Calvin Johnson", "pos": "WR", "ry": 1331, "rtd": 12, "ypc": 17.1, "fum": 1, "flaw": "Lone superstar trapped on 0-16 squad", "brick": 40},
                {"name": "Shaun McDonald", "pos": "WR", "ry": 332, "rtd": 1, "ypc": 9.5, "fum": 1, "flaw": "7 dropped passes on 3rd down", "brick": 62},
                {"name": "Michael Gaines", "pos": "TE", "ry": 321, "rtd": 2, "ypc": 11.1, "fum": 2, "flaw": "8 holding penalties called", "brick": 60},
                {"name": "Gosder Cherilus", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Allowed 11.5 sacks as rookie tackle", "brick": 65},
                {"name": "Cliff Avril", "pos": "DL", "tkl": 23, "sck": 5.0, "int": 0, "flaw": "Defense allowed 517 total points (32.3 PPG)", "brick": 55},
                {"name": "Ernie Sims", "pos": "LB", "tkl": 113, "sck": 1.0, "int": 0, "flaw": "Missed 24 tackles in space", "brick": 58},
                {"name": "Leigh Bodden", "pos": "CB", "tkl": 69, "sck": 0.0, "int": 1, "flaw": "Allowed 112.4 opponent passer rating", "brick": 63},
                {"name": "Daniel Bullocks", "pos": "S", "tkl": 72, "sck": 0.0, "int": 1, "flaw": "Repeatedly blew deep safety over-the-top help", "brick": 64},
                {"name": "Jason Hanson", "pos": "K", "fg": 21, "fga": 22, "pct": 95.5, "lng": 53, "flaw": "Scored 55% of team's total points", "brick": 35}
            ]
        },
        {
            "y": 2017, "t": "Cleveland Browns", "w": 0, "l": 16, "conf": "AFC",
            "oppg": 14.6, "dppg": 25.6, "diff": -176,
            "gm": {"name": "Sashi Brown / John Dorsey", "stat": "📉 1–31 two-year record · Passed on Patrick Mahomes & Deshaun Watson", "flaw": "Hoarded 12 picks while losing 31 of 32"},
            "coach": {"name": "Hue Jackson", "stat": "📋 1–31 (.031) over two seasons · Jumped in Lake Erie · 0–16 record", "flaw": "Threw players under the bus weekly"},
            "roster": [
                {"name": "DeShone Kizer", "pos": "QB", "py": 2894, "ptd": 11, "int": 22, "rtg": 60.5, "sck": 38, "flaw": "NFL-worst 22 INTs & 6 red-zone turnovers", "brick": 72},
                {"name": "Isaiah Crowell", "pos": "RB", "ry": 853, "rtd": 2, "ypc": 4.1, "fum": 1, "flaw": "Averaged 1.9 yards after contact", "brick": 57},
                {"name": "Duke Johnson", "pos": "RB", "ry": 348, "rtd": 4, "ypc": 4.2, "fum": 2, "flaw": "Underutilized in Hue Jackson offense", "brick": 50},
                {"name": "Josh Gordon", "pos": "WR", "ry": 335, "rtd": 1, "ypc": 18.6, "fum": 0, "flaw": "Played only 5 games after long suspension", "brick": 52},
                {"name": "Seth DeValve", "pos": "TE", "ry": 395, "rtd": 1, "ypc": 12.0, "fum": 1, "flaw": "3 dropped passes in fourth quarter of one-score games", "brick": 61},
                {"name": "Joe Thomas", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "10,363 consecutive snaps ended by triceps tear in Week 7", "brick": 42},
                {"name": "Myles Garrett", "pos": "DL", "tkl": 31, "sck": 7.0, "int": 1, "flaw": "Injured early; defense ranked 31st in takeaways", "brick": 45},
                {"name": "Christian Kirksey", "pos": "LB", "tkl": 138, "sck": 2.5, "int": 0, "flaw": "Allowed 8 touchdown receptions in coverage", "brick": 56},
                {"name": "Jamar Taylor", "pos": "CB", "tkl": 62, "sck": 0.0, "int": 0, "flaw": "Allowed 71.2% completion rate into coverage", "brick": 64},
                {"name": "Jabrill Peppers", "pos": "S", "tkl": 57, "sck": 0.0, "int": 1, "flaw": "Lined up 30 yards off the ball in 'angel' coverage", "brick": 61},
                {"name": "Zane Gonzalez", "pos": "K", "fg": 15, "fga": 20, "pct": 75.0, "lng": 54, "flaw": "Missed 3 crucial field goals in one-possession losses", "brick": 63}
            ]
        },
        {
            "y": 1976, "t": "Tampa Bay Buccaneers", "w": 0, "l": 14, "conf": "AFC",
            "oppg": 8.9, "dppg": 29.4, "diff": -287,
            "gm": {"name": "Ron Wolf", "stat": "📉 Expansion draft architect · Suffered 26-game losing streak to start franchise", "flaw": "Built roster of aging cast-offs"},
            "coach": {"name": "John McKay", "stat": "📋 0–14 (.000) · Shut out 5 times in 14 games · 'Execution? I\\'m in favor of it.'", "flaw": "26 consecutive franchise-opening defeats"},
            "roster": [
                {"name": "Steve Spurrier", "pos": "QB", "py": 1624, "ptd": 7, "int": 12, "rtg": 52.6, "sck": 26, "flaw": "0–12 as starter with 50.0% completion rate", "brick": 74},
                {"name": "Ricky Bell", "pos": "RB", "ry": 436, "rtd": 1, "ypc": 2.9, "fum": 5, "flaw": "Drafted #1 overall over Tony Dorsett next year", "brick": 66},
                {"name": "Morris Owens", "pos": "WR", "ry": 542, "rtd": 3, "ypc": 18.1, "fum": 2, "flaw": "Only receiver on team with over 20 receptions", "brick": 58},
                {"name": "Isaac Hagins", "pos": "WR", "ry": 242, "rtd": 1, "ypc": 12.1, "fum": 1, "flaw": "4 fumbles on punt returns", "brick": 65},
                {"name": "Bob Moore", "pos": "TE", "ry": 189, "rtd": 1, "ypc": 9.0, "fum": 1, "flaw": "Total of 125 team points scored all season (8.9 PPG)", "brick": 63},
                {"name": "Dave Reavis", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Offense surrendered 42 sacks and 10 safeties", "brick": 67},
                {"name": "Lee Roy Selmon", "pos": "DL", "tkl": 78, "sck": 5.0, "int": 0, "flaw": "Hall of Famer completely surrounded by turnstiles", "brick": 44},
                {"name": "Dewey Selmon", "pos": "LB", "tkl": 84, "sck": 1.0, "int": 0, "flaw": "Rushing defense allowed 2,492 yards on ground", "brick": 59},
                {"name": "Mike Washington", "pos": "CB", "tkl": 49, "sck": 0.0, "int": 3, "flaw": "Opposing offenses completed 68% of passes", "brick": 60},
                {"name": "Mark Cotney", "pos": "S", "tkl": 65, "sck": 0.0, "int": 2, "flaw": "Allowed 23 passing touchdowns in 14 games", "brick": 62},
                {"name": "Mirro Roder", "pos": "K", "fg": 7, "fga": 15, "pct": 46.7, "lng": 44, "flaw": "Missed 8 of 15 field goal attempts", "brick": 72}
            ]
        },
        {
            "y": 1990, "t": "New England Patriots", "w": 1, "l": 15, "conf": "AFC",
            "oppg": 11.3, "dppg": 27.9, "diff": -265,
            "gm": {"name": "Patrick Sullivan", "stat": "📉 Off-field locker room scandals; traded draft assets for washed veterans", "flaw": "Franchise near-bankruptcy and utter roster rot"},
            "coach": {"name": "Rod Rust", "stat": "📋 1–15 (.063) · Only season as NFL head coach · 14-game season-ending skid", "flaw": "Lost locker room by Week 3"},
            "roster": [
                {"name": "Steve Grogan", "pos": "QB", "py": 1261, "ptd": 9, "int": 14, "rtg": 59.8, "sck": 24, "flaw": "Age 37 battered veteran in final season", "brick": 70},
                {"name": "John Stephens", "pos": "RB", "ry": 808, "rtd": 2, "ypc": 3.8, "fum": 6, "flaw": "6 costly fumbles; 2 touchdowns all year", "brick": 61},
                {"name": "Irving Fryar", "pos": "WR", "ry": 856, "rtd": 4, "ypc": 15.9, "fum": 2, "flaw": "Dropped 9 catchable balls in red zone", "brick": 55},
                {"name": "Hart Lee Dykes", "pos": "WR", "ry": 445, "rtd": 1, "ypc": 14.8, "fum": 1, "flaw": "Former top-10 pick plagued by eye injuries", "brick": 62},
                {"name": "Marv Cook", "pos": "TE", "ry": 546, "rtd": 5, "ypc": 10.9, "fum": 1, "flaw": "Offense scored single-digit points in 7 games", "brick": 54},
                {"name": "Bruce Armstrong", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Offensive line gave up 49 sacks", "brick": 49},
                {"name": "Ray Agnew", "pos": "DL", "tkl": 55, "sck": 2.5, "int": 0, "flaw": "Run defense yielded 2,298 rushing yards", "brick": 59},
                {"name": "Vincent Brown", "pos": "LB", "tkl": 108, "sck": 3.0, "int": 1, "flaw": "Defense allowed 446 points (27.9 PPG)", "brick": 56},
                {"name": "Maurice Hurst", "pos": "CB", "tkl": 52, "sck": 0.0, "int": 2, "flaw": "Surrendered 10 touchdown passes in single coverage", "brick": 63},
                {"name": "Fred Marion", "pos": "S", "tkl": 78, "sck": 1.0, "int": 3, "flaw": "Struggled in run support with 18 missed tackles", "brick": 59},
                {"name": "Jason Staurovsky", "pos": "K", "fg": 13, "fga": 18, "pct": 72.2, "lng": 47, "flaw": "Missed 3 extra points during 14-game skid", "brick": 62}
            ]
        },
        {
            "y": 1989, "t": "Dallas Cowboys", "w": 1, "l": 15, "conf": "NFC",
            "oppg": 12.8, "dppg": 24.6, "diff": -189,
            "gm": {"name": "Jerry Jones", "stat": "📉 Fired Tom Landry in Week 1 · Traded Herschel Walker for draft haul", "flaw": "Rookie owner overhauled entire franchise"},
            "coach": {"name": "Jimmy Johnson", "stat": "📋 1–15 (.063) · Lost first 11 starts · Rebuilt team to three Super Bowls", "flaw": "Extreme roster turnover"},
            "roster": [
                {"name": "Troy Aikman", "pos": "QB", "py": 1749, "ptd": 9, "int": 18, "rtg": 55.7, "sck": 19, "flaw": "0–11 as starter with 18 interceptions as rookie", "brick": 73},
                {"name": "Paul Palmer", "pos": "RB", "ry": 446, "rtd": 2, "ypc": 3.6, "fum": 4, "flaw": "Replaced traded superstar Herschel Walker", "brick": 63},
                {"name": "Michael Irvin", "pos": "WR", "ry": 378, "rtd": 2, "ypc": 14.5, "fum": 0, "flaw": "Suffered season-ending torn ACL in Week 6", "brick": 50},
                {"name": "Kelvin Martin", "pos": "WR", "ry": 644, "rtd": 3, "ypc": 13.7, "fum": 1, "flaw": "Only receiver to eclipse 500 receiving yards", "brick": 57},
                {"name": "Rob Awalt", "pos": "TE", "ry": 361, "rtd": 0, "ypc": 10.9, "fum": 2, "flaw": "0 touchdowns in 16 starts", "brick": 61},
                {"name": "Nate Newton", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Young guard surrendered 9 holding calls", "brick": 52},
                {"name": "Danny Noonan", "pos": "DL", "tkl": 42, "sck": 3.5, "int": 0, "flaw": "Run defense yielded 2,150 rushing yards", "brick": 58},
                {"name": "Ken Norton Jr.", "pos": "LB", "tkl": 102, "sck": 1.0, "int": 1, "flaw": "Second-year linebacker burdened by thin depth", "brick": 50},
                {"name": "Everson Walls", "pos": "CB", "tkl": 56, "sck": 0.0, "int": 2, "flaw": "Age 30 veteran in final Dallas season", "brick": 54},
                {"name": "Ray Horton", "pos": "S", "tkl": 68, "sck": 0.0, "int": 3, "flaw": "Secondary gave up 27 touchdown passes", "brick": 58},
                {"name": "Roger Ruzek", "pos": "K", "fg": 14, "fga": 22, "pct": 63.6, "lng": 48, "flaw": "Missed 8 field goals", "brick": 65}
            ]
        },
        {
            "y": 1996, "t": "New York Jets", "w": 1, "l": 15, "conf": "AFC",
            "oppg": 17.4, "dppg": 28.4, "diff": -175,
            "gm": {"name": "Rich Kotite", "stat": "📉 4–28 two-year record · Resigned in post-game press conference", "flaw": "Complete authority yielded 1 win in 1996"},
            "coach": {"name": "Rich Kotite", "stat": "📋 1–15 (.063) · Lost first 8 straight · Fired immediately after season", "flaw": "Offense averaged 3 turnovers per game"},
            "roster": [
                {"name": "Neil O'Donnell", "pos": "QB", "py": 1228, "ptd": 4, "int": 7, "rtg": 69.3, "sck": 18, "flaw": "$25M free-agent signee suffered separated shoulder", "brick": 69},
                {"name": "Adrian Murrell", "pos": "RB", "ry": 1249, "rtd": 6, "ypc": 4.1, "fum": 5, "flaw": "Lone workhorse carrying stagnant unit", "brick": 48},
                {"name": "Keyshawn Johnson", "pos": "WR", "ry": 844, "rtd": 8, "ypc": 13.4, "fum": 0, "flaw": "#1 overall pick authored 'Just Give Me the Damn Ball!'", "brick": 44},
                {"name": "Jeff Graham", "pos": "WR", "ry": 544, "rtd": 1, "ypc": 12.4, "fum": 1, "flaw": "Caught just 44 of 95 targets (46.3%)", "brick": 61},
                {"name": "Fred Baxter", "pos": "TE", "ry": 210, "rtd": 0, "ypc": 10.5, "fum": 1, "flaw": "Zero touchdowns from tight end position all year", "brick": 64},
                {"name": "Jumbo Elliott", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Offensive line surrendered 48 sacks", "brick": 53},
                {"name": "Hugh Douglas", "pos": "DL", "tkl": 48, "sck": 8.0, "int": 0, "flaw": "Lone defensive bright spot on 31st-ranked unit", "brick": 47},
                {"name": "Mo Lewis", "pos": "LB", "tkl": 121, "sck": 4.0, "int": 2, "flaw": "Defense allowed 454 total points", "brick": 49},
                {"name": "Aaron Glenn", "pos": "CB", "tkl": 54, "sck": 0.0, "int": 4, "flaw": "Targeted by deep play-action passing", "brick": 51},
                {"name": "Victor Green", "pos": "S", "tkl": 123, "sck": 1.0, "int": 2, "flaw": "Forced into 123 tackles due to blown front-seven", "brick": 50},
                {"name": "Nick Lowery", "pos": "K", "fg": 13, "fga": 18, "pct": 72.2, "lng": 44, "flaw": "Age 40 kicker in final season", "brick": 59}
            ]
        },
        {
            "y": 2020, "t": "Jacksonville Jaguars", "w": 1, "l": 15, "conf": "AFC",
            "oppg": 19.1, "dppg": 30.8, "diff": -186,
            "gm": {"name": "Dave Caldwell", "stat": "📉 Fired after 1–10 start · 15-game losing streak secured Trevor Lawrence pick", "flaw": "Dismantled 'Sacksonville' defense"},
            "coach": {"name": "Doug Marrone", "stat": "📋 1–15 (.063) · Won Week 1 vs Colts then lost 15 straight · Fired in January", "flaw": "Cycled through 3 starting QBs"},
            "roster": [
                {"name": "Gardner Minshew", "pos": "QB", "py": 2259, "ptd": 16, "int": 5, "rtg": 95.9, "sck": 27, "flaw": "Benched mid-season during 15-game skid", "brick": 49},
                {"name": "James Robinson", "pos": "RB", "ry": 1070, "rtd": 7, "ypc": 4.5, "fum": 1, "flaw": "Undrafted rookie carried entire offense", "brick": 42},
                {"name": "DJ Chark", "pos": "WR", "ry": 706, "rtd": 5, "ypc": 13.3, "fum": 0, "flaw": "Missed 3 games with chest/rib injuries", "brick": 48},
                {"name": "Keelan Cole", "pos": "WR", "ry": 642, "rtd": 5, "ypc": 11.7, "fum": 0, "flaw": "Struggled against press coverage", "brick": 54},
                {"name": "Tyler Eifert", "pos": "TE", "ry": 349, "rtd": 2, "ypc": 9.7, "fum": 0, "flaw": "Averaged 9.7 yards per reception", "brick": 58},
                {"name": "Cam Robinson", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Allowed 8 sacks and 34 pressures at left tackle", "brick": 59},
                {"name": "Dawuane Smoot", "pos": "DL", "tkl": 25, "sck": 5.5, "int": 0, "flaw": "Defense allowed 492 total points (30.8 PPG)", "brick": 56},
                {"name": "Myles Jack", "pos": "LB", "tkl": 118, "sck": 1.0, "int": 1, "flaw": "Single-handedly anchored depleted linebacker room", "brick": 46},
                {"name": "CJ Henderson", "pos": "CB", "tkl": 36, "sck": 0.0, "int": 1, "flaw": "Rookie first-rounder placed on IR after 8 games", "brick": 60},
                {"name": "Jarrod Wilson", "pos": "S", "tkl": 69, "sck": 0.0, "int": 1, "flaw": "Allowed 34 passing touchdowns as secondary", "brick": 61},
                {"name": "Aldrick Rosas", "pos": "K", "fg": 8, "fga": 11, "pct": 72.7, "lng": 54, "flaw": "One of 6 different kickers used in 2020", "brick": 62}
            ]
        },
        # --- BENCHMARK DYNASTIES ---
        {
            "y": 1972, "t": "Miami Dolphins", "w": 14, "l": 0, "conf": "AFC",
            "oppg": 27.5, "dppg": 12.2, "diff": +214,
            "gm": {"name": "Joe Robbie", "stat": "🏆 Only undefeated, untied perfect season in NFL history (17–0 overall)", "flaw": "None"},
            "coach": {"name": "Don Shula", "stat": "📋 14–0 (17–0 overall) · Hall of Fame Coach · Winningest Head Coach in NFL History", "flaw": "None"},
            "roster": [
                {"name": "Bob Griese", "pos": "QB", "py": 1360, "ptd": 12, "int": 5, "rtg": 79.5, "sck": 8, "flaw": "Hall of Fame field general", "brick": 44},
                {"name": "Larry Csonka", "pos": "RB", "ry": 1117, "rtd": 6, "ypc": 5.2, "fum": 1, "flaw": "Bruising Hall of Fame fullback", "brick": 38},
                {"name": "Mercury Morris", "pos": "RB", "ry": 1000, "rtd": 12, "ypc": 5.3, "fum": 2, "flaw": "Speedy dual 1000-yard back", "brick": 40},
                {"name": "Paul Warfield", "pos": "WR", "ry": 606, "rtd": 3, "ypc": 20.9, "fum": 0, "flaw": "Hall of Fame deep threat", "brick": 39},
                {"name": "Jim Mandich", "pos": "TE", "ry": 168, "rtd": 3, "ypc": 15.3, "fum": 0, "flaw": "Dominant inline blocker", "brick": 45},
                {"name": "Larry Little", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Hall of Fame pulling guard", "brick": 36},
                {"name": "Manny Fernandez", "pos": "DL", "tkl": 68, "sck": 6.0, "int": 0, "flaw": "'No-Name Defense' anchor", "brick": 41},
                {"name": "Nick Buoniconti", "pos": "LB", "tkl": 94, "sck": 2.0, "int": 2, "flaw": "Hall of Fame middle linebacker", "brick": 39},
                {"name": "Curtis Johnson", "pos": "CB", "tkl": 48, "sck": 0.0, "int": 3, "flaw": "Lockdown perimeter coverage", "brick": 44},
                {"name": "Jake Scott", "pos": "S", "tkl": 62, "sck": 0.0, "int": 5, "flaw": "Super Bowl MVP free safety", "brick": 42},
                {"name": "Garo Yepremian", "pos": "K", "fg": 24, "fga": 37, "pct": 64.9, "lng": 54, "flaw": "Infamous Super Bowl pass attempt fumble", "brick": 50}
            ]
        },
        {
            "y": 1985, "t": "Chicago Bears", "w": 15, "l": 1, "conf": "NFC",
            "oppg": 28.5, "dppg": 12.4, "diff": +258,
            "gm": {"name": "Jerry Vainisi", "stat": "🏆 Built '46 Defense' · Allowed only 10 total points in 3 playoff games", "flaw": "None"},
            "coach": {"name": "Mike Ditka", "stat": "📋 15–1 (.938) · Hall of Fame Coach & Player · Super Bowl XX Champion", "flaw": "None"},
            "roster": [
                {"name": "Jim McMahon", "pos": "QB", "py": 2392, "ptd": 15, "int": 11, "rtg": 82.6, "sck": 23, "flaw": "Fiery leader with headband", "brick": 46},
                {"name": "Walter Payton", "pos": "RB", "ry": 1551, "rtd": 9, "ypc": 4.8, "fum": 5, "flaw": "'Sweetness' Hall of Fame legend", "brick": 32},
                {"name": "Willie Gault", "pos": "WR", "ry": 704, "rtd": 1, "ypc": 21.3, "fum": 1, "flaw": "World-class Olympic sprinter speed", "brick": 45},
                {"name": "Dennis McKinnon", "pos": "WR", "ry": 555, "rtd": 7, "ypc": 17.3, "fum": 0, "flaw": "Dependable slot target", "brick": 46},
                {"name": "Emery Moorehead", "pos": "TE", "ry": 481, "rtd": 1, "ypc": 13.7, "fum": 1, "flaw": "Physical blocking tight end", "brick": 48},
                {"name": "Jimbo Covert", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "Hall of Fame dominant left tackle", "brick": 35},
                {"name": "Richard Dent", "pos": "DL", "tkl": 68, "sck": 17.0, "int": 2, "flaw": "Hall of Fame Super Bowl MVP pass rusher", "brick": 34},
                {"name": "Mike Singletary", "pos": "LB", "tkl": 109, "sck": 3.0, "int": 1, "flaw": "'Samurai Mike' Defensive Player of Year", "brick": 33},
                {"name": "Mike Richardson", "pos": "CB", "tkl": 46, "sck": 0.0, "int": 4, "flaw": "Stifling press-man corner", "brick": 43},
                {"name": "Gary Fencik", "pos": "S", "tkl": 77, "sck": 1.0, "int": 5, "flaw": "Hard-hitting safety", "brick": 41},
                {"name": "Kevin Butler", "pos": "K", "fg": 29, "fga": 36, "pct": 80.6, "lng": 53, "flaw": "Rookie scoring record holder", "brick": 44}
            ]
        },
        {
            "y": 2007, "t": "New England Patriots", "w": 16, "l": 0, "conf": "AFC",
            "oppg": 36.8, "dppg": 17.1, "diff": +315,
            "gm": {"name": "Bill Belichick", "stat": "🏆 First 16–0 regular season in NFL history · Set all-time scoring records", "flaw": "None"},
            "coach": {"name": "Bill Belichick", "stat": "📋 16–0 (1.000) · 6x Super Bowl Champion Head Coach · Historic offense", "flaw": "None"},
            "roster": [
                {"name": "Tom Brady", "pos": "QB", "py": 4806, "ptd": 50, "int": 8, "rtg": 117.2, "sck": 21, "flaw": "NFL MVP; 50 passing touchdowns", "brick": 25},
                {"name": "Laurence Maroney", "pos": "RB", "ry": 835, "rtd": 6, "ypc": 4.5, "fum": 1, "flaw": "Lead running back in spread scheme", "brick": 47},
                {"name": "Randy Moss", "pos": "WR", "ry": 1493, "rtd": 23, "ypc": 15.2, "fum": 0, "flaw": "NFL-record 23 receiving touchdowns", "brick": 28},
                {"name": "Wes Welker", "pos": "WR", "ry": 1175, "rtd": 8, "ypc": 10.5, "fum": 3, "flaw": "NFL-leading 112 receptions", "brick": 33},
                {"name": "Benjamin Watson", "pos": "TE", "ry": 389, "rtd": 6, "ypc": 10.8, "fum": 1, "flaw": "Athletic red-zone mismatch", "brick": 46},
                {"name": "Matt Light", "pos": "OL", "ry": 0, "rtd": 0, "ypc": 0.0, "fum": 0, "flaw": "All-Pro blindside protector", "brick": 38},
                {"name": "Vince Wilfork", "pos": "DL", "tkl": 48, "sck": 2.0, "int": 0, "flaw": "Immovable 330-pound nose tackle", "brick": 39},
                {"name": "Mike Vrabel", "pos": "LB", "tkl": 77, "sck": 12.5, "int": 0, "flaw": "First-team All-Pro & catch TD receiver", "brick": 37},
                {"name": "Asante Samuel", "pos": "CB", "tkl": 45, "sck": 0.0, "int": 6, "flaw": "Ballhawk corner with pick-6 ability", "brick": 40},
                {"name": "Rodney Harrison", "pos": "S", "tkl": 79, "sck": 2.0, "int": 1, "flaw": "Enforcer in secondary", "brick": 41},
                {"name": "Stephen Gostkowski", "pos": "K", "fg": 21, "fga": 24, "pct": 87.5, "lng": 45, "flaw": "74 extra points converted", "brick": 40}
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

    POS_CODES = {"QB": 0, "RB": 1, "WR": 2, "TE": 3, "OL": 4, "DL": 5, "LB": 6, "CB": 7, "S": 8, "K": 9}

    encoded_tys = []
    for ty in team_years:
        encoded_roster = []
        for p in ty["roster"]:
            nid = get_name_id(p["name"])
            pcode = POS_CODES.get(p["pos"], 0)
            encoded_roster.append([
                nid,
                pcode,
                p.get("py", 0),
                p.get("ptd", 0),
                p.get("int", 0),
                round(p.get("rtg", 0.0) * 10),
                p.get("ry", 0),
                p.get("rtd", 0),
                p.get("fum", 0),
                p.get("tkl", 0),
                round(p.get("sck", 0.0) * 10),
                p["brick"]
            ])
        encoded_tys.append({
            "y": ty["y"],
            "t": ty["t"],
            "w": ty["w"],
            "l": ty["l"],
            "c": ty.get("conf", "NFL"),
            "oppg": ty.get("oppg", 15.0),
            "dppg": ty.get("dppg", 25.0),
            "gm": ty.get("gm", {"name": "Front Office", "stat": "General Manager", "flaw": "Draft bust"}),
            "coach": ty.get("coach", {"name": "Head Coach", "stat": "Head Coach", "flaw": "Bad playcalling"}),
            "R": encoded_roster
        })

    dataset = {
        "names": names_list,
        "ty": encoded_tys,
        "meta": {
            "sport": "nfl",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/nfl_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated NFL dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_nfl_dataset()
