"use strict";

const MLB_POS_LABEL = {0:'C',1:'1B',2:'2B',3:'3B',4:'SS',5:'OF'};
const MLB_HIT_SLOTS = [
  {kind:'H',code:0,label:'C'},
  {kind:'H',code:1,label:'1B'},
  {kind:'H',code:2,label:'2B'},
  {kind:'H',code:3,label:'3B'},
  {kind:'H',code:4,label:'SS'},
  {kind:'H',code:5,label:'LF'},
  {kind:'H',code:5,label:'CF'},
  {kind:'H',code:5,label:'RF'}
];
const MLB_PIT_SLOTS = [
  {kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},
  {kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},
  {kind:'P',code:'RP',label:'RP'},{kind:'P',code:'RP',label:'RP'},
  {kind:'P',code:'CL',label:'CL'}
];
const MLB_ROLE_TAG = {0:'SP',1:'RP',2:'CL'};

const MLB_FUTILITY_LORE = [
  "In 1899, the Cleveland Spiders lost 101 road games and had to pay visiting teams just to show up.",
  "Casey Stengel on the 1962 Mets: \"Can't anybody here play this game?\"",
  "Bob Uecker once remarked: 'I knew when my career was over. In 1965 my baseball card came out with no picture.'",
  "Mario Mendoza batted .198 in 1979, cementing the '.200 Mendoza Line' as baseball's benchmark of futility.",
  "In 2024, the Chicago White Sox set the modern AL record with 121 losses, including a 21-game skid.",
  "Bill Bergen played 11 MLB seasons as a catcher (1901–1911) with a career .170 batting average.",
  "John Gochnaur committed 98 errors at shortstop for the 1903 Cleveland Naps while batting .185.",
  "Anthony Young lost 27 consecutive pitching decisions for the Mets between 1992 and 1993.",
  "Marv Throneberry once hit a triple for the 1962 Mets, but was called out for missing both 1st and 2nd base.",
  "In 2019, Chris Davis endured an 0-for-54 hitless streak, the longest cold snap for a position player in MLB history.",
  "The 1916 Philadelphia Athletics finished 36–117, 40 games out of 7th place.",
  "Bob Buhl went 0-for-70 at the plate in 1962, setting the all-time mark for pitcher batting futility.",
  "The 1899 Spiders' owners transferred their best players (including Cy Young) to their other team in St. Louis.",
  "The 1935 Boston Braves went 38–115 despite having a 40-year-old Babe Ruth on the roster for 28 games."
];

const MLB_SHOWDOWN_BENCHMARKS = {
  spiders: {
    name: '1899 Cleveland Spiders',
    year: 1899,
    rec: '20–134',
    rsg: 3.4,
    rag: 8.1,
    desc: 'The gold standard of baseball catastrophe. Dropped 101 road games.',
    lineup: [
      { name:'Sport McAllister', pos:'C', stat:'.239 AVG, 14 E' },
      { name:'Tommy Tucker', pos:'1B', stat:'.249 AVG, 1 HR' },
      { name:'Joe Quinn', pos:'2B', stat:'.286 AVG, 53 E' },
      { name:'Suter Sullivan', pos:'3B', stat:'.192 AVG, 39 E' },
      { name:'Harry Lochhead', pos:'SS', stat:'.238 AVG, 72 E' },
      { name:'Dick Harley', pos:'LF', stat:'.251 AVG, 21 SB' },
      { name:'Tommy Dowd', pos:'CF', stat:'.278 AVG, 82 R' },
      { name:'Lave Cross', pos:'RF', stat:'.235 AVG, 12 2B' }
    ],
    pitcher: { name:'Jim Hughey', pos:'SP', stat:'4–30, 5.41 ERA' }
  },
  mets: {
    name: '1962 New York Mets',
    year: 1962,
    rec: '40–120',
    rsg: 3.8,
    rag: 6.0,
    desc: "Casey Stengel's inaugural lovable losers. 120 losses and 210 errors.",
    lineup: [
      { name:'Choo-Choo Coleman', pos:'C', stat:'.250 AVG, 6 HR' },
      { name:'Marv Throneberry', pos:'1B', stat:'.244 AVG, 16 HR, 17 E' },
      { name:'Charlie Neal', pos:'2B', stat:'.260 AVG, 11 HR' },
      { name:'Felix Mantilla', pos:'3B', stat:'.275 AVG, 11 HR' },
      { name:'Elio Chacon', pos:'SS', stat:'.236 AVG, 19 E' },
      { name:'Frank Thomas', pos:'LF', stat:'.266 AVG, 34 HR' },
      { name:'Richie Ashburn', pos:'CF', stat:'.306 AVG, 7 HR' },
      { name:'Jim Hickman', pos:'RF', stat:'.197 AVG, 13 HR' }
    ],
    pitcher: { name:'Roger Craig', pos:'SP', stat:'10–24, 4.51 ERA' }
  },
  tigers: {
    name: '2003 Detroit Tigers',
    year: 2003,
    rec: '43–119',
    rsg: 3.6,
    rag: 5.9,
    desc: "Alan Trammell's rebuilding year. Escaped 120 losses on the final day.",
    lineup: [
      { name:'Brandon Inge', pos:'C', stat:'.203 AVG, 8 HR' },
      { name:'Carlos Pena', pos:'1B', stat:'.248 AVG, 18 HR' },
      { name:'Warren Morris', pos:'2B', stat:'.272 AVG, 6 HR' },
      { name:'Dean Palmer', pos:'3B', stat:'.140 AVG, 0 HR' },
      { name:'Ramon Santiago', pos:'SS', stat:'.225 AVG, 2 HR' },
      { name:'Craig Monroe', pos:'LF', stat:'.240 AVG, 23 HR' },
      { name:'Alex Sanchez', pos:'CF', stat:'.289 AVG, 44 SB' },
      { name:'Bobby Higginson', pos:'RF', stat:'.235 AVG, 14 HR' }
    ],
    pitcher: { name:'Mike Maroth', pos:'SP', stat:'9–21, 5.73 ERA' }
  },
  whitesox: {
    name: '2024 Chicago White Sox',
    year: 2024,
    rec: '41–121',
    rsg: 3.1,
    rag: 5.1,
    desc: 'The modern futility record. 21-game losing skid and 121 losses.',
    lineup: [
      { name:'Korey Lee', pos:'C', stat:'.211 AVG, 12 HR' },
      { name:'Andrew Vaughn', pos:'1B', stat:'.246 AVG, 19 HR' },
      { name:'Nicky Lopez', pos:'2B', stat:'.241 AVG, 1 HR' },
      { name:'Lenyn Sosa', pos:'3B', stat:'.254 AVG, 8 HR' },
      { name:'Paul DeJong', pos:'SS', stat:'.228 AVG, 18 HR' },
      { name:'Andrew Benintendi', pos:'LF', stat:'.229 AVG, 20 HR' },
      { name:'Luis Robert Jr.', pos:'CF', stat:'.224 AVG, 14 HR' },
      { name:'Gavin Sheets', pos:'RF', stat:'.233 AVG, 10 HR' }
    ],
    pitcher: { name:'Chris Flexen', pos:'SP', stat:'3–15, 4.95 ERA' }
  },
  yankees: {
    name: '1927 NY Yankees',
    year: 1927,
    rec: '110–44',
    rsg: 6.3,
    rag: 3.2,
    desc: "Murderers' Row. Ruth (60 HR) and Gehrig (47 HR). Lethal mismatch!",
    lineup: [
      { name:'Pat Collins', pos:'C', stat:'.275 AVG, 7 HR' },
      { name:'Lou Gehrig', pos:'1B', stat:'.373 AVG, 47 HR, 173 RBI' },
      { name:'Tony Lazzeri', pos:'2B', stat:'.309 AVG, 18 HR, 102 RBI' },
      { name:'Joe Dugan', pos:'3B', stat:'.269 AVG, 2 HR' },
      { name:'Mark Koenig', pos:'SS', stat:'.285 AVG, 3 HR' },
      { name:'Babe Ruth', pos:'LF', stat:'.356 AVG, 60 HR, 165 RBI' },
      { name:'Earle Combs', pos:'CF', stat:'.356 AVG, 231 H, 137 R' },
      { name:'Bob Meusel', pos:'RF', stat:'.337 AVG, 8 HR, 103 RBI' }
    ],
    pitcher: { name:'Waite Hoyt', pos:'SP', stat:'22–7, 2.63 ERA' }
  }
};

// Authentic MLB Historical GM and Manager generator / lookup
function getMLBStaffForTeam(teamYear) {
  const y = teamYear.y;
  const t = teamYear.t;
  const key = `${y}_${t}`;

  const SPECIFIC_STAFF = {
    '1899_Cleveland Spiders': {
      gm: { name: 'Frank & Stanley Robison', stat: '📉 Owners/GMs who stripped team and shipped Cy Young & stars to St. Louis', flaw: 'Orchestrated the 20–134 Spiders fire sale' },
      coach: { name: 'Lave Cross / Joe Quinn', stat: '📋 20–134 (.130) · 101 Road Losses · 162 total unearned runs allowed', flaw: 'Used non-pitchers on the mound' }
    },
    '1962_New York Mets': {
      gm: { name: 'George Weiss', stat: '📉 Expansion GM who assembled 40–120 squad with 210 team errors', flaw: 'Drafted aging past-their-prime veterans' },
      coach: { name: 'Casey Stengel', stat: "📋 40–120 (.250) · \"Can't anybody here play this game?\" · 210 team errors", flaw: 'Nap time in the dugout' }
    },
    '2003_Detroit Tigers': {
      gm: { name: 'Dave Dombrowski', stat: '📉 Roster stripped for rebuild; team went 43–119 and escaped 120 on Game 162', flaw: 'Traded all veterans for low-A prospects' },
      coach: { name: 'Alan Trammell', stat: '📋 43–119 (.265) · Suffered 11-game and 9-game losing skids', flaw: 'Young lineup with .240 team batting average' }
    },
    '2024_Chicago White Sox': {
      gm: { name: 'Chris Getz', stat: '📉 Modern AL record 121 losses · 21-game losing streak · Traded Cease & Fedde', flaw: 'Historically inept offensive assembly' },
      coach: { name: 'Pedro Grifol', stat: '📋 28–89 (.239) before firing · 21-game losing skid · Blew 38 multi-run leads', flaw: 'Worst bullpen hook timing in MLB' }
    },
    '1916_Philadelphia Athletics': {
      gm: { name: 'Connie Mack', stat: '📉 Owner/GM sold off legendary $100,000 infield for cash; finished 36–117 (40 GB of 7th)', flaw: 'Liquidated championship core for gate money' },
      coach: { name: 'Connie Mack', stat: '📋 36–117 (.235) · 40 games out of 7th place · Allowed 773 runs', flaw: 'Wore suit in dugout while losing 117 games' }
    },
    '1935_Boston Braves': {
      gm: { name: 'Bob Quinn', stat: '📉 Signed 40-year-old Babe Ruth (.181 AVG) to sell tickets; 38–115 catastrophe', flaw: 'Publicity stunt roster construction' },
      coach: { name: 'Bill McKechnie', stat: '📋 38–115 (.248) · Team hit .237 with only 36 home runs all year', flaw: "Couldn't generate runs" }
    },
    '1927_New York Yankees': {
      gm: { name: 'Ed Barrow', stat: "🏆 Hall of Fame GM · Built Murderers' Row and Yankees Dynasty", flaw: 'None' },
      coach: { name: 'Miller Huggins', stat: '📋 110–44 (.714) · 6x AL Pennant & 3x World Series Champion', flaw: 'None' }
    },
    '1988_Baltimore Orioles': {
      gm: { name: 'Roland Hemond', stat: '📉 0–21 start to season · Worst opening losing streak in MLB history', flaw: 'Overrated minor league pitching staff' },
      coach: { name: 'Frank Robinson', stat: '📋 Took over team at 0–6, lost next 15 straight to hit 0–21', flaw: 'Unable to stop the 21-game bleeding' }
    },
    '2004_Arizona Diamondbacks': {
      gm: { name: 'Joe Garagiola Jr.', stat: '📉 51–111 (.315) · World Series to 111-loss collapse in 3 seasons', flaw: 'Aging contracts and blown trades' },
      coach: { name: 'Al Pedrique / Bob Brenly', stat: '📋 51–111 (.315) · Finished 42 games back in NL West', flaw: 'Rotational implosion' }
    },
    '2018_Baltimore Orioles': {
      gm: { name: 'Dan Duquette', stat: '📉 47–115 (.290) · Chris Davis hit .168 · Traded Manny Machado & bullpen', flaw: 'Massive contracts to slumping sluggers' },
      coach: { name: 'Buck Showalter', stat: '📋 47–115 (.290) · 61 games back of Red Sox · -270 run differential', flaw: 'Misallocated bullpen innings' }
    },
    '2019_Detroit Tigers': {
      gm: { name: 'Al Avila', stat: '📉 47–114 (.292) · 22–59 home record · Worst team ERA in American League', flaw: 'Traded stars for minimal prospect return' },
      coach: { name: 'Ron Gardenhire', stat: '📋 47–114 (.292) · Suffered separate 9-game and 8-game slides', flaw: 'Defense allowed 115 unearned runs' }
    }
  };

  if (SPECIFIC_STAFF[key]) return SPECIFIC_STAFF[key];

  // Algorithmic authentic generator for other historical MLB teams
  const winPct = teamYear.w / ((teamYear.w + teamYear.l) || 162);
  const isHorrendous = winPct <= 0.35;
  const isDominant = winPct >= 0.60;

  const gmTitle = isDominant ? '🏆 Pennant Architect' : (isHorrendous ? '📉 Front Office Disaster' : '📊 General Manager');
  const coachTitle = isDominant ? '🏆 Championship Field Manager' : (isHorrendous ? '📋 100+ Loss Field Manager' : '📋 Field Manager');

  const gmName = `${t} Front Office`;
  const coachName = `Manager (${t})`;

  return {
    gm: {
      name: gmName,
      stat: isHorrendous ? `📉 Assembled ${teamYear.w}–${teamYear.l} roster with .${Math.round(winPct*1000)} win percentage` : `${gmTitle} · ${teamYear.w}–${teamYear.l}`,
      flaw: isHorrendous ? 'Costly trades and blown draft selections' : 'Standard baseball roster moves'
    },
    coach: {
      name: coachName,
      stat: `${coachTitle} · ${teamYear.w}–${teamYear.l} (.${Math.round(winPct*1000)})`,
      flaw: isHorrendous ? 'Questionable bullpen hooks & defensive miscues' : 'Standard managerial decisions'
    }
  };
}

// MLB Season Simulation Engine
function simulateMLBSeason(draftState) {
  const hitPls = (draftState.lineup.H || []).map(s => s.player).filter(Boolean);
  const pitPls = (draftState.lineup.P || []).map(s => s.player).filter(Boolean);
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const mgrPl = draftState.lineup.MGR && draftState.lineup.MGR[0] ? draftState.lineup.MGR[0].player : null;

  let teamOpsSum = 0;
  let totalPA = 0;
  hitPls.forEach(p => {
    const rawOps = p.p[1] / 1000;
    const pa = Math.max(150, p.p[2] || 350);
    teamOpsSum += rawOps * pa;
    totalPA += pa;
  });
  let avgOps = totalPA > 0 ? teamOpsSum / totalPA : 0.650;

  // Front office / Manager modifier
  if (gmPl && gmPl.src && gmPl.src.w <= 45) {
    avgOps -= 0.008; // GM dysfunction reduces team offense
  }
  if (mgrPl && mgrPl.src && mgrPl.src.w <= 45) {
    avgOps -= 0.008; // Inept manager reduces situational hitting
  }

  // Runs Scored Per Game
  const rsg = Math.max(1.8, Math.min(6.5, (avgOps - 0.700) * 6.5 + 4.2));

  // Pitching calculation
  const sps = pitPls.filter(p => p.p[0] === 0);
  const rps = pitPls.filter(p => p.p[0] !== 0);

  let spEraSum = 0;
  let spIPSum = 0;
  sps.forEach(p => {
    const era = p.p[1] / 100;
    const ip = Math.max(80, p.p[2] || 120);
    spEraSum += era * ip;
    spIPSum += ip;
  });
  const avgSpEra = spIPSum > 0 ? spEraSum / spIPSum : 4.80;

  let rpEraSum = 0;
  let rpIPSum = 0;
  rps.forEach(p => {
    const era = p.p[1] / 100;
    const ip = Math.max(30, p.p[2] || 50);
    rpEraSum += era * ip;
    rpIPSum += ip;
  });
  const avgRpEra = rpIPSum > 0 ? rpEraSum / rpIPSum : 5.10;

  let compositeEra = avgSpEra * 0.65 + avgRpEra * 0.35;
  if (mgrPl && mgrPl.src && mgrPl.src.w <= 45) {
    compositeEra += 0.25; // Manager bullpen mismanagement adds extra runs
  }

  // Runs Allowed Per Game
  const rag = Math.max(2.5, Math.min(9.5, compositeEra * 1.05));

  // Pythagorean win expectation for 162 games
  const exp = 1.83;
  const num = Math.pow(rsg, exp);
  const den = num + Math.pow(rag, exp);
  const winPct = num / den;

  let wins = Math.round(winPct * 162);
  wins = Math.max(0, Math.min(162, wins));
  const losses = 162 - wins;

  // Breakdown months
  const months = [
    { name:'April', g:26, pct:0.16 },
    { name:'May', g:28, pct:0.17 },
    { name:'June', g:27, pct:0.17 },
    { name:'July', g:25, pct:0.15 },
    { name:'August', g:28, pct:0.17 },
    { name:'Sept/Oct', g:28, pct:0.18 }
  ];

  let remainingWins = wins;
  const monthResults = months.map((m, idx) => {
    let mW;
    if (idx === months.length - 1) {
      mW = remainingWins;
    } else {
      mW = Math.round(wins * m.pct);
      mW = Math.min(remainingWins, Math.max(0, mW));
      remainingWins -= mW;
    }
    const mL = m.g - mW;
    return { name: m.name, games: m.g, w: mW, l: mL };
  });

  return {
    wins,
    losses,
    rsg: rsg.toFixed(2),
    rag: rag.toFixed(2),
    avgOps: avgOps.toFixed(3),
    compositeEra: compositeEra.toFixed(2),
    months: monthResults
  };
}
