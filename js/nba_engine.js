"use strict";

const NBA_POS_LABEL = {0:'PG', 1:'SG', 2:'SF', 3:'PF', 4:'C', 5:'6M', 6:'BN'};

const NBA_ROSTER_SLOTS = [
  { kind:'B', code:0, label:'PG', name:'Point Guard', starter:true },
  { kind:'B', code:1, label:'SG', name:'Shooting Guard', starter:true },
  { kind:'B', code:2, label:'SF', name:'Small Forward', starter:true },
  { kind:'B', code:3, label:'PF', name:'Power Forward', starter:true },
  { kind:'B', code:4, label:'C', name:'Center', starter:true },
  { kind:'B', code:5, label:'6M', name:'Sixth Man', starter:false },
  { kind:'B', code:1, label:'G', name:'Backup Guard', starter:false },
  { kind:'B', code:2, label:'F', name:'Backup Forward', starter:false },
  { kind:'B', code:4, label:'C', name:'Backup Big', starter:false },
  { kind:'B', code:6, label:'UT', name:'Bench Scrub', starter:false }
];

const NBA_FUTILITY_LORE = [
  "The 2011-12 Charlotte Bobcats finished 7–59 (.106), the lowest winning percentage in NBA history.",
  "The 1972-73 Philadelphia 76ers started 4–58 and finished 9–73 under head coach Roy Rubin.",
  "Tony Snell once played 28 minutes for the Milwaukee Bucks and recorded 0 PTS, 0 REB, 0 AST, 0 STL, and 0 BLK.",
  "The 2023-24 Detroit Pistons lost 28 consecutive games in a single season, setting the all-time single-season NBA record.",
  "The 1992-93 Dallas Mavericks were 4–57 before winning 7 of their final 21 games to finish 11–71.",
  "In 2015, the Philadelphia 76ers lost 28 straight games across two seasons during the peak of 'The Process'.",
  "The 1997-98 Denver Nuggets lost 23 straight games and endured two separate 16+ game losing skids.",
  "In 2010, the New Jersey Nets started the season 0–18, setting the record for the worst start to an NBA season.",
  "Charles Barkley on the 2012 Bobcats: \"They don't need a coach, they need an exorcist.\"",
  "The 1970-71 Cleveland Cavaliers started their franchise history with 15 consecutive losses.",
  "Manute Bol once attempted 10 three-pointers in a single half for the Philadelphia 76ers, making only one.",
  "In 1996, the Toronto Raptors beat the 72-10 Chicago Bulls despite finishing 21–61 on the season."
];

const NBA_SHOWDOWN_BENCHMARKS = {
  bobcats: {
    name: '2012 Charlotte Bobcats',
    year: 2012,
    rec: '7–59',
    ortg: 95.2,
    drtg: 110.4,
    desc: 'The pinnacle of basketball futility (.106 win pct). Lost final 23 games.',
    lineup: [
      { name:'Kemba Walker', pos:'PG', stat:'12.1 PPG, 36.6% FG, 3.5 RPG' },
      { name:'Gerald Henderson', pos:'SG', stat:'15.1 PPG, 45.9% FG, 4.1 RPG' },
      { name:'Corey Maggette', pos:'SF', stat:'15.0 PPG, 37.3% FG, 3.9 RPG' },
      { name:'Tyrus Thomas', pos:'PF', stat:'7.3 PPG, 36.7% FG, 3.7 RPG' },
      { name:'Bismack Biyombo', pos:'C', stat:'5.2 PPG, 46.4% FG, 5.8 RPG' },
      { name:'DJ Augustin', pos:'6M', stat:'11.1 PPG, 37.6% FG, 6.4 APG' },
      { name:'Matt Carroll', pos:'G', stat:'2.7 PPG, 33.3% FG, 0.7 APG' },
      { name:'Byron Mullens', pos:'C', stat:'9.3 PPG, 42.5% FG, 5.0 RPG' }
    ]
  },
  sixers73: {
    name: '1973 Philadelphia 76ers',
    year: 1973,
    rec: '9–73',
    ortg: 92.4,
    drtg: 107.5,
    desc: 'The original 9-win catastrophe. Coach Roy Rubin went 4–47 before dismissal.',
    lineup: [
      { name:'Kevin Loughery', pos:'PG', stat:'13.9 PPG, 39.6% FG, 4.6 APG' },
      { name:'Freddie Carter', pos:'SG', stat:'20.0 PPG, 42.1% FG, 6.0 RPG' },
      { name:'John Trapp', pos:'SF', stat:'10.7 PPG, 41.0% FG, 4.8 RPG' },
      { name:'Manny Leaks', pos:'PF', stat:'11.0 PPG, 40.4% FG, 8.3 RPG' },
      { name:'Leroy Ellis', pos:'C', stat:'13.7 PPG, 44.1% FG, 10.8 RPG' },
      { name:'Tom Van Arsdale', pos:'6M', stat:'17.7 PPG, 40.3% FG, 6.2 RPG' },
      { name:'Jeff Halliburton', pos:'G', stat:'9.5 PPG, 43.5% FG, 2.2 APG' },
      { name:'Dale Schlueter', pos:'C', stat:'5.4 PPG, 41.4% FG, 4.5 RPG' }
    ]
  },
  mavs93: {
    name: '1993 Dallas Mavericks',
    year: 1993,
    rec: '11–71',
    ortg: 98.7,
    drtg: 114.7,
    desc: 'Started 4–57 before a late season miracle rally to avoid single-digit wins.',
    lineup: [
      { name:'Mike Iuzzolino', pos:'PG', stat:'8.7 PPG, 46.2% FG, 4.7 APG' },
      { name:'Jim Jackson', pos:'SG', stat:'16.3 PPG, 39.5% FG, 4.4 RPG' },
      { name:'Terry Davis', pos:'SF', stat:'12.7 PPG, 45.5% FG, 9.3 RPG' },
      { name:'Doug Smith', pos:'PF', stat:'10.4 PPG, 43.4% FG, 5.4 RPG' },
      { name:'Sean Rooks', pos:'C', stat:'13.5 PPG, 49.3% FG, 7.4 RPG' },
      { name:'Derek Harper', pos:'6M', stat:'18.2 PPG, 41.9% FG, 5.4 APG' },
      { name:'Tim Legler', pos:'G', stat:'9.6 PPG, 44.8% FG, 1.6 RPG' },
      { name:'Donald Hodge', pos:'C', stat:'5.0 PPG, 40.3% FG, 3.7 RPG' }
    ]
  },
  pistons24: {
    name: '2024 Detroit Pistons',
    year: 2024,
    rec: '14–68',
    ortg: 109.0,
    drtg: 118.0,
    desc: 'Set the all-time single-season losing streak record with 28 consecutive defeats.',
    lineup: [
      { name:'Cade Cunningham', pos:'PG', stat:'22.7 PPG, 44.9% FG, 7.5 APG' },
      { name:'Jaden Ivey', pos:'SG', stat:'15.4 PPG, 42.9% FG, 3.8 APG' },
      { name:'Ausar Thompson', pos:'SF', stat:'8.8 PPG, 48.3% FG, 6.4 RPG' },
      { name:'Isaiah Stewart', pos:'PF', stat:'10.9 PPG, 48.7% FG, 6.6 RPG' },
      { name:'Jalen Duren', pos:'C', stat:'13.8 PPG, 61.9% FG, 11.6 RPG' },
      { name:'Killian Hayes', pos:'6M', stat:'6.9 PPG, 41.3% FG, 4.9 APG' },
      { name:'Marcus Sasser', pos:'G', stat:'8.3 PPG, 42.8% FG, 3.3 APG' },
      { name:'James Wiseman', pos:'C', stat:'7.1 PPG, 61.3% FG, 5.3 RPG' }
    ]
  },
  bulls96: {
    name: '1996 Chicago Bulls',
    year: 1996,
    rec: '72–10',
    ortg: 115.2,
    drtg: 101.8,
    desc: "Jordan's 72-win dynasty. Ranked #1 in offense and #1 in defense.",
    lineup: [
      { name:'Ron Harper', pos:'PG', stat:'7.4 PPG, 46.3% FG, 2.6 APG' },
      { name:'Michael Jordan', pos:'SG', stat:'30.4 PPG, 49.5% FG, 6.6 RPG' },
      { name:'Scottie Pippen', pos:'SF', stat:'19.4 PPG, 46.3% FG, 5.9 APG' },
      { name:'Dennis Rodman', pos:'PF', stat:'5.5 PPG, 48.0% FG, 14.9 RPG' },
      { name:'Luc Longley', pos:'C', stat:'9.1 PPG, 48.2% FG, 5.1 RPG' },
      { name:'Toni Kukoc', pos:'6M', stat:'13.1 PPG, 49.0% FG, 4.0 RPG' },
      { name:'Steve Kerr', pos:'G', stat:'8.4 PPG, 50.6% FG, 51.5% 3P' },
      { name:'Bill Wennington', pos:'C', stat:'5.3 PPG, 49.3% FG, 2.5 RPG' }
    ]
  },
  warriors16: {
    name: '2016 Golden State Warriors',
    year: 2016,
    rec: '73–9',
    ortg: 114.5,
    drtg: 103.8,
    desc: 'The greatest regular season in NBA history. 73 wins and 1,077 made 3-pointers.',
    lineup: [
      { name:'Stephen Curry', pos:'PG', stat:'30.1 PPG, 50.4% FG, 45.4% 3P' },
      { name:'Klay Thompson', pos:'SG', stat:'22.1 PPG, 47.0% FG, 42.5% 3P' },
      { name:'Harrison Barnes', pos:'SF', stat:'11.7 PPG, 46.6% FG, 4.9 RPG' },
      { name:'Draymond Green', pos:'PF', stat:'14.0 PPG, 49.0% FG, 9.5 RPG, 7.4 APG' },
      { name:'Andrew Bogut', pos:'C', stat:'5.4 PPG, 62.7% FG, 7.0 RPG' },
      { name:'Andre Iguodala', pos:'6M', stat:'7.0 PPG, 47.8% FG, 3.4 APG' },
      { name:'Shaun Livingston', pos:'G', stat:'6.3 PPG, 53.6% FG, 3.0 APG' },
      { name:'Festus Ezeli', pos:'C', stat:'7.0 PPG, 54.8% FG, 5.6 RPG' }
    ]
  }
};

// NBA Season Simulation Engine (82-Game Campaign)
function simulateNBASeason(draftState) {
  const players = draftState.lineup.B.map(s => s.player).filter(Boolean);
  const gmPl = draftState.lineup.GM && draftState.lineup.GM[0] ? draftState.lineup.GM[0].player : null;
  const coachPl = draftState.lineup.COACH && draftState.lineup.COACH[0] ? draftState.lineup.COACH[0].player : null;

  let starterTsSum = 0;
  let starterCount = 0;
  let benchTsSum = 0;
  let benchCount = 0;

  let totalPpg = 0;
  let totalTov = 0;
  let totalPlusMinus = 0;
  let totalFgPct = 0;

  draftState.lineup.B.forEach((slot, idx) => {
    const p = slot.player;
    if (!p) return;
    const ts = (p.p[11] || 500) / 1000;
    const ppg = (p.p[2] || 100) / 10;
    const tov = (p.p[8] || 20) / 10;
    const pm = (p.p[10] || -50) / 10;
    const fg = (p.p[5] || 420) / 1000;

    totalPpg += ppg;
    totalTov += tov;
    totalPlusMinus += pm;
    totalFgPct += fg;

    if (slot.starter) {
      starterTsSum += ts;
      starterCount++;
    } else {
      benchTsSum += ts;
      benchCount++;
    }
  });

  const avgStarterTs = starterCount > 0 ? starterTsSum / starterCount : 0.500;
  const avgBenchTs = benchCount > 0 ? benchTsSum / benchCount : 0.480;
  const weightedTs = avgStarterTs * 0.70 + avgBenchTs * 0.30;
  const avgFg = players.length > 0 ? totalFgPct / players.length : 0.420;

  // Front office / Coaching tactical modifiers
  let gmCoachOrtgModifier = 0;
  let gmCoachDrtgModifier = 0;
  if (coachPl && coachPl.src && coachPl.src.w <= 15) {
    gmCoachOrtgModifier -= 1.8;
    gmCoachDrtgModifier += 2.2;
  }
  if (gmPl && gmPl.src && gmPl.src.w <= 15) {
    gmCoachOrtgModifier -= 1.2;
  }

  // Calculate Team Offensive Rating (Points per 100 possessions)
  // League baseline ~106.0
  const ortg = Math.max(88.0, Math.min(118.0, 106.0 + (weightedTs - 0.535) * 140 - (totalTov - 16) * 1.2 + gmCoachOrtgModifier));
  
  // Calculate Team Defensive Rating
  // Base defense around individual defensive net plus/minus
  const avgPm = players.length > 0 ? totalPlusMinus / players.length : -8.0;
  const drtg = Math.max(98.0, Math.min(120.0, 106.0 - avgPm * 0.85 + gmCoachDrtgModifier));

  const netRating = ortg - drtg;

  // Logistic win percentage formula based on NBA Net Rating
  // Win% = 1 / (1 + 10^(-NetRating / 14.5))
  const winPct = 1 / (1 + Math.pow(10, -netRating / 14.5));
  let wins = Math.round(winPct * 82);
  wins = Math.max(0, Math.min(82, wins));
  const losses = 82 - wins;

  const pointsFor = (ortg * 0.98).toFixed(1);
  const pointsAgainst = (drtg * 0.98).toFixed(1);

  // Month breakdown (82 games across 6 months)
  const months = [
    { name:'Oct / Nov', g:18, pct:0.22 },
    { name:'December', g:15, pct:0.18 },
    { name:'January', g:15, pct:0.18 },
    { name:'February', g:12, pct:0.15 },
    { name:'March', g:16, pct:0.20 },
    { name:'April', g:6, pct:0.07 }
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
    ortg: ortg.toFixed(1),
    drtg: drtg.toFixed(1),
    netRating: netRating.toFixed(1),
    pointsFor,
    pointsAgainst,
    teamFgPct: (avgFg * 100).toFixed(1),
    teamTsPct: (weightedTs * 100).toFixed(1),
    months: monthResults
  };
}
