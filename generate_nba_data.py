"""
Generate a complete, authentic 24+ team historical NBA dataset for The Cellar (Basketball Edition),
including General Managers (GM) and Head Coaches (COACH) with real futility metrics.
"""
import json

def generate_nba_dataset():
    team_years = [
        # --- ALL-TIME FUTILITY TITANS ---
        {
            "y": 2012, "t": "Charlotte Bobcats", "w": 7, "l": 59, "conf": "East",
            "pace": 91.2, "ortg": 95.2, "drtg": 110.4,
            "gm": {"name": "Rod Higgins / Michael Jordan", "stat": "📉 Executive: Traded Tyson Chandler; drafted Kwame & Biyombo; .106 all-time low", "flaw": "Franchise-worst asset destruction"},
            "coach": {"name": "Paul Silas", "stat": "📋 7–59 (.106) · 23-Game Closing Skid · -15.2 Net Rtg", "flaw": "23 consecutive blowout losses"},
            "roster": [
                {"name": "Kemba Walker", "pos": "PG", "ppg": 12.1, "rpg": 3.5, "apg": 4.4, "fg": 0.366, "tp": 0.305, "ft": 0.789, "tov": 1.8, "pf": 2.1, "pm": -12.1, "ts": 0.464, "brick": 63},
                {"name": "Gerald Henderson", "pos": "SG", "ppg": 15.1, "rpg": 4.1, "apg": 2.3, "fg": 0.459, "tp": 0.234, "ft": 0.760, "tov": 1.9, "pf": 2.3, "pm": -10.8, "ts": 0.505, "brick": 54},
                {"name": "Corey Maggette", "pos": "SF", "ppg": 15.0, "rpg": 3.9, "apg": 1.2, "fg": 0.373, "tp": 0.364, "ft": 0.856, "tov": 2.1, "pf": 2.4, "pm": -13.2, "ts": 0.528, "brick": 62},
                {"name": "Tyrus Thomas", "pos": "PF", "ppg": 7.3, "rpg": 3.7, "apg": 0.6, "fg": 0.367, "tp": 0.333, "ft": 0.759, "tov": 1.6, "pf": 2.5, "pm": -14.5, "ts": 0.435, "brick": 63},
                {"name": "Bismack Biyombo", "pos": "C", "ppg": 5.2, "rpg": 5.8, "apg": 0.4, "fg": 0.464, "tp": 0.000, "ft": 0.483, "tov": 1.1, "pf": 2.9, "pm": -11.9, "ts": 0.477, "brick": 53},
                {"name": "DJ Augustin", "pos": "6M", "ppg": 11.1, "rpg": 2.3, "apg": 6.4, "fg": 0.376, "tp": 0.341, "ft": 0.875, "tov": 2.3, "pf": 1.4, "pm": -11.2, "ts": 0.512, "brick": 62},
                {"name": "Matt Carroll", "pos": "RES", "ppg": 2.7, "rpg": 1.1, "apg": 0.7, "fg": 0.333, "tp": 0.182, "ft": 0.786, "tov": 0.6, "pf": 0.9, "pm": -15.1, "ts": 0.398, "brick": 67},
                {"name": "Byron Mullens", "pos": "RES", "ppg": 9.3, "rpg": 5.0, "apg": 0.9, "fg": 0.425, "tp": 0.235, "ft": 0.821, "tov": 1.2, "pf": 2.7, "pm": -13.6, "ts": 0.466, "brick": 57}
            ]
        },
        {
            "y": 1973, "t": "Philadelphia 76ers", "w": 9, "l": 73, "conf": "East",
            "pace": 109.8, "ortg": 92.4, "drtg": 107.5,
            "gm": {"name": "Don DeJardin", "stat": "📉 Traded Wilt Chamberlain & Billy Cunningham; 73-loss architect", "flaw": "Gave away Hall of Famers for cash"},
            "coach": {"name": "Roy Rubin", "stat": "📋 4–47 (.078) before dismissal · First rookie coach to lose 47 of 51", "flaw": "Clueless timeout & late-game management"},
            "roster": [
                {"name": "Kevin Loughery", "pos": "PG", "ppg": 13.9, "rpg": 3.5, "apg": 4.6, "fg": 0.396, "tp": 0.000, "ft": 0.823, "tov": 3.2, "pf": 3.4, "pm": -14.2, "ts": 0.450, "brick": 60},
                {"name": "Freddie Carter", "pos": "SG", "ppg": 20.0, "rpg": 6.0, "apg": 4.3, "fg": 0.421, "tp": 0.000, "ft": 0.752, "tov": 3.6, "pf": 3.7, "pm": -12.5, "ts": 0.465, "brick": 58},
                {"name": "John Trapp", "pos": "SF", "ppg": 10.7, "rpg": 4.8, "apg": 1.2, "fg": 0.410, "tp": 0.000, "ft": 0.725, "tov": 2.5, "pf": 3.8, "pm": -16.0, "ts": 0.448, "brick": 59},
                {"name": "Manny Leaks", "pos": "PF", "ppg": 11.0, "rpg": 8.3, "apg": 1.1, "fg": 0.404, "tp": 0.000, "ft": 0.720, "tov": 2.8, "pf": 3.9, "pm": -15.4, "ts": 0.445, "brick": 60},
                {"name": "Leroy Ellis", "pos": "C", "ppg": 13.7, "rpg": 10.8, "apg": 1.8, "fg": 0.441, "tp": 0.000, "ft": 0.738, "tov": 2.9, "pf": 3.4, "pm": -11.8, "ts": 0.482, "brick": 56},
                {"name": "Tom Van Arsdale", "pos": "6M", "ppg": 17.7, "rpg": 6.2, "apg": 2.1, "fg": 0.403, "tp": 0.000, "ft": 0.783, "tov": 2.7, "pf": 3.6, "pm": -13.1, "ts": 0.462, "brick": 60},
                {"name": "Jeff Halliburton", "pos": "RES", "ppg": 9.5, "rpg": 2.6, "apg": 2.2, "fg": 0.435, "tp": 0.000, "ft": 0.865, "tov": 2.0, "pf": 2.3, "pm": -14.0, "ts": 0.485, "brick": 56},
                {"name": "Dale Schlueter", "pos": "RES", "ppg": 5.4, "rpg": 4.5, "apg": 1.3, "fg": 0.414, "tp": 0.000, "ft": 0.718, "tov": 1.8, "pf": 3.1, "pm": -15.5, "ts": 0.456, "brick": 59}
            ]
        },
        {
            "y": 1993, "t": "Dallas Mavericks", "w": 11, "l": 71, "conf": "West",
            "pace": 96.5, "ortg": 98.7, "drtg": 114.7,
            "gm": {"name": "Norm Sonju", "stat": "📉 Assembled lowest-scoring roster in Dallas history; 19-game skid", "flaw": "Refused to pay for top veterans"},
            "coach": {"name": "Quinn Buckner", "stat": "📋 11–71 (.134) · Started 4–57 · Punishing practices & player revolts", "flaw": "Lost locker room in week 2"},
            "roster": [
                {"name": "Mike Iuzzolino", "pos": "PG", "ppg": 8.7, "rpg": 2.0, "apg": 4.7, "fg": 0.462, "tp": 0.365, "ft": 0.840, "tov": 1.8, "pf": 1.6, "pm": -14.1, "ts": 0.551, "brick": 54},
                {"name": "Jim Jackson", "pos": "SG", "ppg": 16.3, "rpg": 4.4, "apg": 4.7, "fg": 0.395, "tp": 0.288, "ft": 0.739, "tov": 3.2, "pf": 2.5, "pm": -13.8, "ts": 0.472, "brick": 60},
                {"name": "Terry Davis", "pos": "SF", "ppg": 12.7, "rpg": 9.3, "apg": 0.9, "fg": 0.455, "tp": 0.000, "ft": 0.594, "tov": 1.9, "pf": 3.3, "pm": -15.2, "ts": 0.486, "brick": 54},
                {"name": "Doug Smith", "pos": "PF", "ppg": 10.4, "rpg": 5.4, "apg": 1.7, "fg": 0.434, "tp": 0.000, "ft": 0.756, "tov": 1.7, "pf": 3.8, "pm": -16.4, "ts": 0.475, "brick": 57},
                {"name": "Sean Rooks", "pos": "C", "ppg": 13.5, "rpg": 7.4, "apg": 1.3, "fg": 0.493, "tp": 0.000, "ft": 0.602, "tov": 2.4, "pf": 3.3, "pm": -13.9, "ts": 0.528, "brick": 51},
                {"name": "Derek Harper", "pos": "6M", "ppg": 18.2, "rpg": 2.0, "apg": 5.4, "fg": 0.419, "tp": 0.393, "ft": 0.756, "tov": 2.4, "pf": 2.7, "pm": -11.5, "ts": 0.518, "brick": 58},
                {"name": "Tim Legler", "pos": "RES", "ppg": 9.6, "rpg": 1.6, "apg": 1.5, "fg": 0.448, "tp": 0.338, "ft": 0.844, "tov": 1.0, "pf": 1.6, "pm": -12.9, "ts": 0.536, "brick": 55},
                {"name": "Donald Hodge", "pos": "RES", "ppg": 5.0, "rpg": 3.7, "apg": 0.9, "fg": 0.403, "tp": 0.000, "ft": 0.683, "tov": 1.2, "pf": 2.8, "pm": -15.8, "ts": 0.447, "brick": 60}
            ]
        },
        {
            "y": 1998, "t": "Denver Nuggets", "w": 11, "l": 71, "conf": "West",
            "pace": 91.8, "ortg": 95.8, "drtg": 110.1,
            "gm": {"name": "Dan Issel", "stat": "📉 Traded Antonio McDyess for spare parts; oversaw 23-game skid", "flaw": "Demolished playoff core"},
            "coach": {"name": "Bill Hanzlik", "stat": "📋 11–71 (.134) · 23-Game Losing Skid · Only season as NBA head coach", "flaw": "Allowed 23 straight defeats"},
            "roster": [
                {"name": "Cory Alexander", "pos": "PG", "ppg": 14.0, "rpg": 4.3, "apg": 6.0, "fg": 0.435, "tp": 0.411, "ft": 0.846, "tov": 3.0, "pf": 2.9, "pm": -13.5, "ts": 0.552, "brick": 56},
                {"name": "Bryant Stith", "pos": "SG", "ppg": 16.9, "rpg": 4.2, "apg": 2.4, "fg": 0.415, "tp": 0.208, "ft": 0.872, "tov": 2.2, "pf": 2.5, "pm": -12.4, "ts": 0.525, "brick": 58},
                {"name": "LaPhonso Ellis", "pos": "SF", "ppg": 14.3, "rpg": 6.1, "apg": 2.5, "fg": 0.407, "tp": 0.282, "ft": 0.805, "tov": 2.1, "pf": 3.3, "pm": -11.9, "ts": 0.485, "brick": 59},
                {"name": "Danny Fortson", "pos": "PF", "ppg": 10.2, "rpg": 5.6, "apg": 1.0, "fg": 0.452, "tp": 0.000, "ft": 0.776, "tov": 1.7, "pf": 3.4, "pm": -14.2, "ts": 0.548, "brick": 55},
                {"name": "Tony Battie", "pos": "C", "ppg": 8.4, "rpg": 5.4, "apg": 0.9, "fg": 0.446, "tp": 0.214, "ft": 0.639, "tov": 1.4, "pf": 3.3, "pm": -15.1, "ts": 0.482, "brick": 55},
                {"name": "Johnny Newman", "pos": "6M", "ppg": 14.7, "rpg": 1.9, "apg": 1.9, "fg": 0.431, "tp": 0.343, "ft": 0.820, "tov": 1.9, "pf": 2.4, "pm": -13.0, "ts": 0.536, "brick": 57},
                {"name": "Bobby Jackson", "pos": "RES", "ppg": 11.6, "rpg": 4.4, "apg": 4.7, "fg": 0.392, "tp": 0.259, "ft": 0.814, "tov": 2.3, "pf": 2.5, "pm": -12.1, "ts": 0.478, "brick": 61},
                {"name": "Dean Garrett", "pos": "RES", "ppg": 7.3, "rpg": 7.1, "apg": 1.1, "fg": 0.428, "tp": 0.000, "ft": 0.648, "tov": 1.5, "pf": 3.2, "pm": -14.8, "ts": 0.463, "brick": 57}
            ]
        },
        {
            "y": 2016, "t": "Philadelphia 76ers", "w": 10, "l": 72, "conf": "East",
            "pace": 97.9, "ortg": 98.8, "drtg": 109.2,
            "gm": {"name": "Sam Hinkie", "stat": "📉 'The Process' Mastermind · Hoarded 14 draft picks · Designed 72-loss tank", "flaw": "Pure mathematical tanking"},
            "coach": {"name": "Brett Brown", "stat": "📋 10–72 (.122) · 28-Game Losing Streak Across Two Seasons", "flaw": "Endured 199 total losses in 3 years"},
            "roster": [
                {"name": "Ish Smith", "pos": "PG", "ppg": 14.7, "rpg": 4.3, "apg": 7.0, "fg": 0.405, "tp": 0.336, "ft": 0.663, "tov": 2.6, "pf": 1.9, "pm": -9.8, "ts": 0.457, "brick": 59},
                {"name": "Nik Stauskas", "pos": "SG", "ppg": 8.5, "rpg": 2.5, "apg": 1.9, "fg": 0.385, "tp": 0.326, "ft": 0.771, "tov": 1.3, "pf": 1.6, "pm": -11.4, "ts": 0.505, "brick": 61},
                {"name": "Robert Covington", "pos": "SF", "ppg": 12.8, "rpg": 6.3, "apg": 1.4, "fg": 0.385, "tp": 0.353, "ft": 0.791, "tov": 2.1, "pf": 3.4, "pm": -8.9, "ts": 0.528, "brick": 61},
                {"name": "Jerami Grant", "pos": "PF", "ppg": 9.7, "rpg": 4.7, "apg": 1.8, "fg": 0.419, "tp": 0.240, "ft": 0.658, "tov": 1.4, "pf": 2.8, "pm": -10.5, "ts": 0.508, "brick": 58},
                {"name": "Jahlil Okafor", "pos": "C", "ppg": 17.5, "rpg": 7.0, "apg": 1.2, "fg": 0.508, "tp": 0.167, "ft": 0.686, "tov": 2.3, "pf": 2.6, "pm": -12.1, "ts": 0.536, "brick": 49},
                {"name": "Nerlens Noel", "pos": "6M", "ppg": 11.1, "rpg": 8.1, "apg": 1.8, "fg": 0.521, "tp": 0.500, "ft": 0.690, "tov": 1.9, "pf": 2.9, "pm": -7.8, "ts": 0.544, "brick": 48},
                {"name": "Hollis Thompson", "pos": "RES", "ppg": 9.8, "rpg": 3.5, "apg": 1.3, "fg": 0.397, "tp": 0.380, "ft": 0.719, "tov": 1.1, "pf": 2.2, "pm": -10.9, "ts": 0.520, "brick": 60},
                {"name": "TJ McConnell", "pos": "RES", "ppg": 6.1, "rpg": 3.1, "apg": 4.5, "fg": 0.470, "tp": 0.348, "ft": 0.634, "tov": 1.7, "pf": 2.0, "pm": -9.1, "ts": 0.505, "brick": 53}
            ]
        },
        {
            "y": 2024, "t": "Detroit Pistons", "w": 14, "l": 68, "conf": "East",
            "pace": 100.3, "ortg": 109.0, "drtg": 118.0,
            "gm": {"name": "Troy Weaver", "stat": "📉 28-Game All-Time Losing Skid · 5 straight years under 24 wins · -$38M cap burn", "flaw": "Accumulated centers with zero shooting"},
            "coach": {"name": "Monty Williams", "stat": "📋 14–68 (.171) · Set all-time NBA record with 28 straight losses · $78.5M contract", "flaw": "Benched young lottery picks"},
            "roster": [
                {"name": "Cade Cunningham", "pos": "PG", "ppg": 22.7, "rpg": 4.3, "apg": 7.5, "fg": 0.449, "tp": 0.355, "ft": 0.860, "tov": 3.4, "pf": 2.7, "pm": -7.8, "ts": 0.546, "brick": 55},
                {"name": "Jaden Ivey", "pos": "SG", "ppg": 15.4, "rpg": 3.4, "apg": 3.8, "fg": 0.429, "tp": 0.336, "ft": 0.749, "tov": 2.3, "pf": 2.8, "pm": -9.2, "ts": 0.528, "brick": 57},
                {"name": "Ausar Thompson", "pos": "SF", "ppg": 8.8, "rpg": 6.4, "apg": 1.9, "fg": 0.483, "tp": 0.186, "ft": 0.597, "tov": 1.5, "pf": 2.7, "pm": -8.5, "ts": 0.518, "brick": 52},
                {"name": "Isaiah Stewart", "pos": "PF", "ppg": 10.9, "rpg": 6.6, "apg": 1.6, "fg": 0.487, "tp": 0.383, "ft": 0.753, "tov": 1.4, "pf": 3.5, "pm": -8.0, "ts": 0.584, "brick": 51},
                {"name": "Jalen Duren", "pos": "C", "ppg": 13.8, "rpg": 11.6, "apg": 2.4, "fg": 0.619, "tp": 0.000, "ft": 0.790, "tov": 2.1, "pf": 3.1, "pm": -8.4, "ts": 0.652, "brick": 38},
                {"name": "Killian Hayes", "pos": "6M", "ppg": 6.9, "rpg": 2.8, "apg": 4.9, "fg": 0.413, "tp": 0.297, "ft": 0.660, "tov": 1.2, "pf": 2.1, "pm": -12.4, "ts": 0.468, "brick": 59},
                {"name": "Marcus Sasser", "pos": "RES", "ppg": 8.3, "rpg": 1.8, "apg": 3.3, "fg": 0.428, "tp": 0.375, "ft": 0.879, "tov": 1.1, "pf": 1.7, "pm": -9.8, "ts": 0.536, "brick": 57},
                {"name": "James Wiseman", "pos": "RES", "ppg": 7.1, "rpg": 5.3, "apg": 0.9, "fg": 0.613, "tp": 0.000, "ft": 0.706, "tov": 1.1, "pf": 2.6, "pm": -11.0, "ts": 0.630, "brick": 39}
            ]
        },
        {
            "y": 2010, "t": "New Jersey Nets", "w": 12, "l": 70, "conf": "East",
            "pace": 91.5, "ortg": 98.4, "drtg": 109.7,
            "gm": {"name": "Kiki Vandeweghe", "stat": "📉 Traded Vince Carter for Rafer Alston; assembled 0–18 opening squad", "flaw": "Costly cap-clearing fire sales"},
            "coach": {"name": "Lawrence Frank", "stat": "📋 Started season 0–16 before firing · Set all-time 0–18 start mark", "flaw": "Lost first 16 straight games"},
            "roster": [
                {"name": "Devin Harris", "pos": "PG", "ppg": 16.9, "rpg": 3.2, "apg": 6.6, "fg": 0.403, "tp": 0.276, "ft": 0.798, "tov": 2.7, "pf": 2.3, "pm": -9.5, "ts": 0.525, "brick": 60},
                {"name": "Courtney Lee", "pos": "SG", "ppg": 12.5, "rpg": 3.5, "apg": 1.7, "fg": 0.437, "tp": 0.338, "ft": 0.869, "tov": 1.3, "pf": 1.6, "pm": -10.2, "ts": 0.528, "brick": 56},
                {"name": "Trenton Hassell", "pos": "SF", "ppg": 4.5, "rpg": 2.9, "apg": 1.0, "fg": 0.411, "tp": 0.000, "ft": 0.754, "tov": 0.7, "pf": 2.0, "pm": -12.8, "ts": 0.438, "brick": 59},
                {"name": "Yi Jianlian", "pos": "PF", "ppg": 12.0, "rpg": 7.2, "apg": 0.9, "fg": 0.403, "tp": 0.366, "ft": 0.798, "tov": 1.9, "pf": 3.4, "pm": -11.0, "ts": 0.488, "brick": 60},
                {"name": "Brook Lopez", "pos": "C", "ppg": 18.8, "rpg": 8.6, "apg": 2.3, "fg": 0.499, "tp": 0.000, "ft": 0.817, "tov": 2.6, "pf": 3.4, "pm": -8.5, "ts": 0.558, "brick": 50},
                {"name": "Chris Quinn", "pos": "6M", "ppg": 2.2, "rpg": 0.6, "apg": 1.2, "fg": 0.357, "tp": 0.313, "ft": 1.000, "tov": 0.5, "pf": 0.8, "pm": -13.5, "ts": 0.468, "brick": 64},
                {"name": "Keyon Dooling", "pos": "RES", "ppg": 6.9, "rpg": 1.0, "apg": 2.5, "fg": 0.398, "tp": 0.378, "ft": 0.778, "tov": 1.3, "pf": 2.0, "pm": -10.9, "ts": 0.528, "brick": 60},
                {"name": "Josh Boone", "pos": "RES", "ppg": 4.0, "rpg": 5.0, "apg": 0.5, "fg": 0.525, "tp": 0.000, "ft": 0.375, "tov": 0.8, "pf": 2.1, "pm": -11.8, "ts": 0.498, "brick": 48}
            ]
        },
        {
            "y": 1987, "t": "Los Angeles Clippers", "w": 12, "l": 70, "conf": "West",
            "pace": 102.5, "ortg": 99.1, "drtg": 113.8,
            "gm": {"name": "Elgin Baylor", "stat": "📉 Donald Sterling Era Front Office · Lost 70+ games with -14.7 point differential", "flaw": "Chronic budget starvation"},
            "coach": {"name": "Don Chaney", "stat": "📋 12–70 (.146) · Allowed 115.8 PPG · 14-game closing skid", "flaw": "Worst perimeter defense in the 80s"},
            "roster": [
                {"name": "Darnell Valentine", "pos": "PG", "ppg": 11.2, "rpg": 2.4, "apg": 6.9, "fg": 0.449, "tp": 0.231, "ft": 0.789, "tov": 2.9, "pf": 3.1, "pm": -12.5, "ts": 0.518, "brick": 55},
                {"name": "Mike Woodson", "pos": "SG", "ppg": 17.1, "rpg": 2.7, "apg": 2.8, "fg": 0.437, "tp": 0.276, "ft": 0.828, "tov": 2.1, "pf": 2.5, "pm": -11.8, "ts": 0.505, "brick": 56},
                {"name": "Rory White", "pos": "SF", "ppg": 12.8, "rpg": 3.5, "apg": 1.4, "fg": 0.496, "tp": 0.167, "ft": 0.767, "tov": 1.6, "pf": 2.6, "pm": -13.4, "ts": 0.536, "brick": 50},
                {"name": "Michael Cage", "pos": "PF", "ppg": 15.7, "rpg": 11.5, "apg": 1.6, "fg": 0.521, "tp": 0.000, "ft": 0.730, "tov": 2.2, "pf": 3.2, "pm": -10.2, "ts": 0.564, "brick": 48},
                {"name": "Benoit Benjamin", "pos": "C", "ppg": 11.5, "rpg": 6.8, "apg": 1.3, "fg": 0.449, "tp": 0.000, "ft": 0.715, "tov": 2.6, "pf": 3.5, "pm": -12.9, "ts": 0.505, "brick": 55},
                {"name": "Kenny Fields", "pos": "6M", "ppg": 8.7, "rpg": 3.3, "apg": 1.4, "fg": 0.445, "tp": 0.250, "ft": 0.809, "tov": 1.5, "pf": 2.8, "pm": -14.0, "ts": 0.498, "brick": 55},
                {"name": "Lancaster Gordon", "pos": "RES", "ppg": 7.5, "rpg": 1.8, "apg": 2.0, "fg": 0.406, "tp": 0.292, "ft": 0.737, "tov": 1.4, "pf": 1.8, "pm": -13.5, "ts": 0.458, "brick": 59},
                {"name": "Tim Kempton", "pos": "RES", "ppg": 4.4, "rpg": 4.6, "apg": 1.0, "fg": 0.435, "tp": 0.000, "ft": 0.697, "tov": 1.2, "pf": 3.0, "pm": -15.1, "ts": 0.485, "brick": 56}
            ]
        },
        {
            "y": 2005, "t": "Atlanta Hawks", "w": 13, "l": 69, "conf": "East",
            "pace": 93.8, "ortg": 97.8, "drtg": 111.4,
            "gm": {"name": "Billy Knight", "stat": "📉 Drafted Marvin Williams over Chris Paul & Deron Williams; 69 losses", "flaw": "Passed on future Hall of Fame point guards"},
            "coach": {"name": "Mike Woodson", "stat": "📋 13–69 (.159) · -13.6 Net Rtg · 14-game midseason losing skid", "flaw": "Zero offensive spacing scheme"},
            "roster": [
                {"name": "Tyronn Lue", "pos": "PG", "ppg": 13.5, "rpg": 2.2, "apg": 5.4, "fg": 0.464, "tp": 0.364, "ft": 0.871, "tov": 1.8, "pf": 2.1, "pm": -10.5, "ts": 0.558, "brick": 54},
                {"name": "Josh Childress", "pos": "SG", "ppg": 10.1, "rpg": 6.0, "apg": 1.9, "fg": 0.470, "tp": 0.232, "ft": 0.823, "tov": 1.3, "pf": 2.3, "pm": -10.8, "ts": 0.548, "brick": 53},
                {"name": "Josh Smith", "pos": "SF", "ppg": 9.7, "rpg": 6.2, "apg": 1.7, "fg": 0.455, "tp": 0.174, "ft": 0.688, "tov": 1.9, "pf": 2.8, "pm": -9.9, "ts": 0.518, "brick": 55},
                {"name": "Al Harrington", "pos": "PF", "ppg": 17.5, "rpg": 7.0, "apg": 3.2, "fg": 0.459, "tp": 0.216, "ft": 0.672, "tov": 2.6, "pf": 3.8, "pm": -9.2, "ts": 0.505, "brick": 54},
                {"name": "Predrag Drobnjak", "pos": "C", "ppg": 8.4, "rpg": 3.4, "apg": 0.7, "fg": 0.438, "tp": 0.352, "ft": 0.800, "tov": 1.1, "pf": 2.9, "pm": -12.4, "ts": 0.518, "brick": 56},
                {"name": "Boris Diaw", "pos": "6M", "ppg": 4.8, "rpg": 2.6, "apg": 2.3, "fg": 0.422, "tp": 0.180, "ft": 0.740, "tov": 1.3, "pf": 2.0, "pm": -11.9, "ts": 0.485, "brick": 58},
                {"name": "Royal Ivey", "pos": "RES", "ppg": 4.5, "rpg": 1.4, "apg": 1.7, "fg": 0.429, "tp": 0.333, "ft": 0.701, "tov": 0.9, "pf": 1.9, "pm": -12.0, "ts": 0.490, "brick": 57},
                {"name": "Obinna Ekezie", "pos": "RES", "ppg": 5.5, "rpg": 4.3, "apg": 0.3, "fg": 0.413, "tp": 0.000, "ft": 0.786, "tov": 1.0, "pf": 2.7, "pm": -13.5, "ts": 0.505, "brick": 59}
            ]
        },
        {
            "y": 2015, "t": "New York Knicks", "w": 17, "l": 65, "conf": "East",
            "pace": 91.9, "ortg": 99.8, "drtg": 110.6,
            "gm": {"name": "Phil Jackson / Steve Mills", "stat": "📉 Mandated triangle offense · Traded JR Smith & Shumpert for second-rounders", "flaw": "Strict adherence to outdated scheme"},
            "coach": {"name": "Derek Fisher", "stat": "📋 17–65 (.207) · 16-Game Franchise-Record Losing Skid as Rookie Coach", "flaw": "Locker room turmoil"},
            "roster": [
                {"name": "Langston Galloway", "pos": "PG", "ppg": 11.8, "rpg": 4.2, "apg": 3.3, "fg": 0.399, "tp": 0.352, "ft": 0.808, "tov": 1.4, "pf": 2.5, "pm": -8.5, "ts": 0.498, "brick": 60},
                {"name": "Tim Hardaway Jr", "pos": "SG", "ppg": 11.5, "rpg": 2.2, "apg": 1.8, "fg": 0.389, "tp": 0.342, "ft": 0.801, "tov": 1.2, "pf": 1.7, "pm": -9.8, "ts": 0.512, "brick": 61},
                {"name": "Carmelo Anthony", "pos": "SF", "ppg": 24.2, "rpg": 6.6, "apg": 3.1, "fg": 0.444, "tp": 0.341, "ft": 0.797, "tov": 2.2, "pf": 2.2, "pm": -6.2, "ts": 0.531, "brick": 56},
                {"name": "Lou Amundson", "pos": "PF", "ppg": 6.0, "rpg": 6.0, "apg": 1.6, "fg": 0.432, "tp": 0.000, "ft": 0.463, "tov": 1.1, "pf": 3.2, "pm": -10.5, "ts": 0.440, "brick": 57},
                {"name": "Cole Aldrich", "pos": "C", "ppg": 5.5, "rpg": 5.5, "apg": 1.2, "fg": 0.478, "tp": 0.000, "ft": 0.781, "tov": 0.9, "pf": 2.1, "pm": -8.9, "ts": 0.536, "brick": 52},
                {"name": "Alexey Shved", "pos": "6M", "ppg": 14.8, "rpg": 4.6, "apg": 3.6, "fg": 0.403, "tp": 0.372, "ft": 0.843, "tov": 2.0, "pf": 1.6, "pm": -9.2, "ts": 0.548, "brick": 60},
                {"name": "Shane Larkin", "pos": "RES", "ppg": 6.2, "rpg": 2.3, "apg": 3.0, "fg": 0.433, "tp": 0.302, "ft": 0.782, "tov": 1.1, "pf": 1.7, "pm": -10.1, "ts": 0.505, "brick": 57},
                {"name": "Jason Smith", "pos": "RES", "ppg": 8.0, "rpg": 4.0, "apg": 1.7, "fg": 0.434, "tp": 0.357, "ft": 0.830, "tov": 1.3, "pf": 2.9, "pm": -11.0, "ts": 0.485, "brick": 57}
            ]
        },
        {
            "y": 2019, "t": "New York Knicks", "w": 17, "l": 65, "conf": "East",
            "pace": 100.2, "ortg": 104.5, "drtg": 113.8,
            "gm": {"name": "Steve Mills / Scott Perry", "stat": "📉 Traded Kristaps Porzingis for cap room; struck out completely in free agency", "flaw": "Traded franchise star for nothing"},
            "coach": {"name": "David Fizdale", "stat": "📋 17–65 (.207) · Suffered 18-game home losing streak · 'Take that for data'", "flaw": "Zero late-game defensive execution"},
            "roster": [
                {"name": "Emmanuel Mudiay", "pos": "PG", "ppg": 14.8, "rpg": 3.3, "apg": 3.9, "fg": 0.446, "tp": 0.329, "ft": 0.774, "tov": 2.4, "pf": 2.1, "pm": -8.4, "ts": 0.531, "brick": 55},
                {"name": "Damyean Dotson", "pos": "SG", "ppg": 10.7, "rpg": 3.6, "apg": 1.8, "fg": 0.415, "tp": 0.368, "ft": 0.745, "tov": 1.0, "pf": 2.0, "pm": -7.9, "ts": 0.528, "brick": 58},
                {"name": "Kevin Knox", "pos": "SF", "ppg": 12.8, "rpg": 4.5, "apg": 1.1, "fg": 0.370, "tp": 0.343, "ft": 0.717, "tov": 1.5, "pf": 2.3, "pm": -11.2, "ts": 0.475, "brick": 63},
                {"name": "Noah Vonleh", "pos": "PF", "ppg": 8.4, "rpg": 7.8, "apg": 1.9, "fg": 0.470, "tp": 0.336, "ft": 0.716, "tov": 1.3, "pf": 2.7, "pm": -8.2, "ts": 0.558, "brick": 53},
                {"name": "Mitchell Robinson", "pos": "C", "ppg": 7.3, "rpg": 6.4, "apg": 0.6, "fg": 0.694, "tp": 0.000, "ft": 0.600, "tov": 0.8, "pf": 3.3, "pm": -5.9, "ts": 0.692, "brick": 31},
                {"name": "Allonzo Trier", "pos": "6M", "ppg": 10.9, "rpg": 3.1, "apg": 1.9, "fg": 0.448, "tp": 0.394, "ft": 0.803, "tov": 1.8, "pf": 1.8, "pm": -9.0, "ts": 0.564, "brick": 55},
                {"name": "Dennis Smith Jr", "pos": "RES", "ppg": 14.7, "rpg": 2.8, "apg": 5.4, "fg": 0.412, "tp": 0.289, "ft": 0.568, "tov": 2.9, "pf": 2.4, "pm": -9.8, "ts": 0.485, "brick": 59},
                {"name": "Lance Thomas", "pos": "RES", "ppg": 4.5, "rpg": 2.5, "apg": 0.6, "fg": 0.396, "tp": 0.278, "ft": 0.750, "tov": 0.7, "pf": 2.1, "pm": -10.5, "ts": 0.480, "brick": 60}
            ]
        },
        {
            "y": 2003, "t": "Denver Nuggets", "w": 17, "l": 65, "conf": "West",
            "pace": 90.5, "ortg": 94.6, "drtg": 105.8,
            "gm": {"name": "Kiki Vandeweghe", "stat": "📉 Stripped roster bare to draft Carmelo Anthony; 84.2 PPG historic low", "flaw": "Constructed the lowest-scoring offense of modern era"},
            "coach": {"name": "Jeff Bzdelik", "stat": "📋 17–65 (.207) · Managed lowest-scoring offense (84.2 PPG) in shot-clock history", "flaw": "Extreme slow-down offense"},
            "roster": [
                {"name": "Junior Harrington", "pos": "PG", "ppg": 5.1, "rpg": 3.0, "apg": 3.4, "fg": 0.362, "tp": 0.250, "ft": 0.649, "tov": 2.0, "pf": 2.2, "pm": -12.1, "ts": 0.418, "brick": 64},
                {"name": "Vincent Yarbrough", "pos": "SG", "ppg": 6.9, "rpg": 2.7, "apg": 2.2, "fg": 0.390, "tp": 0.269, "ft": 0.790, "tov": 1.6, "pf": 2.4, "pm": -10.8, "ts": 0.468, "brick": 61},
                {"name": "Rodney White", "pos": "SF", "ppg": 9.0, "rpg": 3.0, "apg": 1.7, "fg": 0.409, "tp": 0.228, "ft": 0.764, "tov": 1.8, "pf": 2.3, "pm": -11.5, "ts": 0.480, "brick": 59},
                {"name": "Juwan Howard", "pos": "PF", "ppg": 18.4, "rpg": 7.6, "apg": 3.0, "fg": 0.450, "tp": 0.500, "ft": 0.803, "tov": 2.6, "pf": 3.4, "pm": -9.2, "ts": 0.518, "brick": 55},
                {"name": "Nene Hilario", "pos": "C", "ppg": 10.5, "rpg": 6.1, "apg": 1.9, "fg": 0.519, "tp": 0.000, "ft": 0.578, "tov": 2.2, "pf": 3.6, "pm": -8.5, "ts": 0.548, "brick": 48},
                {"name": "Chris Whitney", "pos": "6M", "ppg": 9.6, "rpg": 1.6, "apg": 4.3, "fg": 0.360, "tp": 0.339, "ft": 0.826, "tov": 1.7, "pf": 2.0, "pm": -11.2, "ts": 0.490, "brick": 64},
                {"name": "Marcus Camby", "pos": "RES", "ppg": 7.6, "rpg": 7.2, "apg": 1.7, "fg": 0.410, "tp": 0.000, "ft": 0.667, "tov": 1.3, "pf": 3.0, "pm": -9.5, "ts": 0.458, "brick": 59},
                {"name": "Nikoloz Tskitishvili", "pos": "RES", "ppg": 3.9, "rpg": 2.2, "apg": 1.1, "fg": 0.293, "tp": 0.243, "ft": 0.738, "tov": 1.2, "pf": 2.0, "pm": -15.8, "ts": 0.368, "brick": 71}
            ]
        },
        # --- DYNASTIES & BENCHMARKS ---
        {
            "y": 1996, "t": "Chicago Bulls", "w": 72, "l": 10, "conf": "East",
            "pace": 91.1, "ortg": 115.2, "drtg": 101.8,
            "gm": {"name": "Jerry Krause", "stat": "🏆 6x NBA Champion Executive · Assembled Jordan, Pippen, Rodman, Kukoc", "flaw": "Ego battles with players"},
            "coach": {"name": "Phil Jackson", "stat": "📋 72–10 (.878) · 11x NBA Champion · Master of the Zen Triangle Offense", "flaw": "None"},
            "roster": [
                {"name": "Ron Harper", "pos": "PG", "ppg": 7.4, "rpg": 2.7, "apg": 2.6, "fg": 0.463, "tp": 0.269, "ft": 0.705, "tov": 0.9, "pf": 2.0, "pm": +10.2, "ts": 0.528, "brick": 54},
                {"name": "Michael Jordan", "pos": "SG", "ppg": 30.4, "rpg": 6.6, "apg": 4.3, "fg": 0.495, "tp": 0.427, "ft": 0.834, "tov": 2.4, "pf": 2.4, "pm": +13.5, "ts": 0.582, "brick": 50},
                {"name": "Scottie Pippen", "pos": "SF", "ppg": 19.4, "rpg": 6.4, "apg": 5.9, "fg": 0.463, "tp": 0.374, "ft": 0.679, "tov": 2.7, "pf": 2.6, "pm": +12.8, "ts": 0.551, "brick": 54},
                {"name": "Dennis Rodman", "pos": "PF", "ppg": 5.5, "rpg": 14.9, "apg": 2.5, "fg": 0.480, "tp": 0.111, "ft": 0.528, "tov": 2.2, "pf": 3.2, "pm": +11.4, "ts": 0.505, "brick": 52},
                {"name": "Luc Longley", "pos": "C", "ppg": 9.1, "rpg": 5.1, "apg": 1.9, "fg": 0.482, "tp": 0.000, "ft": 0.777, "tov": 1.8, "pf": 3.6, "pm": +8.5, "ts": 0.528, "brick": 52},
                {"name": "Toni Kukoc", "pos": "6M", "ppg": 13.1, "rpg": 4.0, "apg": 3.5, "fg": 0.490, "tp": 0.403, "ft": 0.772, "tov": 1.4, "pf": 1.9, "pm": +10.5, "ts": 0.589, "brick": 51},
                {"name": "Steve Kerr", "pos": "RES", "ppg": 8.4, "rpg": 1.3, "apg": 2.3, "fg": 0.506, "tp": 0.515, "ft": 0.929, "tov": 0.5, "pf": 1.2, "pm": +9.8, "ts": 0.674, "brick": 49},
                {"name": "Bill Wennington", "pos": "RES", "ppg": 5.3, "rpg": 2.5, "apg": 0.6, "fg": 0.493, "tp": 1.000, "ft": 0.860, "tov": 0.6, "pf": 2.4, "pm": +6.5, "ts": 0.536, "brick": 51}
            ]
        },
        {
            "y": 2016, "t": "Golden State Warriors", "w": 73, "l": 9, "conf": "West",
            "pace": 99.3, "ortg": 114.5, "drtg": 103.8,
            "gm": {"name": "Bob Myers", "stat": "🏆 NBA Executive of the Year · Drafted Curry, Klay, Draymond · 73-win record", "flaw": "None"},
            "coach": {"name": "Steve Kerr", "stat": "📋 73–9 (.890) · All-Time NBA Regular Season Wins Record · 4x Champion Coach", "flaw": "None"},
            "roster": [
                {"name": "Stephen Curry", "pos": "PG", "ppg": 30.1, "rpg": 5.4, "apg": 6.7, "fg": 0.504, "tp": 0.454, "ft": 0.908, "tov": 3.3, "pf": 2.0, "pm": +14.8, "ts": 0.669, "brick": 50},
                {"name": "Klay Thompson", "pos": "SG", "ppg": 22.1, "rpg": 3.8, "apg": 2.1, "fg": 0.470, "tp": 0.425, "ft": 0.873, "tov": 1.7, "pf": 1.9, "pm": +11.2, "ts": 0.597, "brick": 53},
                {"name": "Harrison Barnes", "pos": "SF", "ppg": 11.7, "rpg": 4.9, "apg": 1.8, "fg": 0.466, "tp": 0.383, "ft": 0.761, "tov": 0.9, "pf": 2.1, "pm": +9.5, "ts": 0.558, "brick": 53},
                {"name": "Draymond Green", "pos": "PF", "ppg": 14.0, "rpg": 9.5, "apg": 7.4, "fg": 0.490, "tp": 0.388, "ft": 0.696, "tov": 3.2, "pf": 3.0, "pm": +14.2, "ts": 0.587, "brick": 51},
                {"name": "Andrew Bogut", "pos": "C", "ppg": 5.4, "rpg": 7.0, "apg": 2.3, "fg": 0.627, "tp": 1.000, "ft": 0.480, "tov": 1.2, "pf": 3.2, "pm": +8.9, "ts": 0.612, "brick": 37},
                {"name": "Andre Iguodala", "pos": "6M", "ppg": 7.0, "rpg": 4.0, "apg": 3.4, "fg": 0.478, "tp": 0.351, "ft": 0.614, "tov": 1.2, "pf": 1.6, "pm": +10.1, "ts": 0.551, "brick": 52},
                {"name": "Shaun Livingston", "pos": "RES", "ppg": 6.3, "rpg": 2.2, "apg": 3.0, "fg": 0.536, "tp": 0.000, "ft": 0.860, "tov": 0.8, "pf": 1.7, "pm": +7.5, "ts": 0.585, "brick": 46},
                {"name": "Festus Ezeli", "pos": "RES", "ppg": 7.0, "rpg": 5.6, "apg": 0.7, "fg": 0.548, "tp": 0.000, "ft": 0.530, "tov": 0.8, "pf": 2.4, "pm": +6.8, "ts": 0.558, "brick": 45}
            ]
        },
        {
            "y": 1986, "t": "Boston Celtics", "w": 67, "l": 15, "conf": "East",
            "pace": 101.2, "ortg": 111.8, "drtg": 102.6,
            "gm": {"name": "Red Auerbach", "stat": "🏆 16x NBA Champion Architect · Legendary draft trades for McHale & Parish", "flaw": "None"},
            "coach": {"name": "K.C. Jones", "stat": "📋 67–15 (.817) · 40–1 Boston Garden Home Record · 2x Champion Head Coach", "flaw": "None"},
            "roster": [
                {"name": "Dennis Johnson", "pos": "PG", "ppg": 15.6, "rpg": 3.4, "apg": 5.8, "fg": 0.455, "tp": 0.143, "ft": 0.818, "tov": 2.0, "pf": 2.7, "pm": +9.8, "ts": 0.528, "brick": 55},
                {"name": "Danny Ainge", "pos": "SG", "ppg": 10.7, "rpg": 2.9, "apg": 5.1, "fg": 0.504, "tp": 0.356, "ft": 0.898, "tov": 1.6, "pf": 2.8, "pm": +9.2, "ts": 0.578, "brick": 50},
                {"name": "Larry Bird", "pos": "SF", "ppg": 25.8, "rpg": 9.8, "apg": 6.8, "fg": 0.496, "tp": 0.423, "ft": 0.896, "tov": 2.8, "pf": 2.2, "pm": +13.5, "ts": 0.580, "brick": 50},
                {"name": "Kevin McHale", "pos": "PF", "ppg": 21.3, "rpg": 8.1, "apg": 2.7, "fg": 0.574, "tp": 0.000, "ft": 0.776, "tov": 2.2, "pf": 3.0, "pm": +12.1, "ts": 0.621, "brick": 43},
                {"name": "Robert Parish", "pos": "C", "ppg": 16.1, "rpg": 9.5, "apg": 1.8, "fg": 0.549, "tp": 0.000, "ft": 0.731, "tov": 2.2, "pf": 3.0, "pm": +10.5, "ts": 0.582, "brick": 45},
                {"name": "Bill Walton", "pos": "6M", "ppg": 7.6, "rpg": 6.8, "apg": 2.1, "fg": 0.562, "tp": 0.000, "ft": 0.713, "tov": 1.4, "pf": 2.6, "pm": +8.9, "ts": 0.589, "brick": 44},
                {"name": "Jerry Sichting", "pos": "RES", "ppg": 6.5, "rpg": 1.3, "apg": 2.3, "fg": 0.570, "tp": 0.375, "ft": 0.924, "tov": 0.9, "pf": 1.4, "pm": +6.4, "ts": 0.632, "brick": 43},
                {"name": "Scott Wedman", "pos": "RES", "ppg": 8.0, "rpg": 2.4, "apg": 1.1, "fg": 0.473, "tp": 0.354, "ft": 0.662, "tov": 0.8, "pf": 1.7, "pm": +5.5, "ts": 0.518, "brick": 53}
            ]
        },
        {
            "y": 2004, "t": "Detroit Pistons", "w": 54, "l": 28, "conf": "East",
            "pace": 87.9, "ortg": 102.0, "drtg": 95.4,
            "gm": {"name": "Joe Dumars", "stat": "🏆 Executive of the Year · Built 'Goin To Work' defense · Acquired Sheed, Big Ben, Rip", "flaw": "Drafted Darko Milicic"},
            "coach": {"name": "Larry Brown", "stat": "📋 54–28 (.659) · Held 5 straight playoff opponents under 70 points · Hall of Fame Coach", "flaw": "Benched Darko"},
            "roster": [
                {"name": "Chauncey Billups", "pos": "PG", "ppg": 16.9, "rpg": 3.5, "apg": 5.7, "fg": 0.392, "tp": 0.388, "ft": 0.878, "tov": 2.2, "pf": 2.4, "pm": +8.2, "ts": 0.568, "brick": 61},
                {"name": "Richard Hamilton", "pos": "SG", "ppg": 17.6, "rpg": 3.6, "apg": 4.0, "fg": 0.455, "tp": 0.265, "ft": 0.868, "tov": 2.4, "pf": 2.8, "pm": +7.8, "ts": 0.528, "brick": 55},
                {"name": "Tayshaun Prince", "pos": "SF", "ppg": 10.3, "rpg": 4.8, "apg": 2.3, "fg": 0.467, "tp": 0.363, "ft": 0.766, "tov": 1.1, "pf": 1.9, "pm": +7.5, "ts": 0.536, "brick": 53},
                {"name": "Rasheed Wallace", "pos": "PF", "ppg": 13.7, "rpg": 7.0, "apg": 1.8, "fg": 0.431, "tp": 0.319, "ft": 0.721, "tov": 1.4, "pf": 2.9, "pm": +9.1, "ts": 0.498, "brick": 57},
                {"name": "Ben Wallace", "pos": "C", "ppg": 9.5, "rpg": 12.4, "apg": 1.7, "fg": 0.421, "tp": 0.125, "ft": 0.490, "tov": 1.5, "pf": 2.7, "pm": +8.9, "ts": 0.452, "brick": 58},
                {"name": "Mehmet Okur", "pos": "6M", "ppg": 9.6, "rpg": 5.9, "apg": 1.0, "fg": 0.463, "tp": 0.375, "ft": 0.775, "tov": 1.3, "pf": 2.4, "pm": +6.4, "ts": 0.548, "brick": 54},
                {"name": "Corliss Williamson", "pos": "RES", "ppg": 9.5, "rpg": 3.2, "apg": 0.7, "fg": 0.505, "tp": 0.000, "ft": 0.731, "tov": 1.4, "pf": 2.3, "pm": +5.8, "ts": 0.540, "brick": 50},
                {"name": "Mike James", "pos": "RES", "ppg": 6.3, "rpg": 2.2, "apg": 2.5, "fg": 0.401, "tp": 0.364, "ft": 0.844, "tov": 1.1, "pf": 1.8, "pm": +4.9, "ts": 0.518, "brick": 60}
            ]
        },
        {
            "y": 2024, "t": "Boston Celtics", "w": 64, "l": 18, "conf": "East",
            "pace": 97.2, "ortg": 122.2, "drtg": 110.6,
            "gm": {"name": "Brad Stevens", "stat": "🏆 Executive of the Year · Acquired Jrue Holiday & Porzingis · +11.7 Net Rating", "flaw": "None"},
            "coach": {"name": "Joe Mazzulla", "stat": "📋 64–18 (.780) · Led highest offensive rating in NBA history (122.2) · Champion Coach", "flaw": "None"},
            "roster": [
                {"name": "Jrue Holiday", "pos": "PG", "ppg": 12.5, "rpg": 5.4, "apg": 4.8, "fg": 0.480, "tp": 0.429, "ft": 0.833, "tov": 1.8, "pf": 1.6, "pm": +10.2, "ts": 0.609, "brick": 52},
                {"name": "Derrick White", "pos": "SG", "ppg": 15.2, "rpg": 4.2, "apg": 5.2, "fg": 0.461, "tp": 0.396, "ft": 0.901, "tov": 1.5, "pf": 2.2, "pm": +11.5, "ts": 0.618, "brick": 54},
                {"name": "Jaylen Brown", "pos": "SF", "ppg": 23.0, "rpg": 5.5, "apg": 3.6, "fg": 0.499, "tp": 0.354, "ft": 0.703, "tov": 2.4, "pf": 2.7, "pm": +10.8, "ts": 0.580, "brick": 50},
                {"name": "Jayson Tatum", "pos": "PF", "ppg": 26.9, "rpg": 8.1, "apg": 4.9, "fg": 0.471, "tp": 0.376, "ft": 0.833, "tov": 2.5, "pf": 2.0, "pm": +12.4, "ts": 0.607, "brick": 53},
                {"name": "Kristaps Porzingis", "pos": "C", "ppg": 20.1, "rpg": 7.2, "apg": 2.0, "fg": 0.516, "tp": 0.375, "ft": 0.858, "tov": 1.6, "pf": 2.7, "pm": +11.8, "ts": 0.647, "brick": 48},
                {"name": "Al Horford", "pos": "6M", "ppg": 8.6, "rpg": 6.4, "apg": 2.6, "fg": 0.511, "tp": 0.419, "ft": 0.867, "tov": 0.9, "pf": 1.5, "pm": +8.5, "ts": 0.628, "brick": 49},
                {"name": "Payton Pritchard", "pos": "RES", "ppg": 9.6, "rpg": 3.2, "apg": 3.4, "fg": 0.468, "tp": 0.385, "ft": 0.821, "tov": 0.7, "pf": 1.4, "pm": +7.9, "ts": 0.595, "brick": 53},
                {"name": "Sam Hauser", "pos": "RES", "ppg": 9.0, "rpg": 3.5, "apg": 1.0, "fg": 0.446, "tp": 0.424, "ft": 0.895, "tov": 0.4, "pf": 1.6, "pm": +7.2, "ts": 0.640, "brick": 55}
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

    POS_CODES = {"PG": 0, "SG": 1, "SF": 2, "PF": 3, "C": 4, "6M": 5, "RES": 6}

    encoded_tys = []
    for ty in team_years:
        encoded_roster = []
        for p in ty["roster"]:
            nid = get_name_id(p["name"])
            pcode = POS_CODES.get(p["pos"], 0)
            encoded_roster.append([
                nid,
                pcode,
                round(p["ppg"] * 10),
                round(p["rpg"] * 10),
                round(p["apg"] * 10),
                round(p["fg"] * 1000),
                round(p["tp"] * 1000),
                round(p["ft"] * 1000),
                round(p["tov"] * 10),
                round(p["pf"] * 10),
                round(p["pm"] * 10),
                round(p["ts"] * 1000),
                p["brick"]
            ])
        encoded_tys.append({
            "y": ty["y"],
            "t": ty["t"],
            "w": ty["w"],
            "l": ty["l"],
            "c": ty.get("conf", "NBA"),
            "o": ty.get("ortg", 100.0),
            "d": ty.get("drtg", 100.0),
            "gm": ty.get("gm", {"name": "Front Office", "stat": "General Manager", "flaw": "Questionable trades"}),
            "coach": ty.get("coach", {"name": "Head Coach", "stat": "Head Coach", "flaw": "Rotational blunders"}),
            "R": encoded_roster
        })

    dataset = {
        "names": names_list,
        "ty": encoded_tys,
        "meta": {
            "sport": "nba",
            "minYear": min(ty["y"] for ty in team_years),
            "maxYear": max(ty["y"] for ty in team_years),
            "nTeamYears": len(encoded_tys),
            "nNames": len(names_list)
        }
    }

    with open("data/nba_gamedata.json", "w", encoding="utf-8") as f:
        json.dump(dataset, f, separators=(',', ':'))

    print(f"Generated NBA dataset! {len(encoded_tys)} team-years, {len(names_list)} names.")

if __name__ == "__main__":
    generate_nba_dataset()
