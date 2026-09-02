"use strict";

const NHL_POS_LABEL = {0:'C', 1:'LW', 2:'RW', 3:'D', 4:'G', 5:'F'};

const NHL_FWD_SLOTS = [
  { kind:'FWD', code:0, label:'C', name:'Center', starter:true },
  { kind:'FWD', code:1, label:'LW', name:'Left Wing', starter:true },
  { kind:'FWD', code:2, label:'RW', name:'Right Wing', starter:true },
  { kind:'FWD', code:5, label:'F1', name:'Second Line Forward', starter:true },
  { kind:'FWD', code:5, label:'F2', name:'Third Line Forward', starter:true },
  { kind:'FWD', code:5, label:'6F', name:'Grinder / Forward Depth', starter:false }
];

const NHL_DEF_SLOTS = [
  { kind:'DEF', code:3, label:'D1', name:'Top Pairing Defense', starter:true },
  { kind:'DEF', code:3, label:'D2', name:'Second Pairing Defense', starter:true },
  { kind:'DEF', code:3, label:'D3', name:'Third Pairing Defense', starter:false }
];

const NHL_G_SLOTS = [
  { kind:'G', code:4, label:'G', name:'Starting Goaltender', starter:true }
];

const NHL_ROSTER_SLOTS = [...NHL_FWD_SLOTS, ...NHL_DEF_SLOTS, ...NHL_G_SLOTS];

const NHL_FUTILITY_LORE = [
  "The 1974-75 Washington Capitals finished 8–67–5 (.131) with an unfathomable -265 goal differential.",
  "Capitals defenseman Bill Mikkelson posted a -82 plus/minus in 1974-75, the worst single-season mark in NHL history.",
  "Capitals coach Jimmy Anderson: \"I'd rather find out my wife was cheating on me than keep losing games like this.\"",
  "Peter Sidorkiewicz suffered 46 goaltender losses for the 1992-93 Ottawa Senators, an all-time NHL record.",
  "The 1992-93 San Jose Sharks tied the NHL record with 71 regulation losses, including a 17-game losing streak.",
  "The 1992-93 Ottawa Senators won exactly 1 road game all season, finishing 1–40–1 on the road.",
  "In 1980-81, the Winnipeg Jets went 30 consecutive games without a victory (0–23–7), the longest winless skid in NHL history.",
  "The 2016-17 Colorado Avalanche finished with just 48 points, 21 points behind the 29th-place team in the salary cap era.",
  "Michel Belhumeur went 0–24–3 in 35 appearances for the 1974-75 Capitals, never winning a single game.",
  "Patrik Stefan was drafted #1 overall by the expansion Thrashers in 1999, ahead of Daniel and Henrik Sedin."
];

const NHL_SHOWDOWN_BENCHMARKS = {
  caps75: {
    name: '1975 Washington Capitals',
    year: 1975,
    rec: '8–67–5 (21 pts)',
    gfg: 2.26,
    gag: 5.58,
    desc: 'The gold standard of hockey futility. Surrendered 446 goals in 80 games.',
    lineup: [
      { name:'Tommy Williams', pos:'C', stat:'22 G, 36 A, 58 PTS, -45' },
      { name:'Denis Dupere', pos:'LW', stat:'20 G, 15 A, 35 PTS, -36' },
      { name:'Stan Gilbertson', pos:'RW', stat:'18 G, 15 A, 33 PTS, -38' },
      { name:'Yvon Labre', pos:'D', stat:'3 G, 24 A, 27 PTS, -54, 182 PIM' },
      { name:'Bill Mikkelson', pos:'D', stat:'3 G, 8 A, 11 PTS, -82 (Worst in NHL history)' },
      { name:'Nelson Pyatt', pos:'F', stat:'6 G, 5 A, 11 PTS, -26' },
      { name:'Ron Low', pos:'G', stat:'8–36–2, 5.45 GAA, .855 SV%' },
      { name:'Michel Belhumeur', pos:'G', stat:'0–24–3, 5.36 GAA, .860 SV%' }
    ]
  },
  sharks93: {
    name: '1993 San Jose Sharks',
    year: 1993,
    rec: '11–71–2 (24 pts)',
    gfg: 2.60,
    gag: 4.93,
    desc: 'Lost 71 games and suffered a 17-game losing streak at the Cow Palace.',
    lineup: [
      { name:'Kelly Kisio', pos:'C', stat:'26 G, 52 A, 78 PTS, -43' },
      { name:'Johan Garpenlov', pos:'LW', stat:'22 G, 44 A, 66 PTS, -28' },
      { name:'Rob Gaudreau', pos:'RW', stat:'23 G, 20 A, 43 PTS, -30' },
      { name:'Doug Wilson', pos:'D', stat:'3 G, 17 A, 20 PTS, -42' },
      { name:'Neil Wilkinson', pos:'D', stat:'1 G, 7 A, 8 PTS, -45, 107 PIM' },
      { name:'Robin Bawa', pos:'F', stat:'5 G, 0 A, 5 PTS, -18' },
      { name:'Jeff Hackett', pos:'G', stat:'2–30–1, 5.28 GAA, .856 SV%' },
      { name:'Arturs Irbe', pos:'G', stat:'7–20–0, 4.11 GAA, .886 SV%' }
    ]
  },
  sens93: {
    name: '1993 Ottawa Senators',
    year: 1993,
    rec: '10–70–4 (24 pts)',
    gfg: 2.40,
    gag: 4.70,
    desc: 'Posted a 1–40–1 road record and dropped 38 consecutive road games.',
    lineup: [
      { name:'Jamie Baker', pos:'C', stat:'9 G, 10 A, 19 PTS, -38' },
      { name:'Sylvain Turgeon', pos:'LW', stat:'25 G, 18 A, 43 PTS, -39' },
      { name:'Bob Kudelski', pos:'RW', stat:'21 G, 14 A, 35 PTS, -35' },
      { name:'Norm Maciver', pos:'D', stat:'17 G, 46 A, 63 PTS, -46' },
      { name:'Brad Shaw', pos:'D', stat:'7 G, 16 A, 23 PTS, -49' },
      { name:'Darcy Loewen', pos:'F', stat:'4 G, 5 A, 9 PTS, -30' },
      { name:'Peter Sidorkiewicz', pos:'G', stat:'8–46–3, 4.43 GAA, .856 SV%' },
      { name:'Daniel Berthiaume', pos:'G', stat:'2–17–1, 4.54 GAA, .871 SV%' }
    ]
  },
  habs77: {
    name: '1977 Montreal Canadiens',
    year: 1977,
    rec: '60–8–12 (132 pts)',
    gfg: 4.84,
    gag: 2.14,
    desc: 'The greatest team in hockey history. Scotty Bowman, Guy Lafleur, Ken Dryden.',
    lineup: [
      { name:'Jacques Lemaire', pos:'C', stat:'34 G, 41 A, 75 PTS, +70' },
      { name:'Steve Shutt', pos:'LW', stat:'60 G, 45 A, 105 PTS, +88' },
      { name:'Guy Lafleur', pos:'RW', stat:'56 G, 80 A, 136 PTS, +89' },
      { name:'Larry Robinson', pos:'D', stat:'19 G, 66 A, 85 PTS, +120 (NHL Record)' },
      { name:'Guy Lapointe', pos:'D', stat:'25 G, 51 A, 76 PTS, +69' },
      { name:'Bob Gainey', pos:'F', stat:'14 G, 19 A, 33 PTS, +28, Selke Winner' },
      { name:'Ken Dryden', pos:'G', stat:'41–6–8, 2.14 GAA, .920 SV%, Vezina' },
      { name:'Michel Larocque', pos:'G', stat:'19–2–4, 2.09 GAA, .922 SV%' }
    ]
  },
  oilers84: {
    name: '1984 Edmonton Oilers',
    year: 1984,
    rec: '57–18–5 (119 pts)',
    gfg: 5.58,
    gag: 3.93,
    desc: 'Wayne Gretzky scored 205 points as Edmonton tallied 446 goals in 80 games.',
    lineup: [
      { name:'Wayne Gretzky', pos:'C', stat:'87 G, 118 A, 205 PTS, +76' },
      { name:'Mark Messier', pos:'LW', stat:'37 G, 64 A, 101 PTS, +40' },
      { name:'Jari Kurri', pos:'RW', stat:'52 G, 61 A, 113 PTS, +38' },
      { name:'Paul Coffey', pos:'D', stat:'40 G, 86 A, 126 PTS, +52' },
      { name:'Charlie Huddy', pos:'D', stat:'8 G, 34 A, 42 PTS, +62' },
      { name:'Glenn Anderson', pos:'RW', stat:'54 G, 45 A, 99 PTS, +25' },
      { name:'Grant Fuhr', pos:'G', stat:'30–10–4, 3.91 GAA, .883 SV%' },
      { name:'Andy Moog', pos:'G', stat:'27–8–1, 3.77 GAA, .882 SV%' }
    ]
  }
};

// NHL 82-Game Season Simulation Engine
function simulateNHLSeason(draftState) {
  const allSlots = [...(draftState.lineup.FWD || []), ...(draftState.lineup.DEF || []), ...(draftState.lineup.G || []), ...(draftState.lineup.H || [])];
  const players = allSlots.map(s => s.player).filter(Boolean);
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  // Extract goaltenders
  const g1Slot = allSlots.find(s => s.code === 4 && s.player);
  const g1 = g1Slot ? g1Slot.player : null;
  const g1Gaa = g1 ? (g1.p[6] || 400) / 100 : 4.50;
  const g1Sv = g1 ? (g1.p[7] || 870) / 1000 : 0.870;

  // Extract skater offensive points and plus/minus
  const skaters = allSlots.filter(s => s.code !== 4 && s.player);
  let totalPts = 0;
  let totalPm = 0;
  skaters.forEach(s => {
    totalPts += (s.player.p[4] || 25);
    totalPm += (s.player.p[5] || -30);
  });

  // Front office / Coaching tactical modifiers
  let staffGfMod = 0;
  let staffGaMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 12) {
    staffGfMod -= 0.30;
    staffGaMod += 0.45;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 12) {
    staffGfMod -= 0.20;
  }

  // Calculate Goals For Per Game (GF/G) - NHL baseline ~3.00
  const gfg = Math.max(1.50, Math.min(4.90, 3.00 + (totalPts - 240) * 0.005 + staffGfMod));

  // Calculate Goals Against Per Game (GA/G) - NHL baseline ~3.00
  const gag = Math.max(2.10, Math.min(5.80, 3.00 + (g1Gaa - 3.00) * 0.70 - (g1Sv - 0.900) * 8.0 - totalPm * 0.004 + staffGaMod));

  const goalDiff = (gfg - gag) * 82;

  // Pythagorean expectation for hockey (exp = 2.05)
  const exp = 2.05;
  const winPct = Math.pow(gfg, exp) / (Math.pow(gfg, exp) + Math.pow(gag, exp));
  let wins = Math.round(winPct * 82);
  wins = Math.max(0, Math.min(82, wins));
  
  // Regulation losses vs Overtime losses
  const otl = Math.min(15, Math.max(2, Math.round((82 - wins) * 0.12)));
  const regLosses = 82 - wins - otl;
  const points = (wins * 2) + otl;

  // Month breakdown (82 games across 6 months)
  const months = [
    { name:'October / November', g:22, pct:0.27 },
    { name:'December', g:14, pct:0.17 },
    { name:'January', g:14, pct:0.17 },
    { name:'February', g:11, pct:0.13 },
    { name:'March', g:15, pct:0.18 },
    { name:'April', g:6, pct:0.08 }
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
    losses: regLosses,
    otl,
    points,
    gfg: gfg.toFixed(2),
    gag: gag.toFixed(2),
    gf: Math.round(gfg * 82),
    ga: Math.round(gag * 82),
    goalDiff: Math.round(goalDiff),
    gaa: g1Gaa.toFixed(2),
    svPct: (g1Sv * 100).toFixed(1),
    months: monthResults
  };
}
