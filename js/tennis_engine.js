"use strict";

const TENNIS_POS_LABEL = {0:'S1', 1:'S2', 2:'S3', 3:'S4', 4:'D1', 5:'D2', 6:'RS', 7:'RD'};

const TENNIS_ROSTER_SLOTS = [
  { kind:'H', code:0, label:'S1', name:'Singles Ace #1', starter:true },
  { kind:'H', code:1, label:'S2', name:'Singles Ace #2', starter:true },
  { kind:'H', code:2, label:'S3', name:'Singles #3 (Clay / Grass)', starter:true },
  { kind:'H', code:3, label:'S4', name:'Singles #4 (Hardcourt)', starter:true },
  { kind:'H', code:4, label:'D1', name:'Doubles Specialist 1', starter:true },
  { kind:'H', code:5, label:'D2', name:'Doubles Specialist 2', starter:true },
  { kind:'H', code:6, label:'RS', name:'Reserve Singles Alternate', starter:false },
  { kind:'H', code:7, label:'RD', name:'Reserve Doubles Alternate', starter:false }
];

const TENNIS_FUTILITY_LORE = [
  "In 2000, Great Britain suffered a 0–5 World Group whitewash to Ecuador on their home Wimbledon grass.",
  "In 2003, the USA Davis Cup team was swept 0–5 in Seville clay after failing on 19 consecutive break points.",
  "Mardy Fish committed 28 double faults and went 0/14 on break opportunities during a single Davis Cup tie.",
  "Zimbabwe won exactly 1 rubber across their entire 1993 World Group campaign, dropping 14 rubbers.",
  "In 1996, Monaco conceded three separate 0–6 'bagel' sets in a 42-minute live Davis Cup match.",
  "Andy Roddick's 150mph serve yielded 22 double faults when slowed down by heavy European red clay."
];

const TENNIS_SHOWDOWN_BENCHMARKS = {
  gb00: {
    name: '2000 Great Britain Relegation',
    year: 2000,
    rec: '0–5 (2–13 Rubbers)',
    desc: 'Relegated from World Group after humiliating 0–5 home sweep to Ecuador on Wimbledon grass.',
    lineup: [
      { name:'Tim Henman', pos:'S1', stat:'1–3 rubbers, 18 DFs, lost on grass' },
      { name:'Greg Rusedski', pos:'S2', stat:'1–2 rubbers, 24 DFs, foot injury' },
      { name:'Arvind Parmar', pos:'S3', stat:'0–2 rubbers, 0 sets won' },
      { name:'Barry Cowan', pos:'S4', stat:'0–2 rubbers, 76 unforced errors' },
      { name:'Miles Maclagan', pos:'D1', stat:'0–2 doubles, 5th set collapse' },
      { name:'Neil Broad', pos:'D2', stat:'Netted 4 match points at net' }
    ]
  },
  usa03: {
    name: '2003 USA Davis Cup (Clay)',
    year: 2003,
    rec: '0–5 (3–12 Rubbers)',
    desc: 'Swept 0–5 on slow Seville clay; 0/19 break point conversion rate.',
    lineup: [
      { name:'Andy Roddick', pos:'S1', stat:'1–3 rubbers, 22 DFs, neutralized serve' },
      { name:'Mardy Fish', pos:'S2', stat:'0–3 rubbers, 28 DFs, 0/14 break pts' },
      { name:'Robby Ginepri', pos:'S3', stat:'0–2 rubbers, blown off court' },
      { name:'James Blake', pos:'S4', stat:'1–2 rubbers, 94 unforced errors' },
      { name:'Bob Bryan', pos:'D1', stat:'Shock 4-set doubles defeat' },
      { name:'Mike Bryan', pos:'D2', stat:'38 unforced errors at net' }
    ]
  },
  spain09: {
    name: '2009 Spain Davis Cup (Champions)',
    year: 2009,
    rec: '5–0 (14–1 Rubbers)',
    desc: 'The untouchable benchmark. Rafael Nadal, David Ferrer, Verdasco 5-0 sweep.',
    lineup: [
      { name:'Rafael Nadal', pos:'S1', stat:'4–0 rubbers, 12–0 sets (0 lost)' },
      { name:'David Ferrer', pos:'S2', stat:'3–0 rubbers, relentless baseline motor' },
      { name:'Fernando Verdasco', pos:'S3', stat:'3–1 rubbers, heavy topspin forehand' },
      { name:'Feliciano Lopez', pos:'S4', stat:'2–0 rubbers, slice serve master' },
      { name:'Tommy Robredo', pos:'D1', stat:'2–0 doubles, veteran poise' },
      { name:'Marcel Granollers', pos:'D2', stat:'1–0 doubles, net coverage' }
    ]
  }
};

// 25-Rubber Pro Tennis Team Simulation Engine
function simulateTennisSeason(draftState) {
  const players = draftState.lineup.H ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  let totalDfs = 0;
  let totalUes = 0;
  let singlesWins = 0;
  let singlesLosses = 0;

  players.forEach(s => {
    totalDfs += (s.p[6] || 15);
    totalUes += (s.p[7] || 80);
    singlesWins += (s.p[2] || 0);
    singlesLosses += (s.p[3] || 2);
  });

  // Calculate rubber winning probability based on unforced errors and double faults
  let uePenalty = (totalUes - 400) * 0.0008;
  let dfPenalty = (totalDfs - 90) * 0.003;
  
  let coachMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 1) coachMod -= 0.08;
  if (gmPl && gmPl.src && gmPl.src.w <= 1) coachMod -= 0.05;

  let winProb = Math.max(0.04, Math.min(0.85, 0.40 - uePenalty - dfPenalty + coachMod));

  const totalRubbers = 25; // 5 ties of 5 rubbers each
  let rubbersWon = Math.round(winProb * totalRubbers);
  rubbersWon = Math.max(0, Math.min(totalRubbers, rubbersWon));
  let rubbersLost = totalRubbers - rubbersWon;

  // Approximate Ties Won (each tie is best-of-5 rubbers)
  let tieWins = 0;
  if (rubbersWon >= 20) tieWins = 5;
  else if (rubbersWon >= 15) tieWins = 4;
  else if (rubbersWon >= 11) tieWins = 2;
  else if (rubbersWon >= 7) tieWins = 1;
  else tieWins = 0;

  let tieLosses = 5 - tieWins;

  // Tie Stages
  const ties = [
    { name:'World Group 1st Round (vs Clay Powerhouse)', g:5, w: Math.min(rubbersWon >= 3 ? 3 : rubbersWon, 2), l: 3 },
    { name:'Relegation Playoff Tie #1 (Away Court)', g:5, w: Math.max(0, Math.min(rubbersWon >= 6 ? 2 : 1, rubbersWon)), l: 4 },
    { name:'Relegation Playoff Tie #2 (Fast Grass)', g:5, w: Math.max(0, Math.min(rubbersWon >= 10 ? 3 : 1, rubbersWon)), l: 4 },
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
