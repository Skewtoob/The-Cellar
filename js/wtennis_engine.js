"use strict";

const WTENNIS_POS_LABEL = {0:'S1', 1:'S2', 2:'S3', 3:'S4', 4:'D1', 5:'D2', 6:'RS', 7:'RD'};

const WTENNIS_ROSTER_SLOTS = [
  { kind:'H', code:0, label:'S1', name:'Singles Ace #1', starter:true },
  { kind:'H', code:1, label:'S2', name:'Singles Ace #2', starter:true },
  { kind:'H', code:2, label:'S3', name:'Singles #3 (Clay / Grass)', starter:true },
  { kind:'H', code:3, label:'S4', name:'Singles #4 (Hardcourt)', starter:true },
  { kind:'H', code:4, label:'D1', name:'Doubles Specialist 1', starter:true },
  { kind:'H', code:5, label:'D2', name:'Doubles Specialist 2', starter:true },
  { kind:'H', code:6, label:'RS', name:'Reserve Singles Alternate', starter:false },
  { kind:'H', code:7, label:'RD', name:'Reserve Doubles Alternate', starter:false }
];

const WTENNIS_FUTILITY_LORE = [
  "In 2011, France was relegated from World Group I after dropping 4 straight rubbers to Russia on home hardcourt.",
  "In 2002, the USA Billie Jean King Cup squad surrendered 18 unforced errors in a 3rd set deciding rubber.",
  "Switzerland went 1–4 across decisive BJK Cup rubbers in 1997 despite Martina Hingis winning both singles matches.",
  "In 1998, Germany suffered a 0–5 whitewash in Madrid after converting just 1 of 22 break point chances.",
  "In 2006, Belgium lost all 3 decisive third-set tiebreaks in an excruciating 4-hour home World Group elimination."
];

const WTENNIS_SHOWDOWN_BENCHMARKS = {
  usa02: {
    name: '2002 USA BJK Cup (Madrid)',
    year: 2002,
    rec: '0–5 (2–13 Rubbers)',
    desc: 'Surrendered 18 unforced errors in 3rd set rubber; 0/14 break pts on clay.',
    lineup: [
      { name:'Chanda Rubin', pos:'S1', stat:'1–3 rubbers, 21 DFs, clay struggles' },
      { name:'Meghann Shaughnessy', pos:'S2', stat:'0–3 rubbers, 26 DFs, 134 UEs' },
      { name:'Lisa Raymond', pos:'S3', stat:'0–2 rubbers, 0 sets won' },
      { name:'Alexandra Stevenson', pos:'S4', stat:'1–2 rubbers, 88 unforced errors' },
      { name:'Monica Seles', pos:'D1', stat:'1–1 doubles, foot blister' },
      { name:'Lindsay Davenport', pos:'D2', stat:'1–1 doubles, knee soreness' }
    ]
  },
  france11: {
    name: '2011 France BJK Cup Relegation',
    year: 2011,
    rec: '0–5 (1–14 Rubbers)',
    desc: 'Relegated from World Group I in Lievin; lost 4 straight rubbers after leading set and break.',
    lineup: [
      { name:'Alize Cornet', pos:'S1', stat:'0–4 rubbers, 28 DFs, 142 UEs' },
      { name:'Virginie Razzano', pos:'S2', stat:'1–3 rubbers, 22 DFs, tiebreak collapse' },
      { name:'Pauline Parmentier', pos:'S3', stat:'0–2 rubbers, 15 DFs' },
      { name:'Aravane Rezai', pos:'S4', stat:'0–2 rubbers, 80 unforced errors' },
      { name:'Kristina Mladenovic', pos:'D1', stat:'0–2 doubles rubber' },
      { name:'Julie Coin', pos:'D2', stat:'0–2 doubles rubber' }
    ]
  },
  russia21: {
    name: '2021 Russia BJK Cup (Champions)',
    year: 2021,
    rec: '5–0 (14–1 Rubbers)',
    desc: 'The untouchable women\'s team tennis benchmark. Swept Prague finals without dropping a live rubber.',
    lineup: [
      { name:'Daria Kasatkina', pos:'S1', stat:'4–0 rubbers, baseline clinic' },
      { name:'Liudmila Samsonova', pos:'S2', stat:'3–0 rubbers, 120mph first serve' },
      { name:'Anastasia Pavlyuchenkova', pos:'S3', stat:'3–1 rubbers, clutch tiebreaker' },
      { name:'Ekaterina Alexandrova', pos:'S4', stat:'2–0 rubbers, flat groundstrokes' },
      { name:'Veronika Kudermetova', pos:'D1', stat:'2–0 doubles, net authority' },
      { name:'Elena Vesnina', pos:'D2', stat:'1–0 doubles, Olympic medalist poise' }
    ]
  }
};

// 25-Rubber Pro Women's Tennis Team Simulation Engine
function simulateWTennisSeason(draftState) {
  const players = draftState.lineup.H ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  let totalDfs = 0;
  let totalUes = 0;
  let singlesWins = 0;
  let singlesLosses = 0;

  players.forEach(s => {
    totalDfs += (s.p[6] || 16);
    totalUes += (s.p[7] || 82);
    singlesWins += (s.p[2] || 0);
    singlesLosses += (s.p[3] || 2);
  });

  let uePenalty = (totalUes - 420) * 0.0008;
  let dfPenalty = (totalDfs - 95) * 0.003;
  
  let coachMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 1) coachMod -= 0.08;
  if (gmPl && gmPl.src && gmPl.src.w <= 1) coachMod -= 0.05;

  let winProb = Math.max(0.04, Math.min(0.85, 0.40 - uePenalty - dfPenalty + coachMod));

  const totalRubbers = 25;
  let rubbersWon = Math.round(winProb * totalRubbers);
  rubbersWon = Math.max(0, Math.min(totalRubbers, rubbersWon));
  let rubbersLost = totalRubbers - rubbersWon;

  let tieWins = 0;
  if (rubbersWon >= 20) tieWins = 5;
  else if (rubbersWon >= 15) tieWins = 4;
  else if (rubbersWon >= 11) tieWins = 2;
  else if (rubbersWon >= 7) tieWins = 1;
  else tieWins = 0;

  let tieLosses = 5 - tieWins;

  const ties = [
    { name:'BJK Cup World Group Qualifier (vs European Clay Power)', g:5, w: Math.min(rubbersWon >= 3 ? 3 : rubbersWon, 2), l: 3 },
    { name:'Relegation Playoff Tie #1 (Away Court Atmosphere)', g:5, w: Math.max(0, Math.min(rubbersWon >= 6 ? 2 : 1, rubbersWon)), l: 4 },
    { name:'Relegation Playoff Tie #2 (Fast Grass Surface)', g:5, w: Math.max(0, Math.min(rubbersWon >= 10 ? 3 : 1, rubbersWon)), l: 4 },
    { name:'Continental Zone Relegation Semifinal', g:5, w: Math.max(0, Math.min(rubbersWon >= 14 ? 3 : 0, rubbersWon)), l: 5 },
    { name:'Wooden Spoon Survival Rubber', g:5, w: Math.max(0, rubbersWon >= 18 ? 3 : 0), l: 5 }
  ];

  return {
    wins: tieWins,
    losses: tieLosses,
    rubbersWon,
    rubbersLost,
    totalDfs,
    totalUes,
    firstServePct: Math.max(38, Math.min(68, 55 - (totalDfs * 0.12))).toFixed(1),
    breakPointConv: (rubbersWon * 1.6).toFixed(0) + ' / 64',
    ties,
    months: ties
  };
}
