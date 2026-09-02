"use strict";

const WSOCCER_POS_LABEL = {0:'GK', 1:'CB', 2:'LB', 3:'RB', 4:'CM', 5:'LM', 6:'RM', 7:'ST', 8:'W'};

const WSOCCER_ROSTER_SLOTS = [
  { kind:'H', code:0, label:'GK', name:'Goalkeeper', starter:true },
  { kind:'H', code:1, label:'CB1', name:'Center-Back 1', starter:true },
  { kind:'H', code:1, label:'CB2', name:'Center-Back 2', starter:true },
  { kind:'H', code:2, label:'LB', name:'Left-Back', starter:true },
  { kind:'H', code:3, label:'RB', name:'Right-Back', starter:true },
  { kind:'H', code:4, label:'CM1', name:'Central Midfielder 1', starter:true },
  { kind:'H', code:4, label:'CM2', name:'Central Midfielder 2', starter:true },
  { kind:'H', code:5, label:'LM', name:'Left Midfielder', starter:true },
  { kind:'H', code:6, label:'RM', name:'Right Midfielder', starter:true },
  { kind:'H', code:7, label:'ST1', name:'Centre-Forward 1', starter:true },
  { kind:'H', code:7, label:'ST2', name:'Centre-Forward 2', starter:true },
  { kind:'H', code:8, label:'W', name:'Winger / Impact Sub', starter:false }
];

const WSOCCER_FUTILITY_LORE = [
  "In 2018, Sky Blue FC opened the NWSL season with a 23-game winless streak (0–6–17) before winning their season finale.",
  "In 2022, NJ/NY Gotham FC suffered a 13-game losing streak, the longest losing run in NWSL history.",
  "Kansas City NWSL scored only 15 goals across 24 games in 2021, being shut out in 12 separate matches.",
  "Kailen Sheridan faced a league-record 108 saves for Sky Blue FC in 2018 while conceding 52 goals.",
  "In 2018–19, Yeovil Town Ladies finished with 7 points in the FA WSL after a 10-point insolvency deduction.",
  "Bristol City Women conceded 72 goals in 22 matches in 2023–24, an average of 3.27 goals against per 90."
];

const WSOCCER_SHOWDOWN_BENCHMARKS = {
  skyblue18: {
    name: '2018 Sky Blue FC',
    year: 2018,
    rec: '1–6–17 (9 pts)',
    gfg: 0.88,
    gag: 2.17,
    desc: 'Suffered a 23-game winless drought to open the campaign with 52 goals conceded.',
    lineup: [
      { name:'Kailen Sheridan', pos:'GK', stat:'108 saves, 52 goals against' },
      { name:'Christie Pearce Rampone', pos:'CB', stat:'15 apps, battled injuries' },
      { name:'Erica Skroski', pos:'CB', stat:'22 apps, 52 team goals against' },
      { name:'Christina Gibbons', pos:'LB', stat:'20 apps under heavy pressure' },
      { name:'Amandine Pierre-Louis', pos:'RB', stat:'14 apps on backline' },
      { name:'Carli Lloyd', pos:'CM', stat:'4 goals in 18 apps during slump' },
      { name:'Sarah Killion', pos:'CM', stat:'Played every single minute' },
      { name:'Raquel Rodriguez', pos:'RM', stat:'Starved of attacking service' },
      { name:'Madison Tiernan', pos:'LM', stat:'17 apps, 1 goal' },
      { name:'Savannah McCaskill', pos:'ST', stat:'3 goals, 3 assists as rookie' },
      { name:'Shea Groom', pos:'ST', stat:'2 goals, 2 assists in 21 apps' },
      { name:'Janine Beckie', pos:'W', stat:'Transferred midseason to Man City' }
    ]
  },
  gotham22: {
    name: '2022 NJ/NY Gotham FC',
    year: 2022,
    rec: '4–1–17 (13 pts)',
    gfg: 0.73,
    gag: 2.09,
    desc: 'Set NWSL record with 13 straight losses, scoring just 16 goals across 22 games.',
    lineup: [
      { name:'Ashlyn Harris', pos:'GK', stat:'36 GA in 17 starts' },
      { name:'Ali Krieger', pos:'CB', stat:'19 apps through 13-game skid' },
      { name:'Estelle Johnson', pos:'CB', stat:'16 apps, 46 team goals against' },
      { name:'Imani Dorsey', pos:'LB', stat:'Converted to outside back' },
      { name:'Caprice Dydasco', pos:'RB', stat:'Traded mid-season' },
      { name:'McCall Zerboni', pos:'CM', stat:'6 yellow cards, 1 red card' },
      { name:'Jennifer Cudjoe', pos:'CM', stat:'14 apps, high turnover rate' },
      { name:'Nahomi Kawasumi', pos:'RM', stat:'19 apps, 1 goal' },
      { name:'Kristie Mewis', pos:'LM', stat:'2 goals, 3 assists' },
      { name:'Midge Purce', pos:'ST', stat:'3 goals on 42 shots (7.1% conv)' },
      { name:'Ifeoma Onumonu', pos:'ST', stat:'Scoreless in 12 consecutive games' },
      { name:'Paige Monaghan', pos:'W', stat:'22 apps, 3 goals' }
    ]
  },
  courage18: {
    name: '2018 NC Courage (Double)',
    year: 2018,
    rec: '17–6–1 (57 pts)',
    gfg: 2.21,
    gag: 0.71,
    desc: 'The dominant NWSL benchmark. Shield, Championship, +36 goal differential.',
    lineup: [
      { name:'Katelyn Rowland', pos:'GK', stat:'8 clean sheets, 17 GA in 19 apps' },
      { name:'Abby Erceg', pos:'CB', stat:'NWSL Defender of the Year' },
      { name:'Abby Dahlkemper', pos:'CB', stat:'Precision distribution center-back' },
      { name:'Jaelene Daniels', pos:'LB', stat:'2 goals, 3 assists on left flank' },
      { name:'Merritt Mathias', pos:'RB', stat:'3 goals, 4 assists attacking fullback' },
      { name:'Sam Mewis', pos:'CM', stat:'Tower of Power midfield anchor' },
      { name:'Debinha', pos:'RM', stat:'8 goals, Championship Game MVP' },
      { name:'Crystal Dunn', pos:'LM', stat:'8 goals, 7 assists from wing' },
      { name:'Lynn Williams', pos:'ST', stat:'14 goals, electric pressing striker' },
      { name:'Jessica McDonald', pos:'ST', stat:'7 goals, 8 assists, Championship MVP' },
      { name:'Denise O\'Sullivan', pos:'CM', stat:'Midfield tempo orchestrator' },
      { name:'Kristen Hamilton', pos:'W', stat:'3 goals in 21 appearances' }
    ]
  }
};

// 24-Match Women's Soccer Simulation Engine
function simulateWSoccerSeason(draftState) {
  const players = draftState.lineup.H ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  const gkSlot = draftState.lineup.H.find(s => s.code === 0 && s.player);
  const gk = gkSlot ? gkSlot.player : null;
  const gkGa = gk ? (gk.p[5] || 38) : 40;
  const gkCs = gk ? (gk.p[6] || 1) : 1;

  let totalGoals = 0;
  players.forEach(s => {
    if (s.p[1] >= 4) {
      totalGoals += (s.p[2] || 0);
    }
  });

  let modGf = 0;
  let modGa = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 3) {
    modGf -= 0.15;
    modGa += 0.25;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 3) {
    modGa += 0.20;
  }

  const gfm = Math.max(0.40, Math.min(2.70, 0.65 + (totalGoals * 0.025) + modGf));
  const gam = Math.max(0.55, Math.min(3.10, 1.30 + (gkGa * 0.02) - (gkCs * 0.05) + modGa));

  const totalGf = Math.round(gfm * 24);
  const totalGa = Math.round(gam * 24);
  const goalDiff = totalGf - totalGa;

  const exp = 1.95;
  const rawWinProb = Math.pow(gfm, exp) / (Math.pow(gfm, exp) + Math.pow(gam, exp));
  const drawProb = Math.max(0.12, 0.26 - Math.abs(rawWinProb - 0.5) * 0.22);
  const winProb = Math.max(0.02, rawWinProb * (1 - drawProb));

  let wins = Math.round(winProb * 24);
  let draws = Math.round(drawProb * 24);
  if (wins + draws > 24) draws = 24 - wins;
  let losses = 24 - wins - draws;

  const points = (wins * 3) + draws;

  const stages = [
    { name:'Spring Kickoff (April – May)', g:7, pct:0.29 },
    { name:'Midsummer Slump (June – July)', g:8, pct:0.33 },
    { name:'Late Summer Skid (August)', g:5, pct:0.21 },
    { name:'Autumn Finale (September – Oct)', g:4, pct:0.17 }
  ];

  let remW = wins;
  let remD = draws;
  const stageResults = stages.map((st, idx) => {
    let sW, sD;
    if (idx === stages.length - 1) {
      sW = remW;
      sD = remD;
    } else {
      sW = Math.min(remW, Math.round(wins * st.pct));
      sD = Math.min(remD, Math.round(draws * st.pct));
      remW -= sW;
      remD -= sD;
    }
    const sL = st.g - sW - sD;
    return { name: st.name, games: st.g, w: sW, d: sD, l: Math.max(0, sL) };
  });

  return {
    wins,
    draws,
    losses,
    points,
    gfm: gfm.toFixed(2),
    gam: gam.toFixed(2),
    gf: totalGf,
    ga: totalGa,
    goalDiff,
    cleanSheets: gkCs,
    stages: stageResults,
    months: stageResults
  };
}
