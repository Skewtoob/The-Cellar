"use strict";

const WNBA_POS_LABEL = {0:'PG', 1:'SG', 2:'SF', 3:'PF', 4:'C', 5:'G', 6:'F'};

const WNBA_ROSTER_SLOTS = [
  { kind:'B', code:0, label:'PG', name:'Point Guard', starter:true },
  { kind:'B', code:1, label:'SG', name:'Shooting Guard', starter:true },
  { kind:'B', code:2, label:'SF', name:'Small Forward', starter:true },
  { kind:'B', code:3, label:'PF', name:'Power Forward', starter:true },
  { kind:'B', code:4, label:'C', name:'Center', starter:true },
  { kind:'B', code:5, label:'6M', name:'Sixth Woman', starter:false },
  { kind:'B', code:5, label:'G', name:'Backup Guard', starter:false },
  { kind:'B', code:6, label:'F', name:'Backup Forward / Big', starter:false }
];

const WNBA_FUTILITY_LORE = [
  "The 2011 Tulsa Shock finished 3–31 (.088) and suffered a 20-game losing streak, the longest in WNBA history.",
  "The 1998 Washington Mystics opened their inaugural season 3–27 (.100) with a -14.4 point differential.",
  "The 2008 Atlanta Dream started their franchise history with 17 consecutive defeats (0–17).",
  "The 2002 Detroit Shock started 0–13 before hiring Bill Laimbeer, eventually winning the WNBA title the following year.",
  "Nolan Richardson brought his '40 Minutes of Hell' system to the 2011 Tulsa Shock, resigning after a 1–10 start.",
  "In 1998, the Mystics suffered 5 separate losses by 25 or more points on their way to the #1 draft pick (Chamique Holdsclaw).",
  "The 2006 Chicago Sky struggled to a 5–29 mark in their inaugural season under head coach Dave Cowens.",
  "The 2021 Indiana Fever went 6–26 while allowing a league-high 86.8 points per game."
];

const WNBA_SHOWDOWN_BENCHMARKS = {
  shock11: {
    name: '2011 Tulsa Shock',
    year: 2011,
    rec: '3–31',
    ortg: 88.2,
    drtg: 108.5,
    desc: 'The lowest winning percentage in WNBA history (.088). Suffered a 20-game losing streak.',
    lineup: [
      { name:'Ivory Latta', pos:'PG', stat:'12.2 PPG, 3.2 APG, 38.9% FG' },
      { name:'Amber Holt', pos:'SG', stat:'5.4 PPG, 2.7 RPG, 34.2% FG' },
      { name:'Sheryl Swoopes', pos:'SF', stat:'8.7 PPG, 4.1 RPG, 39.6% FG' },
      { name:'Tiffany Jackson', pos:'PF', stat:'12.4 PPG, 8.4 RPG, 45.6% FG' },
      { name:'Liz Cambage', pos:'C', stat:'11.5 PPG, 4.7 RPG, 51.1% FG' },
      { name:'Andrea Riley', pos:'6M', stat:'6.0 PPG, 3.0 APG, 31.2% FG' },
      { name:'Chante Black', pos:'C', stat:'2.1 PPG, 2.2 RPG, 31.0% FG' },
      { name:'Kayte Christensen', pos:'F', stat:'2.3 PPG, 2.1 RPG, 33.3% FG' }
    ]
  },
  mystics98: {
    name: '1998 Washington Mystics',
    year: 1998,
    rec: '3–27',
    ortg: 85.4,
    drtg: 105.1,
    desc: 'Inaugural expansion collapse. Allowed 76.9 PPG and turned the ball over 20.4 times per night.',
    lineup: [
      { name:'Rita Williams', pos:'PG', stat:'4.4 PPG, 2.3 APG, 34.0% FG' },
      { name:'Nikki McCray', pos:'SG', stat:'17.7 PPG, 3.6 RPG, 41.9% FG' },
      { name:'Penny Moore', pos:'SF', stat:'8.1 PPG, 4.1 RPG, 36.4% FG' },
      { name:'Murriel Page', pos:'PF', stat:'8.3 PPG, 6.9 RPG, 47.9% FG' },
      { name:'Alessandra Santos', pos:'C', stat:'10.9 PPG, 8.1 RPG, 108 PF' },
      { name:'Korie Hlede', pos:'6M', stat:'14.1 PPG, 5.2 RPG, 37.0% FG' },
      { name:'Heidi Burge', pos:'F', stat:'6.7 PPG, 3.3 RPG, 36.8% FG' },
      { name:'Margo Dydek', pos:'C', stat:'9.2 PPG, 6.5 RPG, 42.0% FG' }
    ]
  },
  dream08: {
    name: '2008 Atlanta Dream',
    year: 2008,
    rec: '4–30',
    ortg: 89.1,
    drtg: 106.8,
    desc: 'Lost the first 17 games in franchise history before securing 4 late wins.',
    lineup: [
      { name:'Iziane Castro Marques', pos:'PG', stat:'9.4 PPG, 2.6 RPG, 36.6% FG' },
      { name:'Betty Lennox', pos:'SG', stat:'17.5 PPG, 4.2 RPG, 41.6% FG' },
      { name:'Jennifer Lacy', pos:'SF', stat:'5.1 PPG, 2.7 RPG, 38.0% FG' },
      { name:'Stacey Lovelace', pos:'PF', stat:'4.3 PPG, 2.8 RPG, 37.3% FG' },
      { name:'Katie Feenstra', pos:'C', stat:'6.7 PPG, 4.9 RPG, 49.0% FG' },
      { name:'Korie Hlede', pos:'6M', stat:'5.2 PPG, 2.1 RPG, 35.2% FG' },
      { name:'Chioma Nnamaka', pos:'G', stat:'2.8 PPG, 1.3 RPG, 31.8% FG' },
      { name:'Erika de Souza', pos:'C', stat:'9.3 PPG, 6.6 RPG, 58.5% FG' }
    ]
  },
  comets98: {
    name: '1998 Houston Comets',
    year: 1998,
    rec: '27–3',
    ortg: 112.5,
    drtg: 94.0,
    desc: 'The original WNBA dynasty. Cynthia Cooper, Sheryl Swoopes, Tina Thompson.',
    lineup: [
      { name:'Kim Perrot', pos:'PG', stat:'8.5 PPG, 4.7 APG, 37.0% 3P' },
      { name:'Cynthia Cooper', pos:'SG', stat:'22.7 PPG, 4.4 APG, 44.6% FG, MVP' },
      { name:'Sheryl Swoopes', pos:'SF', stat:'15.6 PPG, 5.1 RPG, 42.6% FG' },
      { name:'Tina Thompson', pos:'PF', stat:'12.7 PPG, 7.1 RPG, 39.5% 3P' },
      { name:'Wanda Guyton', pos:'C', stat:'3.6 PPG, 4.2 RPG, 54.0% FG' },
      { name:'Janeth Arcain', pos:'6M', stat:'6.8 PPG, 3.6 RPG, 42.9% FG' },
      { name:'Tammy Jackson', pos:'F', stat:'4.4 PPG, 2.8 RPG, 46.2% FG' },
      { name:'Monica Lamb', pos:'C', stat:'3.7 PPG, 2.6 RPG, 46.0% FG' }
    ]
  },
  aces23: {
    name: '2023 Las Vegas Aces',
    year: 2023,
    rec: '34–6',
    ortg: 114.8,
    drtg: 98.6,
    desc: 'High-octane championship squad led by A\'ja Wilson and Becky Hammon.',
    lineup: [
      { name:'Chelsea Gray', pos:'PG', stat:'15.3 PPG, 7.3 APG, 49.0% FG' },
      { name:'Kelsey Plum', pos:'SG', stat:'18.7 PPG, 4.5 APG, 38.9% 3P' },
      { name:'Jackie Young', pos:'SF', stat:'17.9 PPG, 3.8 APG, 44.9% 3P' },
      { name:'Candace Parker', pos:'PF', stat:'9.0 PPG, 5.4 RPG, 3.7 APG' },
      { name:"A'ja Wilson", pos:'C', stat:'22.8 PPG, 9.5 RPG, 55.7% FG, DPOY' },
      { name:'Alysha Clark', pos:'6M', stat:'6.7 PPG, 3.4 RPG, 38.6% 3P' },
      { name:'Kiah Stokes', pos:'C', stat:'2.2 PPG, 5.9 RPG, 43.5% FG' },
      { name:'Sydney Colson', pos:'G', stat:'1.3 PPG, 0.8 APG' }
    ]
  }
};

// WNBA 34-Game Season Simulation Engine
function simulateWNBASeason(draftState) {
  const players = draftState.lineup.B ? draftState.lineup.B.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  let starterFgSum = 0;
  let starterCount = 0;
  let totalPpg = 0;
  let totalTov = 0;

  draftState.lineup.B.forEach((slot) => {
    const p = slot.player;
    if (!p) return;
    const ppg = (p.p[2] || 80) / 10;
    const fg = (p.p[5] || 380) / 1000;
    const tov = (p.p[7] || 20) / 10;

    totalPpg += ppg;
    totalTov += tov;

    if (slot.starter) {
      starterFgSum += fg;
      starterCount++;
    }
  });

  const avgFg = starterCount > 0 ? starterFgSum / starterCount : 0.380;

  // Front office / Coaching tactical modifiers
  let gmCoachOffMod = 0;
  let gmCoachDefMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 6) {
    gmCoachOffMod -= 2.2;
    gmCoachDefMod += 2.8;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 6) {
    gmCoachOffMod -= 1.4;
  }

  // Calculate Points Scored Per Game (OPPG) - WNBA baseline ~78.0
  const oppg = Math.max(58.0, Math.min(94.0, 78.0 + (avgFg - 0.430) * 110 - (totalTov - 14) * 0.9 + gmCoachOffMod));

  // Calculate Points Allowed Per Game (DPPG) - WNBA baseline ~78.0
  const dppg = Math.max(65.0, Math.min(92.0, 78.0 - (avgFg - 0.430) * 45 + gmCoachDefMod));

  const pointDiff = oppg - dppg;

  // Pythagorean expectation for WNBA (exp = 11.5)
  const exp = 11.5;
  const winPct = Math.pow(oppg, exp) / (Math.pow(oppg, exp) + Math.pow(dppg, exp));
  let wins = Math.round(winPct * 34);
  wins = Math.max(0, Math.min(34, wins));
  const losses = 34 - wins;

  // Month breakdown (34 games across 5 months: May, June, July, August, September)
  const months = [
    { name:'May (Opening Tip)', g:6, pct:0.18 },
    { name:'June (Early Skid)', g:8, pct:0.24 },
    { name:'July (Midseason Drag)', g:8, pct:0.24 },
    { name:'August (Dog Days)', g:8, pct:0.24 },
    { name:'September (Finale)', g:4, pct:0.10 }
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
    oppg: oppg.toFixed(1),
    dppg: dppg.toFixed(1),
    pointDiff: (pointDiff * 34).toFixed(0),
    teamFgPct: (avgFg * 100).toFixed(1),
    months: monthResults
  };
}
