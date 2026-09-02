"use strict";

const SOCCER_POS_LABEL = {0:'GK', 1:'CB', 2:'LB', 3:'RB', 4:'CM', 5:'LM', 6:'RM', 7:'ST', 8:'W'};

const SOCCER_ROSTER_SLOTS = [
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

const SOCCER_FUTILITY_LORE = [
  "In 2007–08, Derby County managed just 1 win and 11 points across 38 matches, scoring only 20 goals while conceding 89.",
  "Tasmania Berlin finished the 1965–66 Bundesliga season with 8 points and a -93 goal difference, drawing only 827 fans to their final home match.",
  "Sheffield United conceded 104 goals in 2023–24, the most in Premier League history.",
  "Sunderland went an entire calendar season without a single home victory until May in 2005–06.",
  "Aston Villa's Joleon Lescott accidentally tweeted a picture of a £120,000 Mercedes from his pocket immediately after a 0–6 drubbing in 2016.",
  "Derby County manager Paul Jewell went 24 consecutive Premier League matches without winning a single game in 2007–08.",
  "In 2018–19, Huddersfield Town went 14 consecutive games without scoring a single goal from open play.",
  "Tasmania Berlin were outscored 108 to 15 in 34 games, conceding 3.17 goals per 90 minutes."
];

const SOCCER_SHOWDOWN_BENCHMARKS = {
  derby08: {
    name: '2008 Derby County',
    year: 2008,
    rec: '1–8–29 (11 pts)',
    gfg: 0.53,
    gag: 2.34,
    desc: 'The gold standard of football futility. 1 win in 38 games with a -69 goal difference.',
    lineup: [
      { name:'Roy Carroll', pos:'GK', stat:'63 GA in 30 apps, 0 clean sheets' },
      { name:'Darren Moore', pos:'CB', stat:'31 apps, 3 penalties conceded' },
      { name:'Claude Davis', pos:'CB', stat:'£3m record signing, benched' },
      { name:'Jay McEveley', pos:'LB', stat:'2 red cards & 7 yellow cards' },
      { name:'Tyrone Mears', pos:'RB', stat:'25 apps, 0 clean sheets' },
      { name:'Robbie Savage', pos:'CM', stat:'Won 0 of 16 games played' },
      { name:'Stephen Pearson', pos:'CM', stat:'0 goals in 28 matches' },
      { name:'Eddie Lewis', pos:'LM', stat:'24 apps, 1 assist' },
      { name:'Gary Teale', pos:'RM', stat:'Cross accuracy under 14%' },
      { name:'Kenny Miller', pos:'ST', stat:'Top scorer with just 4 goals' },
      { name:'Emanuel Villa', pos:'ST', stat:'16 apps, 3 goals' },
      { name:'Robert Earnshaw', pos:'W', stat:'£3.5m signing, 1 goal in 22 apps' }
    ]
  },
  tasmania66: {
    name: '1966 Tasmania Berlin',
    year: 1966,
    rec: '2–4–28 (8 pts)',
    gfg: 0.44,
    gag: 3.17,
    desc: 'Bundesliga all-time worst: 108 goals conceded, -93 GD, 31-game winless skid.',
    lineup: [
      { name:'Heinz Rohloff', pos:'GK', stat:'82 GA in 24 matches (3.41/match)' },
      { name:'Hans-Jurgen Binas', pos:'CB', stat:'Surrendered 9+ goals twice' },
      { name:'Eckhardt Peschke', pos:'CB', stat:'26 apps, 108 team goals against' },
      { name:'Herbert Finken', pos:'LB', stat:'Red card after 0–9 defeat' },
      { name:'Bernd Meissner', pos:'RB', stat:'24 apps on defense' },
      { name:'Klaus Konig', pos:'CM', stat:'26 apps, 1 goal' },
      { name:'Jurgen Linder', pos:'CM', stat:'Scored round 1, then silent 30 games' },
      { name:'Manfred Maeder', pos:'LM', stat:'20 apps, 1 goal' },
      { name:'Wulf-Ingo Usbeck', pos:'RM', stat:'Team top scorer with 4 goals' },
      { name:'Wolfgang Neumann', pos:'ST', stat:'19 apps, 2 goals' },
      { name:'Peter Engler', pos:'ST', stat:'22 apps, 2 goals' },
      { name:'Jurgen Becker', pos:'W', stat:'16 apps, 0 goals, 0 assists' }
    ]
  },
  invincibles04: {
    name: '2004 Arsenal (Invincibles)',
    year: 2004,
    rec: '26–12–0 (90 pts)',
    gfg: 1.92,
    gag: 0.68,
    desc: 'The undefeated benchmark. Wenger, Henry, Vieira, Campbell, Pires.',
    lineup: [
      { name:'Jens Lehmann', pos:'GK', stat:'15 clean sheets, 38 starts, 0 defeats' },
      { name:'Sol Campbell', pos:'CB', stat:'PFA Team of the Year center-back' },
      { name:'Kolo Toure', pos:'CB', stat:'37 apps, rock-solid central pillar' },
      { name:'Ashley Cole', pos:'LB', stat:'World-class lockdown left-back' },
      { name:'Lauren', pos:'RB', stat:'32 apps, penalty specialist' },
      { name:'Patrick Vieira', pos:'CM', stat:'Captain & invincible midfield leader' },
      { name:'Gilberto Silva', pos:'CM', stat:'The Invisible Wall holding midfield' },
      { name:'Robert Pires', pos:'LM', stat:'14 goals, 9 assists' },
      { name:'Freddie Ljungberg', pos:'RM', stat:'Relentless attacking movement' },
      { name:'Thierry Henry', pos:'ST', stat:'30 goals, Golden Boot & Player of Year' },
      { name:'Dennis Bergkamp', pos:'ST', stat:'The Dutch master creator' },
      { name:'Sylvain Wiltord', pos:'W', stat:'French international super-sub' }
    ]
  }
};

// 38-Match Football Simulation Engine
function simulateSoccerSeason(draftState) {
  const players = draftState.lineup.H ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [];
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  // Extract Goalkeeper
  const gkSlot = draftState.lineup.H.find(s => s.code === 0 && s.player);
  const gk = gkSlot ? gkSlot.player : null;
  const gkGa = gk ? (gk.p[5] || 60) : 65;
  const gkCs = gk ? (gk.p[6] || 0) : 0;

  // Extract Attack & Midfield production
  let totalGoals = 0;
  let totalAssists = 0;
  let attackerCount = 0;
  players.forEach(s => {
    if (s.p[1] >= 4) { // Midfield & Attackers
      totalGoals += (s.p[2] || 0);
      totalAssists += (s.p[3] || 0);
      attackerCount++;
    }
  });

  // Tactical and Front-Office Modifiers
  let modGf = 0;
  let modGa = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 3) {
    modGf -= 0.15;
    modGa += 0.25;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 3) {
    modGa += 0.20;
  }

  // Calculate Goals For per Match (GF/M) - EPL average ~1.35
  const gfm = Math.max(0.40, Math.min(2.80, 0.70 + (totalGoals * 0.02) + modGf));
  
  // Calculate Goals Against per Match (GA/M) - EPL average ~1.35
  const gam = Math.max(0.60, Math.min(3.20, 1.40 + (gkGa * 0.015) - (gkCs * 0.04) + modGa));

  const totalGf = Math.round(gfm * 38);
  const totalGa = Math.round(gam * 38);
  const goalDiff = totalGf - totalGa;

  // Pythagorean win percentage for soccer
  const exp = 1.95;
  const rawWinProb = Math.pow(gfm, exp) / (Math.pow(gfm, exp) + Math.pow(gam, exp));
  
  // Draws are a huge factor in soccer (~23% baseline)
  const drawProb = Math.max(0.12, 0.28 - Math.abs(rawWinProb - 0.5) * 0.25);
  const winProb = Math.max(0.02, rawWinProb * (1 - drawProb));
  const lossProb = Math.max(0.10, 1 - winProb - drawProb);

  let wins = Math.round(winProb * 38);
  let draws = Math.round(drawProb * 38);
  if (wins + draws > 38) draws = 38 - wins;
  let losses = 38 - wins - draws;

  const points = (wins * 3) + draws;

  // Month breakdown (38 matches across 5 stages)
  const stages = [
    { name:'Aug – Oct (Opening Skid)', g:10, pct:0.26 },
    { name:'Nov – Dec (Winter Slump)', g:9, pct:0.24 },
    { name:'Jan – Feb (Transfer Turmoil)', g:8, pct:0.21 },
    { name:'Mar – Apr (Relegation Dogfight)', g:8, pct:0.21 },
    { name:'May (Final Collapse)', g:3, pct:0.08 }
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
