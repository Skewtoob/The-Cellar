"use strict";

const GOLF_POS_LABEL = {0:'P1', 1:'P2', 2:'P3', 3:'P4', 4:'P5', 5:'P6', 6:'P7', 7:'P8', 8:'ALT1', 9:'ALT2'};

const GOLF_ROSTER_SLOTS = [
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

const GOLF_FUTILITY_LORE = [
  "In 2004, Hal Sutton paired Tiger Woods and Phil Mickelson together twice on Friday at Oakland Hills; they lost both matches in a 9.5–18.5 rout.",
  "In 1999, Jean van de Velde led the Open Championship by 3 shots on the 72nd tee before taking off his shoes in the Barry Burn and making a quadruple bogey 7.",
  "Kevin Na once scored a 16 on a single par-4 at the Valero Texas Open after taking 5 straight whiffs inside deep cedar woods.",
  "John Daly hit 6 consecutive golf balls into the water hazard on Bay Hill's 6th hole in 1998, carding an 18 on the par-5.",
  "In the 2018 Ryder Cup in Paris, the USA team hit 28 golf balls into water hazards and lost all 4 Friday afternoon foursomes matches.",
  "Tommy Armour III famously invented the term 'the Yips' after 5-putting from inside 3 feet during a tour event."
];

const GOLF_SHOWDOWN_BENCHMARKS = {
  usa04: {
    name: '2004 USA Ryder Cup (Oakland Hills)',
    year: 2004,
    rec: '9.5 – 18.5 Points',
    desc: 'The Hal Sutton experiment: Tiger and Phil paired 0–2 as Europe demolished the US at Oakland Hills.',
    lineup: [
      { name:'Tiger Woods', pos:'P1', stat:'2–3–0, 0–2 with Phil, snapped driver' },
      { name:'Phil Mickelson', pos:'P2', stat:'1–3–0, switched clubs 48h prior' },
      { name:'Davis Love III', pos:'P3', stat:'1–3–1, 0 wins in team sessions' },
      { name:'Jim Furyk', pos:'P4', stat:'1–3–0, struggled on slick greens' },
      { name:'Kenny Perry', pos:'P5', stat:'0–2–0, missed 3 short putts' },
      { name:'Fred Funk', pos:'ALT1', stat:'0–3–0, out-driven on every tee box' }
    ]
  },
  paris18: {
    name: '2018 USA Ryder Cup (Paris)',
    year: 2018,
    rec: '10.5 – 17.5 Points',
    desc: 'Swept 0–4 in Friday foursomes; 28 water balls into Le Golf National hazards.',
    lineup: [
      { name:'Dustin Johnson', pos:'P1', stat:'1–4–0, 6 water balls' },
      { name:'Tiger Woods', pos:'P5', stat:'0–4–0, swept by Moliwood trio' },
      { name:'Bryson DeChambeau', pos:'P6', stat:'0–3–0, calculations failed' },
      { name:'Phil Mickelson', pos:'P7', stat:'0–2–0, rinsed 16th tee shot' },
      { name:'Patrick Reed', pos:'P3', stat:'1–2–0, locker room conflict' },
      { name:'Bubba Watson', pos:'ALT1', stat:'1–2–0, lost in deep fescue' }
    ]
  },
  usa21: {
    name: '2021 USA Ryder Cup (Whistling Straits)',
    year: 2021,
    rec: '19.0 – 9.0 Points',
    desc: 'The historic record blowout. Dustin Johnson 5–0, Morikawa, Cantlay, Scheffler.',
    lineup: [
      { name:'Dustin Johnson', pos:'P1', stat:'5–0–0 perfect record, 0 losses' },
      { name:'Collin Morikawa', pos:'P2', stat:'3–0–1, laser iron play' },
      { name:'Patrick Cantlay', pos:'P3', stat:'3–0–1, clutch putting ice' },
      { name:'Scottie Scheffler', pos:'P7', stat:'2–0–1, crushed Jon Rahm 4&3' },
      { name:'Bryson DeChambeau', pos:'P5', stat:'2–0–1, 417-yd green drive' },
      { name:'Justin Thomas', pos:'P6', stat:'2–1–1, emotional powerhouse' }
    ]
  }
};

// 28-Point Ryder Cup Simulation Engine
function simulateGolfSeason(draftState) {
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

  // Calculate Match Play points won out of 28 total available
  let puttingPenalty = (totalPuttsLost - 40) * 0.12;
  let waterPenalty = (totalWaterBalls - 25) * 0.16;

  let captainMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 9) captainMod -= 1.5;
  if (gmPl && gmPl.src && gmPl.src.w <= 9) captainMod -= 1.0;

  let pts = Math.max(1.0, Math.min(24.0, 10.5 - puttingPenalty - waterPenalty + captainMod));
  pts = Math.round(pts * 2) / 2; // Match play half-points
  const oppPts = 28 - pts;

  const sessions = [
    { name:'Friday Morning Four-Balls', g:4, w: Math.min(pts >= 2 ? 1.5 : 0.5, pts), l: Math.max(0, 4 - Math.min(pts >= 2 ? 1.5 : 0.5, pts)) },
    { name:'Friday Afternoon Foursomes (Disaster)', g:4, w: Math.min(pts >= 5 ? 1.0 : 0.0, pts), l: 4 },
    { name:'Saturday Morning Four-Balls', g:4, w: Math.min(pts >= 8 ? 2.0 : 1.0, pts), l: Math.max(0, 4 - Math.min(pts >= 8 ? 2.0 : 1.0, pts)) },
    { name:'Saturday Afternoon Foursomes', g:4, w: Math.min(pts >= 12 ? 1.5 : 0.5, pts), l: 3.5 },
    { name:'Sunday Singles (12 Matches)', g:12, w: Math.max(0, pts - 4.5), l: Math.max(0, 12 - Math.max(0, pts - 4.5)) }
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
    sessions
  };
}
