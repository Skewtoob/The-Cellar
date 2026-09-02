"use strict";

const WGOLF_POS_LABEL = {0:'P1', 1:'P2', 2:'P3', 3:'P4', 4:'P5', 5:'P6', 6:'P7', 7:'P8', 8:'ALT1', 9:'ALT2'};

const WGOLF_ROSTER_SLOTS = [
  { kind:'H', code:0, label:'P1', name:'Anchor Player #1', starter:true },
  { kind:'H', code:1, label:'P2', name:'Anchor Player #2', starter:true },
  { kind:'H', code:2, label:'P3', name:'Four-Ball Specialist 1', starter:true },
  { kind:'H', code:3, label:'P4', name:'Four-Ball Specialist 2', starter:true },
  { kind:'H', code:4, label:'P5', name:'Foursomes Partner 1', starter:true },
  { kind:'H', code:5, label:'P6', name:'Foursomes Partner 2', starter:true },
  { kind:'H', code:6, label:'P7', name:'Sunday Singles Ace 1', starter:true },
  { kind:'H', code:7, label:'P8', name:'Sunday Singles Ace 2', starter:true },
  { kind:'H', code:8, label:'ALT1', name:'Captain\'s Pick Alternate 1', starter:false },
  { kind:'H', code:9, label:'ALT2', name:'Captain\'s Pick Alternate 2', starter:false }
];

const WGOLF_FUTILITY_LORE = [
  "In 2013, Europe earned their first Solheim Cup victory on US soil at Colorado Golf Club, thrashing the Americans 18–10.",
  "In 2019 at Gleneagles, the USA squad lost the final 3 singles matches on the 18th green to concede a 13.5–14.5 heartbreaker.",
  "In 2011, Ireland's Killeen Castle saw 24 balls lost in deep rough during Saturday afternoon Solheim Cup foursomes.",
  "In 2000 at Loch Lomond, Scotland's torrential downpours caused 7 lip-out putts over the final four holes.",
  "In 2003 at Barseback, Sweden, Europe swept Sunday morning singles to overturn a 3-point deficit."
];

const WGOLF_SHOWDOWN_BENCHMARKS = {
  colorado13: {
    name: '2013 USA Solheim Cup (Colorado)',
    year: 2013,
    rec: '10.0 – 18.0 Points',
    desc: 'Europe\'s historic 18–10 first victory on American soil; US swept 0–4 in Saturday four-balls.',
    lineup: [
      { name:'Stacy Lewis', pos:'P1', stat:'1–3–0, 4 water balls, lost on 17th green' },
      { name:'Paula Creamer', pos:'P2', stat:'1–3–0, missed 4 short putts' },
      { name:'Cristie Kerr', pos:'P3', stat:'1–2–1, struggled in afternoon foursomes' },
      { name:'Lexi Thompson', pos:'P4', stat:'1–3–0, missed fairway right on 18' },
      { name:'Jessica Korda', pos:'P5', stat:'0–3–0, out-driven by Charley Hull' },
      { name:'Brittany Lincicome', pos:'ALT1', stat:'1–2–0, 4 three-putts' }
    ]
  },
  gleneagles19: {
    name: '2019 USA Solheim Cup (Gleneagles)',
    year: 2019,
    rec: '13.5 – 14.5 Points',
    desc: 'Conceded 13.5–14.5 heartbreaker on 18th green to Suzann Pettersen\'s walkoff birdie putt.',
    lineup: [
      { name:'Danielle Kang', pos:'P1', stat:'1–3–0, 4 water balls' },
      { name:'Nelly Korda', pos:'P2', stat:'3–0–1, undefeated star performance' },
      { name:'Lexi Thompson', pos:'P3', stat:'2–1–1, back spasms in singles' },
      { name:'Annie Park', pos:'P5', stat:'0–2–0, 7 three-putts' },
      { name:'Angel Yin', pos:'P6', stat:'1–2–0, 3 lip-outs on back nine' },
      { name:'Ally McDonald', pos:'ALT1', stat:'1–2–0, last minute alternate callup' }
    ]
  },
  usa15: {
    name: '2015 USA Solheim Cup (Champions)',
    year: 2015,
    rec: '14.5 – 13.5 Points',
    desc: 'The historic St. Leon-Rot comeback. Rallied from 6–10 deficit with 8.5–3.5 Sunday singles rout.',
    lineup: [
      { name:'Cristie Kerr', pos:'P1', stat:'3–0–1, undefeated emotional captain' },
      { name:'Gerina Piller', pos:'P2', stat:'3–0–1, clutch 10-foot putt on 18' },
      { name:'Stacy Lewis', pos:'P3', stat:'2–1–1, leader in birdies' },
      { name:'Lexi Thompson', pos:'P4', stat:'2–1–0, 290-yd power drives' },
      { name:'Morgan Pressel', pos:'P5', stat:'2–1–0, Sunday singles victory' },
      { name:'Brittany Lang', pos:'ALT1', stat:'2–1–0, alternate shot rock' }
    ]
  }
};

// 28-Point Solheim Cup Simulation Engine
function simulateWGolfSeason(draftState) {
  const players = draftState.lineup.H ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  let totalPuttsLost = 0;
  let totalWaterBalls = 0;
  let matchesWon = 0;
  let matchesLost = 0;

  players.forEach(s => {
    totalPuttsLost += (s.p[5] || 6);
    totalWaterBalls += (s.p[6] || 4);
    matchesWon += (s.p[2] || 0);
    matchesLost += (s.p[3] || 2);
  });

  let puttingPenalty = (totalPuttsLost - 38) * 0.12;
  let waterPenalty = (totalWaterBalls - 22) * 0.16;

  let captainMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 10) captainMod -= 1.5;
  if (gmPl && gmPl.src && gmPl.src.w <= 10) captainMod -= 1.0;

  let pts = Math.max(1.0, Math.min(24.0, 10.5 - puttingPenalty - waterPenalty + captainMod));
  pts = Math.round(pts * 2) / 2;
  const oppPts = 28 - pts;

  const sessions = [
    { name:'Friday Morning Foursomes', g:4, w: Math.min(pts >= 2 ? 1.5 : 0.5, pts), l: Math.max(0, 4 - Math.min(pts >= 2 ? 1.5 : 0.5, pts)) },
    { name:'Friday Afternoon Four-Balls', g:4, w: Math.min(pts >= 5 ? 1.0 : 0.0, pts), l: 4 },
    { name:'Saturday Morning Foursomes', g:4, w: Math.min(pts >= 8 ? 2.0 : 1.0, pts), l: Math.max(0, 4 - Math.min(pts >= 8 ? 2.0 : 1.0, pts)) },
    { name:'Saturday Afternoon Four-Balls (Disaster)', g:4, w: Math.min(pts >= 12 ? 1.0 : 0.0, pts), l: 4 },
    { name:'Sunday Singles (12 Matches)', g:12, w: Math.max(0, pts - 3.5), l: Math.max(0, 12 - Math.max(0, pts - 3.5)) }
  ];

  return {
    wins: Math.floor(pts),
    losses: Math.floor(oppPts),
    points: pts,
    oppPoints: oppPts,
    totalPuttsLost,
    totalWaterBalls,
    drivingAccuracy: Math.max(28, Math.min(74, 52 - (totalWaterBalls * 0.45))).toFixed(1),
    girPct: Math.max(24, Math.min(72, 48 - (totalPuttsLost * 0.35))).toFixed(1),
    sessions,
    months: sessions
  };
}
