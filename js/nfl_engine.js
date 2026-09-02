"use strict";

const NFL_POS_LABEL = {0:'QB', 1:'RB', 2:'WR', 3:'TE', 4:'OL', 5:'DL', 6:'LB', 7:'CB', 8:'S', 9:'K'};

const NFL_OFF_SLOTS = [
  { kind:'OFF', code:0, label:'QB', name:'Quarterback', starter:true },
  { kind:'OFF', code:1, label:'RB', name:'Running Back', starter:true },
  { kind:'OFF', code:2, label:'WR1', name:'Wide Receiver 1', starter:true },
  { kind:'OFF', code:2, label:'WR2', name:'Wide Receiver 2', starter:true },
  { kind:'OFF', code:3, label:'TE', name:'Tight End', starter:true },
  { kind:'OFF', code:4, label:'OL', name:'Offensive Line', starter:true }
];

const NFL_DEF_SLOTS = [
  { kind:'DEF', code:5, label:'DL', name:'Defensive Line', starter:true },
  { kind:'DEF', code:6, label:'LB', name:'Linebacker', starter:true },
  { kind:'DEF', code:7, label:'CB1', name:'Cornerback 1', starter:true },
  { kind:'DEF', code:7, label:'CB2', name:'Cornerback 2', starter:true },
  { kind:'DEF', code:8, label:'S', name:'Safety', starter:true },
  { kind:'DEF', code:9, label:'K', name:'Kicker / Specialist', starter:false }
];

const NFL_ROSTER_SLOTS = [...NFL_OFF_SLOTS, ...NFL_DEF_SLOTS];

const NFL_FUTILITY_LORE = [
  "In 2008, the Detroit Lions became the first team in NFL history to finish 0–16, getting outscored by 249 points.",
  "John McKay on the 1976 Buccaneers (0–14): \"What do you think of your team's execution? I'm in favor of it.\"",
  "Dan Orlovsky famously ran out of the back of his own end zone for a safety in a 2-point loss during the 2008 0-16 campaign.",
  "Hue Jackson compiled a 1–31 record with the Cleveland Browns (2016–2017) before jumping into Lake Erie as promised.",
  "Matt Millen served as Lions GM for 8 years, posting a 31–97 record while drafting three consecutive first-round wide receivers.",
  "Jim Marshall recovered a fumble for the Vikings in 1964 and ran 66 yards the wrong way into his own end zone for a safety.",
  "In 1990, the New England Patriots finished 1–15, scoring just 11.3 points per game and losing 14 straight to end the year.",
  "Nathan Peterman threw 5 interceptions in the first half of his first career start for the Buffalo Bills in 2017.",
  "Leon Lett prematurely celebrated a 64-yard fumble return in Super Bowl XXVII and had the ball stripped by Don Beebe at the 1-yard line.",
  "The 1980 New Orleans Saints (1–15) inspired fans to wear brown paper bags over their heads labeled the 'Aints.'",
  "Garo Yepremian's botched field goal pass attempt in Super Bowl VII resulted in a Redskins fumble return touchdown."
];

const NFL_SHOWDOWN_BENCHMARKS = {
  lions08: {
    name: '2008 Detroit Lions',
    year: 2008,
    rec: '0–16',
    oppg: 16.8,
    dppg: 32.3,
    desc: 'The original 0–16 disaster. Surrendered 517 total points under Rod Marinelli.',
    lineup: [
      { name:'Dan Orlovsky', pos:'QB', stat:'1,616 YDS, 8 TD, 8 INT, 72.6 RTG' },
      { name:'Kevin Smith', pos:'RB', stat:'976 YDS, 8 TD, 4.1 YPC' },
      { name:'Calvin Johnson', pos:'WR', stat:'1,331 YDS, 12 TD, 17.1 YPR' },
      { name:'Shaun McDonald', pos:'WR', stat:'332 YDS, 1 TD, 9.5 YPR' },
      { name:'Michael Gaines', pos:'TE', stat:'321 YDS, 2 TD, 11.1 YPR' },
      { name:'Gosder Cherilus', pos:'OL', stat:'11.5 sacks allowed at RT' },
      { name:'Cliff Avril', pos:'DL', stat:'23 TKL, 5.0 SACK' },
      { name:'Ernie Sims', pos:'LB', stat:'113 TKL, 1.0 SACK' },
      { name:'Leigh Bodden', pos:'CB', stat:'69 TKL, 1 INT' },
      { name:'Daniel Bullocks', pos:'S', stat:'72 TKL, 1 INT' },
      { name:'Jason Hanson', pos:'K', stat:'21/22 FG (95.5%)' }
    ]
  },
  browns17: {
    name: '2017 Cleveland Browns',
    year: 2017,
    rec: '0–16',
    oppg: 14.6,
    dppg: 25.6,
    desc: 'The second 0–16 squad in NFL history. Committed 41 turnovers under Hue Jackson.',
    lineup: [
      { name:'DeShone Kizer', pos:'QB', stat:'2,894 YDS, 11 TD, 22 INT, 60.5 RTG' },
      { name:'Isaiah Crowell', pos:'RB', stat:'853 YDS, 2 TD, 4.1 YPC' },
      { name:'Josh Gordon', pos:'WR', stat:'335 YDS, 1 TD, 18.6 YPR' },
      { name:'Duke Johnson', pos:'WR', stat:'348 YDS, 4 TD, 4.2 YPC' },
      { name:'Seth DeValve', pos:'TE', stat:'395 YDS, 1 TD, 12.0 YPR' },
      { name:'Joe Thomas', pos:'OL', stat:'10,363 consecutive snaps ended in Wk 7' },
      { name:'Myles Garrett', pos:'DL', stat:'31 TKL, 7.0 SACK' },
      { name:'Christian Kirksey', pos:'LB', stat:'138 TKL, 2.5 SACK' },
      { name:'Jamar Taylor', pos:'CB', stat:'62 TKL, 0 INT' },
      { name:'Jabrill Peppers', pos:'S', stat:'57 TKL, 1 INT' },
      { name:'Zane Gonzalez', pos:'K', stat:'15/20 FG (75.0%)' }
    ]
  },
  bucs76: {
    name: '1976 Tampa Bay Buccaneers',
    year: 1976,
    rec: '0–14',
    oppg: 8.9,
    dppg: 29.4,
    desc: 'Expansion nightmare. Shut out 5 times in 14 games while losing first 26 in franchise history.',
    lineup: [
      { name:'Steve Spurrier', pos:'QB', stat:'1,624 YDS, 7 TD, 12 INT, 52.6 RTG' },
      { name:'Ricky Bell', pos:'RB', stat:'436 YDS, 1 TD, 2.9 YPC' },
      { name:'Morris Owens', pos:'WR', stat:'542 YDS, 3 TD, 18.1 YPR' },
      { name:'Isaac Hagins', pos:'WR', stat:'242 YDS, 1 TD, 12.1 YPR' },
      { name:'Bob Moore', pos:'TE', stat:'189 YDS, 1 TD, 9.0 YPR' },
      { name:'Dave Reavis', pos:'OL', stat:'Surrendered 42 team sacks' },
      { name:'Lee Roy Selmon', pos:'DL', stat:'78 TKL, 5.0 SACK' },
      { name:'Dewey Selmon', pos:'LB', stat:'84 TKL, 1.0 SACK' },
      { name:'Mike Washington', pos:'CB', stat:'49 TKL, 3 INT' },
      { name:'Mark Cotney', pos:'S', stat:'65 TKL, 2 INT' },
      { name:'Mirro Roder', pos:'K', stat:'7/15 FG (46.7%)' }
    ]
  },
  dolphins72: {
    name: '1972 Miami Dolphins',
    year: 1972,
    rec: '14–0 (17–0)',
    oppg: 27.5,
    dppg: 12.2,
    desc: 'The only perfect, undefeated and untied season in NFL history.',
    lineup: [
      { name:'Bob Griese', pos:'QB', stat:'1,360 YDS, 12 TD, 5 INT, 79.5 RTG' },
      { name:'Larry Csonka', pos:'RB', stat:'1,117 YDS, 6 TD, 5.2 YPC' },
      { name:'Mercury Morris', pos:'RB', stat:'1,000 YDS, 12 TD, 5.3 YPC' },
      { name:'Paul Warfield', pos:'WR', stat:'606 YDS, 3 TD, 20.9 YPR' },
      { name:'Jim Mandich', pos:'TE', stat:'168 YDS, 3 TD, 15.3 YPR' },
      { name:'Larry Little', pos:'OL', stat:'All-Pro HOF Pulling Guard' },
      { name:'Manny Fernandez', pos:'DL', stat:'68 TKL, 6.0 SACK' },
      { name:'Nick Buoniconti', pos:'LB', stat:'94 TKL, 2.0 SACK' },
      { name:'Curtis Johnson', pos:'CB', stat:'48 TKL, 3 INT' },
      { name:'Jake Scott', pos:'S', stat:'62 TKL, 5 INT, Super Bowl MVP' },
      { name:'Garo Yepremian', pos:'K', stat:'24/37 FG (64.9%)' }
    ]
  },
  bears85: {
    name: '1985 Chicago Bears',
    year: 1985,
    rec: '15–1',
    oppg: 28.5,
    dppg: 12.4,
    desc: "Buddy Ryan's '46 Defense' and Walter Payton. Allowed only 10 points in entire postseason.",
    lineup: [
      { name:'Jim McMahon', pos:'QB', stat:'2,392 YDS, 15 TD, 11 INT, 82.6 RTG' },
      { name:'Walter Payton', pos:'RB', stat:'1,551 YDS, 9 TD, 4.8 YPC' },
      { name:'Willie Gault', pos:'WR', stat:'704 YDS, 1 TD, 21.3 YPR' },
      { name:'Dennis McKinnon', pos:'WR', stat:'555 YDS, 7 TD, 17.3 YPR' },
      { name:'Emery Moorehead', pos:'TE', stat:'481 YDS, 1 TD, 13.7 YPR' },
      { name:'Jimbo Covert', pos:'OL', stat:'All-Pro HOF Left Tackle' },
      { name:'Richard Dent', pos:'DL', stat:'68 TKL, 17.0 SACK, SB MVP' },
      { name:'Mike Singletary', pos:'LB', stat:'109 TKL, 3.0 SACK, DPOY' },
      { name:'Mike Richardson', pos:'CB', stat:'46 TKL, 4 INT' },
      { name:'Gary Fencik', pos:'S', stat:'77 TKL, 5 INT' },
      { name:'Kevin Butler', pos:'K', stat:'29/36 FG (80.6%)' }
    ]
  },
  patriots07: {
    name: '2007 New England Patriots',
    year: 2007,
    rec: '16–0',
    oppg: 36.8,
    dppg: 17.1,
    desc: 'The greatest regular-season offense in modern NFL history. Brady 50 TDs, Moss 23 TDs.',
    lineup: [
      { name:'Tom Brady', pos:'QB', stat:'4,806 YDS, 50 TD, 8 INT, 117.2 RTG' },
      { name:'Laurence Maroney', pos:'RB', stat:'835 YDS, 6 TD, 4.5 YPC' },
      { name:'Randy Moss', pos:'WR', stat:'1,493 YDS, 23 TD, 15.2 YPR' },
      { name:'Wes Welker', pos:'WR', stat:'1,175 YDS, 8 TD, 112 REC' },
      { name:'Benjamin Watson', pos:'TE', stat:'389 YDS, 6 TD, 10.8 YPR' },
      { name:'Matt Light', pos:'OL', stat:'All-Pro Blindside Tackle' },
      { name:'Vince Wilfork', pos:'DL', stat:'48 TKL, 2.0 SACK' },
      { name:'Mike Vrabel', pos:'LB', stat:'77 TKL, 12.5 SACK' },
      { name:'Asante Samuel', pos:'CB', stat:'45 TKL, 6 INT' },
      { name:'Rodney Harrison', pos:'S', stat:'79 TKL, 1 INT' },
      { name:'Stephen Gostkowski', pos:'K', stat:'21/24 FG (87.5%)' }
    ]
  }
};

// NFL 16-Game Season Simulation Engine
function simulateNFLSeason(draftState) {
  const allSlots = [...(draftState.lineup.OFF || []), ...(draftState.lineup.DEF || []), ...(draftState.lineup.F || [])];
  const players = allSlots.map(s => s.player).filter(Boolean);
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  // Extract key positions
  const qbSlot = allSlots.find(s => s.code === 0 && s.player);
  const qb = qbSlot ? qbSlot.player : null;
  const qbRtg = qb ? (qb.p[5] || 600) / 10 : 65.0;
  const qbInt = qb ? qb.p[4] || 15 : 15;
  const qbTd = qb ? qb.p[3] || 10 : 10;

  // Rushing metrics
  const rbSlots = allSlots.filter(s => s.code === 1 && s.player);
  let totalRushYds = 0;
  let totalFumbles = 0;
  rbSlots.forEach(s => {
    totalRushYds += (s.player.p[6] || 600);
    totalFumbles += (s.player.p[8] || 3);
  });

  // Defensive pressure and secondary
  const defSlots = allSlots.filter(s => (s.code >= 5 && s.code <= 8) && s.player);
  let totalSacks = 0;
  let totalTakeaways = 0;
  defSlots.forEach(s => {
    totalSacks += (s.player.p[10] || 20) / 10;
    totalTakeaways += (s.player.p[4] || 1);
  });

  // Front office / Coaching tactical modifiers
  let staffOffMod = 0;
  let staffDefMod = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 2) {
    staffOffMod -= 2.5;
    staffDefMod += 3.2;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 2) {
    staffOffMod -= 1.8;
  }

  // Calculate Points Scored Per Game (OPPG)
  // Baseline ~21.5 PPG
  const oppg = Math.max(7.5, Math.min(38.0, 21.5 + (qbRtg - 82.0) * 0.22 - (qbInt - 12) * 0.4 + (totalRushYds - 1400) * 0.003 - totalFumbles * 0.5 + staffOffMod));

  // Calculate Points Allowed Per Game (DPPG)
  // Baseline ~21.5 PPG
  const dppg = Math.max(10.0, Math.min(36.0, 21.5 - (totalSacks - 25) * 0.25 - (totalTakeaways - 14) * 0.45 + staffDefMod));

  const pointDiff = oppg - dppg;

  // Pythagorean expectation for football: Win% = PPG^2.37 / (PPG^2.37 + OPPG^2.37)
  const exp = 2.37;
  const winPct = Math.pow(oppg, exp) / (Math.pow(oppg, exp) + Math.pow(dppg, exp));
  let wins = Math.round(winPct * 16);
  wins = Math.max(0, Math.min(16, wins));
  const losses = 16 - wins;

  // 4-Quarter Season Timeline (Weeks 1-4, 5-8, 9-12, 13-16)
  const quarters = [
    { name:'Weeks 1–4 (Opening Skid)', g:4, pct:0.25 },
    { name:'Weeks 5–8 (Mid-Season Slide)', g:4, pct:0.25 },
    { name:'Weeks 9–12 (November Chill)', g:4, pct:0.25 },
    { name:'Weeks 13–16 (December Collapse)', g:4, pct:0.25 }
  ];

  let remainingWins = wins;
  const monthResults = quarters.map((q, idx) => {
    let qW;
    if (idx === quarters.length - 1) {
      qW = remainingWins;
    } else {
      qW = Math.round(wins * q.pct);
      qW = Math.min(remainingWins, Math.max(0, qW));
      remainingWins -= qW;
    }
    const qL = q.g - qW;
    return { name: q.name, games: q.g, w: qW, l: qL };
  });

  return {
    wins,
    losses,
    oppg: oppg.toFixed(1),
    dppg: dppg.toFixed(1),
    pointDiff: (pointDiff * 16).toFixed(0),
    qbRating: qbRtg.toFixed(1),
    turnoverDiff: (totalTakeaways - qbInt - totalFumbles).toFixed(0),
    months: monthResults
  };
}
