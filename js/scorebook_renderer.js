"use strict";

// Generate Baseball Diamond SVG Scorebook Cell
function renderBaseballCellSVG(ab) {
  if (!ab) return '<div class="sb-atbat"></div>';
  const notClass = ab.res === 'K' || ab.res === 'ꓘ' ? 'strikeout' : (ab.res.includes('1B')||ab.res.includes('2B')||ab.res.includes('HR') ? 'hit' : (ab.res === 'BB' ? 'walk' : ''));
  const dotHtml = ab.x && ab.y ? `<div class="sb-spray-dot" style="left:${ab.x}%;top:${ab.y}%"></div>` : '';

  return `
    <div class="sb-atbat">
      <svg class="sb-diamond-svg" viewBox="0 0 40 40">
        <polygon points="20,4 36,20 20,36 4,20" fill="none" stroke="#bbb" stroke-width="1.2" />
        ${ab.hitBase >= 1 ? '<line x1="20" y1="36" x2="36" y2="20" stroke="#1e6b3a" stroke-width="2.2" />' : ''}
        ${ab.hitBase >= 2 ? '<line x1="36" y1="20" x2="20" y2="4" stroke="#1e6b3a" stroke-width="2.2" />' : ''}
        ${ab.hitBase >= 3 ? '<line x1="20" y1="4" x2="4" y2="20" stroke="#1e6b3a" stroke-width="2.2" />' : ''}
        ${ab.hitBase >= 4 ? '<line x1="4" y1="20" x2="20" y2="36" stroke="#1e6b3a" stroke-width="2.2" fill="#d4edda" />' : ''}
        ${ab.run ? '<circle cx="20" cy="20" r="4.5" fill="#1e6b3a" />' : ''}
      </svg>
      ${dotHtml}
      <div class="sb-notation ${notClass}">${ab.res}</div>
      ${ab.outNum ? `<span class="sb-out-badge">${ab.outNum}</span>` : ''}
    </div>
  `;
}

// Generate Realistic Baseball Game Scorebook Data
function generateBaseballGameData(teamAName, teamBName, teamAPlayers, teamBPlayers) {
  const innings = 9;
  const teamABox = teamAPlayers.map((p, i) => ({
    name: p.name,
    pos: p.pos || 'OF',
    stat: p.stat || '',
    abs: []
  }));
  const teamBBox = teamBPlayers.map((p, i) => ({
    name: p.name,
    pos: p.pos || 'OF',
    stat: p.stat || '',
    abs: []
  }));

  let aRuns = 0, aHits = 0, aErrors = 2;
  let bRuns = 0, bHits = 0, bErrors = 0;

  const aInnScores = [];
  const bInnScores = [];

  for (let inn = 1; inn <= innings; inn++) {
    const aR = Math.random() < 0.25 ? 1 : 0;
    const bR = Math.random() < 0.45 ? (Math.random() < 0.3 ? 2 : 1) : 0;
    aInnScores.push(aR);
    bInnScores.push(bR);
    aRuns += aR;
    bRuns += bR;
  }

  // Populate at-bats
  [teamABox, teamBBox].forEach((box, tIdx) => {
    box.forEach((p) => {
      for (let inn = 1; inn <= 4; inn++) {
        const rand = Math.random();
        let res = 'F8', hitBase = 0, run = false;
        if (rand < 0.35) res = 'K';
        else if (rand < 0.55) res = '4-3';
        else if (rand < 0.70) res = '6-3';
        else if (rand < 0.85) { res = '1B'; hitBase = 1; if (Math.random() < 0.2) run = true; }
        else if (rand < 0.95) { res = 'BB'; hitBase = 1; }
        else { res = '2B'; hitBase = 2; run = true; }

        if (res === '1B' || res === '2B' || res === 'HR') {
          if (tIdx === 0) aHits++; else bHits++;
        }
        p.abs.push({ res, hitBase, run, outNum: res.includes('3') || res.includes('8') || res === 'K' ? '①' : '' });
      }
    });
  });

  return {
    sport: 'mlb',
    teamA: teamAName,
    teamB: teamBName,
    aRuns, aHits, aErrors,
    bRuns: Math.max(aRuns + 1, bRuns), bHits: Math.max(aHits + 2, bHits), bErrors,
    aInnScores,
    bInnScores,
    teamABox,
    teamBBox
  };
}

// Generate Realistic Basketball Game Scorebook Data (NBA & WNBA)
function generateBasketballGameData(teamAName, teamBName, teamAPlayers, teamBPlayers, isWNBA = false) {
  const teamABox = teamAPlayers.map((p, idx) => {
    const ppg = p.p ? (p.p[2] / 10) : (isWNBA ? 8 : 10);
    const fgPct = p.p ? (p.p[5] / 1000) : 0.39;
    const fga = Math.max(4, Math.round(ppg * 0.9));
    const fgm = Math.max(1, Math.round(fga * fgPct));
    const fta = Math.max(1, Math.round(ppg * 0.3));
    const ftm = Math.max(0, Math.round(fta * 0.7));
    const pts = (fgm * 2) + ftm;
    const fouls = Math.min(6, Math.floor(Math.random() * 5) + 1);

    return {
      num: 10 + idx * 3,
      name: p.name,
      pos: p.pos || 'G',
      fgm,
      fga,
      ftm,
      fta,
      fouls,
      reb: Math.floor(Math.random() * 6) + 1,
      ast: Math.floor(Math.random() * 5),
      tov: Math.floor(Math.random() * 4) + 1,
      pts,
      pm: -(Math.floor(Math.random() * 18) + 4)
    };
  });

  const teamBBox = teamBPlayers.map((p, idx) => {
    const pts = Math.floor(Math.random() * (isWNBA ? 12 : 16)) + 6;
    const fga = Math.floor(Math.random() * 8) + 6;
    const fgm = Math.floor(fga * 0.52);
    return {
      num: 20 + idx * 4,
      name: p.name,
      pos: p.pos || 'F',
      fgm,
      fga,
      ftm: 3,
      fta: 4,
      fouls: Math.floor(Math.random() * 4) + 1,
      reb: Math.floor(Math.random() * 8) + 2,
      ast: Math.floor(Math.random() * 6) + 1,
      tov: Math.floor(Math.random() * 2),
      pts,
      pm: +(Math.floor(Math.random() * 18) + 4)
    };
  });

  const totA = teamABox.reduce((acc, p) => acc + p.pts, 0);
  const totB = Math.max(totA + (isWNBA ? 14 : 18), teamBBox.reduce((acc, p) => acc + p.pts, 0));

  // Quarter scores
  const qA = [Math.round(totA * 0.23), Math.round(totA * 0.26), Math.round(totA * 0.22), 0];
  qA[3] = totA - (qA[0] + qA[1] + qA[2]);

  const qB = [Math.round(totB * 0.25), Math.round(totB * 0.27), Math.round(totB * 0.24), 0];
  qB[3] = totB - (qB[0] + qB[1] + qB[2]);

  return {
    sport: isWNBA ? 'wnba' : 'nba',
    teamA: teamAName,
    teamB: teamBName,
    totA,
    totB,
    qA,
    qB,
    teamABox,
    teamBBox
  };
}

// Generate Realistic NFL Football Scorebook & Drive Chart Data
function generateFootballGameData(teamAName, teamBName, teamAPlayers, teamBPlayers) {
  const teamABox = teamAPlayers.map((p, idx) => {
    const isPasser = p.pos === 'QB';
    const isRusher = p.pos === 'RB';
    const isReceiver = p.pos === 'WR' || p.pos === 'TE';
    const isDefense = ['DL','DE','LB','CB','S'].includes(p.pos);

    return {
      num: 10 + idx * 7,
      name: p.name,
      pos: p.pos || 'ATH',
      statLine: isPasser ? `${Math.floor(Math.random()*8)+9}/28, 112 YDS, 0 TD, 3 INT, 5 Sacks` :
                isRusher ? `14 ATT, 31 YDS (2.2 AVG), 0 TD, 1 FUM` :
                isReceiver ? `2 REC, 18 YDS, 4 Targets, 2 Drops` :
                isDefense ? `3 Tackles, 0 Sacks, 1 Pass Interference Penalty` :
                `Played 48 snaps, allowed 3 QB hurries`
    };
  });

  const drives = [
    { qtr: 'Q1', drive: '1st & 10 at OWN 25', plays: '3 plays, -4 yds (0:52)', result: 'PUNT (Shanked 28 yds)' },
    { qtr: 'Q1', drive: '1st & 10 at OWN 12', plays: '4 plays, 9 yds (1:45)', result: 'INTERCEPTION (Pick-Six Opp TD)' },
    { qtr: 'Q2', drive: '1st & 10 at OWN 20', plays: '3 plays, 2 yds (1:10)', result: 'PUNT' },
    { qtr: 'Q2', drive: '1st & 10 at OWN 38', plays: '6 plays, 18 yds (2:40)', result: 'TURNOVER ON DOWNS (4th & 1 Stuffed)' },
    { qtr: 'Q3', drive: '1st & 10 at OWN 1', plays: '1 play, -1 yd (0:08)', result: 'SAFETY (Sacked in Endzone)' },
    { qtr: 'Q3', drive: '1st & 10 at OWN 30', plays: '5 plays, 42 yds (2:20)', result: 'MISSED FG (38 Yds Wide Left)' },
    { qtr: 'Q4', drive: '1st & 10 at OWN 25', plays: '3 plays, -8 yds (1:15)', result: 'FUMBLE (Lost at OWN 17)' },
    { qtr: 'Q4', drive: '1st & 10 at OWN 20', plays: '8 plays, 55 yds (3:10)', result: 'FIELD GOAL (Garbage Time 28 Yds)' }
  ];

  const qA = [0, 0, 0, 3];
  const qB = [14, 10, 9, 7];
  const totA = 3;
  const totB = 40;

  return {
    sport: 'nfl',
    teamA: teamAName,
    teamB: teamBName,
    totA,
    totB,
    qA,
    qB,
    drives,
    teamABox
  };
}

// Generate Realistic NHL Hockey Game Sheet Data
function generateHockeyGameData(teamAName, teamBName, teamAPlayers, teamBPlayers) {
  const teamABox = teamAPlayers.map((p, idx) => {
    const isGoalie = p.pos === 'G';
    const isDefense = p.pos === 'D';
    return {
      num: 8 + idx * 5,
      name: p.name,
      pos: p.pos || 'F',
      statLine: isGoalie ? `38 Saves / 44 Shots (.864 SV%), 6 GA, 60:00 TOI` :
                isDefense ? `0 G, 0 A, -4 +/-, 2 PIM (Holding), 18:24 TOI` :
                `0 G, 0 A, -3 +/-, 1 Shot, 4 Giveaways, 14:10 TOI`
    };
  });

  const pA = [0, 1, 0];
  const pB = [2, 3, 2];
  const totA = 1;
  const totB = 7;
  const sogA = 14;
  const sogB = 45;

  const penalties = [
    { period: '1st 04:12', player: 'Slashing (2 Min)', team: teamAName, ppResult: 'Power Play Goal Scored' },
    { period: '1st 14:48', player: 'Too Many Men on Ice (2 Min)', team: teamAName, ppResult: 'Penalty Killed' },
    { period: '2nd 08:30', player: 'High Sticking (4 Min Double Minor)', team: teamAName, ppResult: 'Power Play Goal Scored' },
    { period: '3rd 12:15', player: 'Delay of Game (Puck over glass)', team: teamAName, ppResult: 'Power Play Goal Scored' }
  ];

  return {
    sport: 'nhl',
    teamA: teamAName,
    teamB: teamBName,
    totA,
    totB,
    pA,
    pB,
    sogA,
    sogB,
    penalties,
    teamABox
  };
}

// Render Baseball Scorebook HTML into DOM
function renderBaseballScorebookHTML(data) {
  let tableRows = '';
  data.teamABox.forEach(p => {
    let cells = '';
    p.abs.forEach(ab => {
      cells += `<td>${renderBaseballCellSVG(ab)}</td>`;
    });
    for (let c = p.abs.length; c < 9; c++) {
      cells += '<td><div class="sb-atbat"></div></td>';
    }
    tableRows += `
      <tr>
        <td class="sb-player-col">
          <div class="sb-p-name">${p.name}</div>
          <div class="sb-p-pos">${p.pos}</div>
        </td>
        ${cells}
      </tr>
    `;
  });

  return `
    <div class="scorebook-container">
      <div class="sb-header">
        <div>
          <div class="sb-title">⚾ OFFICIAL BASEBALL SCOREBOOK</div>
          <div class="sb-meta">${data.teamA} @ ${data.teamB} · Regular Season Play</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#b83b3b">
          FINAL: ${data.teamB} ${data.bRuns}, ${data.teamA} ${data.aRuns}
        </div>
      </div>

      <!-- Line Score -->
      <table class="linescore-table">
        <thead>
          <tr>
            <th class="t-name">Team</th>
            <th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th>
            <th class="tot">R</th><th class="tot">H</th><th class="tot">E</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            ${data.aInnScores.map(s => `<td>${s}</td>`).join('')}
            <td class="tot">${data.aRuns}</td>
            <td class="tot">${data.aHits}</td>
            <td class="tot">${data.aErrors}</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            ${data.bInnScores.map(s => `<td>${s}</td>`).join('')}
            <td class="tot">${data.bRuns}</td>
            <td class="tot">${data.bHits}</td>
            <td class="tot">${data.bErrors}</td>
          </tr>
        </tbody>
      </table>

      <!-- Inning-by-Inning Scorebook Grid -->
      <div style="overflow-x:auto">
        <table class="sb-grid">
          <thead>
            <tr>
              <th style="width:160px;text-align:left;padding-left:8px">BATTER / POS</th>
              <th>INNING 1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Render Basketball Official Scorebook HTML (NBA & WNBA)
function renderBasketballScorebookHTML(data) {
  const isWNBA = data.sport === 'wnba';
  let playerRows = '';
  data.teamABox.forEach(p => {
    let foulsHtml = '';
    for (let f = 1; f <= 6; f++) {
      const isFouled = f <= p.fouls;
      const isDq = f === 6 && p.fouls >= 6;
      foulsHtml += `<span class="foul-p ${isDq ? 'dq' : (isFouled ? 'f' : '')}">${f}</span>`;
    }

    const fgPct = p.fga > 0 ? ((p.fgm / p.fga) * 100).toFixed(1) + '%' : '0.0%';
    const isClank = (p.fgm / Math.max(1, p.fga)) < 0.40;

    playerRows += `
      <tr>
        <td class="p-info">#${p.num} ${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.fgm}–${p.fga}</td>
        <td class="${isClank ? 'clank-pct' : ''}">${fgPct}</td>
        <td>${p.ftm}–${p.fta}</td>
        <td>${p.reb}</td>
        <td>${p.ast}</td>
        <td>${p.tov}</td>
        <td><div class="foul-box">${foulsHtml}</div></td>
        <td>${p.pm > 0 ? '+'+p.pm : p.pm}</td>
        <td class="pts-tot">${p.pts}</td>
      </tr>
    `;
  });

  // Running Score ticks
  let runningScoreTicks = '';
  for (let s = 1; s <= (isWNBA ? 90 : 110); s++) {
    const isA = s <= data.totA && s % 3 === 0;
    const isB = s <= data.totB && s % 2 === 0;
    const cls = isA ? 'scored-a' : (isB ? 'scored-b' : '');
    runningScoreTicks += `<div class="nba-rs-tick ${cls}">${s}</div>`;
  }

  return `
    <div class="nba-scorebook">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">🏀 OFFICIAL ${isWNBA ? 'WNBA' : 'NBA'} BASKETBALL SCOREBOOK & BOX SHEET</div>
          <div class="nba-sb-meta">${data.teamA} (Visitor) vs ${data.teamB} (Home) · Official Game Ledger</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          FINAL: ${data.teamB} ${data.totB}, ${data.teamA} ${data.totA}
        </div>
      </div>

      <!-- Quarter Linescore Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">Team</th>
            <th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th>
            <th class="tot">FINAL</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>${data.qA[0]}</td><td>${data.qA[1]}</td><td>${data.qA[2]}</td><td>${data.qA[3]}</td>
            <td class="tot">${data.totA}</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>${data.qB[0]}</td><td>${data.qB[1]}</td><td>${data.qB[2]}</td><td>${data.qB[3]}</td>
            <td class="tot">${data.totB}</td>
          </tr>
        </tbody>
      </table>

      <!-- Running Score Ledger -->
      <div class="nba-running-score-box">
        <div class="nba-rs-title">
          <span>Running Score Progression Ledger</span>
          <span style="font-size:.7rem;font-weight:400;color:#666">🔵 ${data.teamA} | 🔴 ${data.teamB}</span>
        </div>
        <div class="nba-rs-track">${runningScoreTicks}</div>
      </div>

      <!-- Individual Player Box Score -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr>
              <th style="width:190px;text-align:left;padding-left:8px">PLAYER / POS</th>
              <th>FGM–A</th>
              <th>FG%</th>
              <th>FTM–A</th>
              <th>REB</th>
              <th>AST</th>
              <th>TOV</th>
              <th>FOULS (1-6)</th>
              <th>+/-</th>
              <th>PTS</th>
            </tr>
          </thead>
          <tbody>
            ${playerRows}
          </tbody>
        </table>
      </div>

      <!-- Half Court Diagram & Futility Bulletins -->
      <div class="nba-court-diagram-box">
        <div>
          <div style="font-family:'Oswald';font-size:.75rem;font-weight:700;color:#5c4431;text-transform:uppercase;margin-bottom:6px">Shot Chart Breakdown</div>
          <svg class="nba-court-svg" viewBox="0 0 200 180">
            <rect width="200" height="180" fill="#e8c490" stroke="#8c5828" stroke-width="2" />
            <rect x="70" y="0" width="60" height="75" fill="#5594e0" fill-opacity="0.3" stroke="#8c5828" stroke-width="1.5" />
            <circle cx="100" cy="75" r="25" fill="none" stroke="#8c5828" stroke-width="1.5" stroke-dasharray="3,3" />
            <line x1="86" y1="12" x2="114" y2="12" stroke="#333" stroke-width="2.5" />
            <circle cx="100" cy="18" r="6" fill="none" stroke="#e2533c" stroke-width="2" />
            <path d="M 22 0 L 22 40 A 80 80 0 0 0 178 40 L 178 0" fill="none" stroke="#8c5828" stroke-width="1.5" />
            
            <!-- Shot Chart Dots -->
            <circle cx="100" cy="22" r="3" fill="#1e6b3a" />
            <text x="45" y="60" fill="#c53030" font-family="Anton" font-size="12">✕</text>
            <text x="145" y="60" fill="#c53030" font-family="Anton" font-size="12">✕</text>
            <text x="100" y="110" fill="#c53030" font-family="Anton" font-size="12">✕</text>
            <text x="80" y="45" fill="#c53030" font-family="Anton" font-size="12">✕</text>
            <text x="115" y="48" fill="#1e6b3a" font-family="Anton" font-size="10">●</text>
          </svg>
        </div>
        <div class="nba-futility-bulletins">
          <div style="font-family:'Oswald';font-weight:700;text-transform:uppercase;color:#c53030;margin-bottom:4px">Official Game Notes:</div>
          <div>• <b>Offensive Drought:</b> Endured a 9-minute scoring drought during the 3rd quarter.</div>
          <div>• <b>Brick Tally:</b> Shot a collective 33.8% from the field with 19 turnovers.</div>
          <div>• <b>Bench Contribution:</b> Reserves were outscored 44–12.</div>
          <div>• <b>Hack-a-Scrub:</b> Opponents intentionally fouled in the 4th quarter to seal the rout.</div>
        </div>
      </div>
    </div>
  `;
}

// Render NFL Football Drive Chart & Box Score HTML
function renderFootballScorebookHTML(data) {
  let playerRows = '';
  data.teamABox.forEach(p => {
    playerRows += `
      <tr>
        <td class="p-info">#${p.num} ${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.statLine}</td>
      </tr>
    `;
  });

  let driveRows = '';
  data.drives.forEach(d => {
    const isBad = d.result.includes('INTERCEPTION') || d.result.includes('FUMBLE') || d.result.includes('SAFETY');
    driveRows += `
      <tr>
        <td style="font-weight:700">${d.qtr}</td>
        <td>${d.drive}</td>
        <td>${d.plays}</td>
        <td style="${isBad ? 'color:#c53030;font-weight:700' : ''}">${d.result}</td>
      </tr>
    `;
  });

  return `
    <div class="nba-scorebook" style="background:#f3f6ea">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">🏈 OFFICIAL NFL FOOTBALL DRIVE CHART & GAME LEDGER</div>
          <div class="nba-sb-meta">${data.teamA} vs ${data.teamB} · Gridiron Disaster Log</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          FINAL: ${data.teamB} ${data.totB}, ${data.teamA} ${data.totA}
        </div>
      </div>

      <!-- Quarter Linescore Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">Team</th>
            <th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th>
            <th class="tot">FINAL</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>${data.qA[0]}</td><td>${data.qA[1]}</td><td>${data.qA[2]}</td><td>${data.qA[3]}</td>
            <td class="tot">${data.totA}</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>${data.qB[0]}</td><td>${data.qB[1]}</td><td>${data.qB[2]}</td><td>${data.qB[3]}</td>
            <td class="tot">${data.totB}</td>
          </tr>
        </tbody>
      </table>

      <!-- Drive Chart -->
      <div style="margin:16px 0">
        <div style="font-family:'Oswald';font-size:.85rem;font-weight:700;color:#223927;text-transform:uppercase;margin-bottom:6px">📋 Possession & Drive Summary</div>
        <table class="nba-linescore" style="text-align:left">
          <thead>
            <tr><th>QTR</th><th>STARTING POSSESSION</th><th>PLAYS / TIME</th><th>RESULT</th></tr>
          </thead>
          <tbody>${driveRows}</tbody>
        </table>
      </div>

      <!-- Individual Player Stats -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr><th style="width:200px;text-align:left;padding-left:8px">PLAYER / POS</th><th>GAME STAT LINE & SNAPS</th></tr>
          </thead>
          <tbody>${playerRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

// Render NHL Hockey Game Sheet HTML
function renderHockeyScorebookHTML(data) {
  let playerRows = '';
  data.teamABox.forEach(p => {
    playerRows += `
      <tr>
        <td class="p-info">#${p.num} ${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.statLine}</td>
      </tr>
    `;
  });

  let penRows = '';
  data.penalties.forEach(pen => {
    penRows += `
      <tr>
        <td>${pen.period}</td>
        <td>${pen.player}</td>
        <td>${pen.team}</td>
        <td style="color:#c53030;font-weight:700">${pen.ppResult}</td>
      </tr>
    `;
  });

  return `
    <div class="nba-scorebook" style="background:#eef5fa">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">🏒 OFFICIAL NHL HOCKEY GAME SHEET & ICE LEDGER</div>
          <div class="nba-sb-meta">${data.teamA} vs ${data.teamB} · Official Arena Scoresheet</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          FINAL: ${data.teamB} ${data.totB}, ${data.teamA} ${data.totA}
        </div>
      </div>

      <!-- Period Linescore Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">Team</th>
            <th>1st</th><th>2nd</th><th>3rd</th>
            <th class="tot">FINAL</th>
            <th>SHOTS ON GOAL</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>${data.pA[0]}</td><td>${data.pA[1]}</td><td>${data.pA[2]}</td>
            <td class="tot">${data.totA}</td>
            <td>${data.sogA} SOG</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>${data.pB[0]}</td><td>${data.pB[1]}</td><td>${data.pB[2]}</td>
            <td class="tot">${data.totB}</td>
            <td>${data.sogB} SOG</td>
          </tr>
        </tbody>
      </table>

      <!-- Penalty Log / Sin Bin -->
      <div style="margin:16px 0">
        <div style="font-family:'Oswald';font-size:.85rem;font-weight:700;color:#14232e;text-transform:uppercase;margin-bottom:6px">🚨 Penalty Box Log & Special Teams Disasters</div>
        <table class="nba-linescore" style="text-align:left">
          <thead>
            <tr><th>TIME</th><th>INFRACTION</th><th>SQUAD</th><th>OPPONENT POWER PLAY RESULT</th></tr>
          </thead>
          <tbody>${penRows}</tbody>
        </table>
      </div>

      <!-- Individual Player Stats -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr><th style="width:200px;text-align:left;padding-left:8px">SKATER / GOALTENDER</th><th>GAME TOI & STAT LINE</th></tr>
          </thead>
          <tbody>${playerRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

// Generate Realistic Football / Soccer Match Sheet Data (Men's & Women's Soccer)
function generateSoccerGameData(teamAName, teamBName, teamAPlayers, teamBPlayers, isWSoccer = false) {
  const teamABox = teamAPlayers.map((p, idx) => {
    const isGK = p.pos === 'GK';
    const isDef = p.pos && (p.pos.includes('CB') || p.pos.includes('LB') || p.pos.includes('RB'));
    const isMid = p.pos && (p.pos.includes('CM') || p.pos.includes('LM') || p.pos.includes('RM'));
    return {
      num: 1 + idx * 3,
      name: p.name,
      pos: p.pos || 'ST',
      statLine: isGK ? `5 GA, 7 Saves, 1 Own Goal Conceded, 90:00 MIN` :
                isDef ? `0 G, 0 A, 1 Yellow Card, 4 Lost Duels, 90:00 MIN` :
                isMid ? `0 G, 0 A, 59% Pass Acc, 14 Dispossessions, 78:00 MIN` :
                `0 G, 0 A, 1 Shot (0 On Target), 2 Offsides, 90:00 MIN`
    };
  });

  const hA = [0, 0];
  const hB = [2, 3];
  const totA = 0;
  const totB = 5;
  const shotsA = 3;
  const shotsB = 24;
  const possA = 28;
  const possB = 72;

  const matchEvents = [
    { min: "12'", event: "⚽ Goal Conceded (Counter Attack)", team: teamBName, note: "Defensive miscommunication at back post" },
    { min: "28'", event: "🟨 Yellow Card (Tactical Foul)", team: teamAName, note: "Cynical pull back to stop breakaway" },
    { min: "41'", event: "⚽ Goal Conceded (Corner Kick)", team: teamBName, note: "Goalkeeper missed punch in six-yard box" },
    { min: "58'", event: "⚽ Goal Conceded (Long Shot)", team: teamBName, note: "Deflected strike wrong-foots keeper" },
    { min: "74'", event: "🔴 Red Card (Second Yellow)", team: teamAName, note: "Rash challenge on halfway line" },
    { min: "82'", event: "⚽ Goal Conceded (Header)", team: teamBName, note: "Free header unmarked from 6 yards" },
    { min: "89'", event: "⚽ Goal Conceded (Penalty)", team: teamBName, note: "Handball inside the penalty box" }
  ];

  return {
    sport: isWSoccer ? 'wsoccer' : 'soccer',
    teamA: teamAName,
    teamB: teamBName,
    totA,
    totB,
    hA,
    hB,
    shotsA,
    shotsB,
    possA,
    possB,
    events: matchEvents,
    teamABox
  };
}

// Render Football / Soccer Scorebook HTML
function renderSoccerScorebookHTML(data) {
  let playerRows = '';
  data.teamABox.forEach(p => {
    playerRows += `
      <tr>
        <td class="p-info">#${p.num} ${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.statLine}</td>
      </tr>
    `;
  });

  let eventRows = '';
  data.events.forEach(ev => {
    const isBad = ev.event.includes('Goal Conceded') || ev.event.includes('Red Card');
    eventRows += `
      <tr>
        <td style="font-weight:700">${ev.min}</td>
        <td style="${isBad ? 'color:#c53030;font-weight:700' : ''}">${ev.event}</td>
        <td>${ev.team}</td>
        <td style="font-size:.8rem;color:#555">${ev.note}</td>
      </tr>
    `;
  });

  return `
    <div class="nba-scorebook" style="background:#eef7f0">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">⚽ OFFICIAL ${data.sport === 'wsoccer' ? 'WOMEN\'S ' : ''}FOOTBALL MATCH REPORT & TACTICAL LOG</div>
          <div class="nba-sb-meta">${data.teamA} vs ${data.teamB} · League Fixture Disaster Log</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          FT: ${data.teamB} ${data.totB}, ${data.teamA} ${data.totA}
        </div>
      </div>

      <!-- Halftime Linescore Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">Club</th>
            <th>1st Half</th><th>2nd Half</th>
            <th class="tot">FINAL</th>
            <th>POSSESSION</th>
            <th>TOTAL SHOTS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>${data.hA[0]}</td><td>${data.hA[1]}</td>
            <td class="tot">${data.totA}</td>
            <td>${data.possA}%</td>
            <td>${data.shotsA} (0 OT)</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>${data.hB[0]}</td><td>${data.hB[1]}</td>
            <td class="tot">${data.totB}</td>
            <td>${data.possB}%</td>
            <td>${data.shotsB} (14 OT)</td>
          </tr>
        </tbody>
      </table>

      <!-- Match Incidents Log -->
      <div style="margin:16px 0">
        <div style="font-family:'Oswald';font-size:.85rem;font-weight:700;color:#1e4d2b;text-transform:uppercase;margin-bottom:6px">📋 Key Match Incidents & Goals Conceded</div>
        <table class="nba-linescore" style="text-align:left">
          <thead>
            <tr><th>MIN</th><th>EVENT</th><th>SQUAD</th><th>TACTICAL INCIDENT NOTE</th></tr>
          </thead>
          <tbody>${eventRows}</tbody>
        </table>
      </div>

      <!-- Individual Player Stats -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr><th style="width:200px;text-align:left;padding-left:8px">STARTING XI / SUB</th><th>MATCH STATS & DISCIPLINE</th></tr>
          </thead>
          <tbody>${playerRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

// Generate Tennis Davis Cup Tie Scorebook Data
function generateTennisMatchData(teamAName, teamBName, teamAPlayers, teamBPlayers) {
  const teamABox = teamAPlayers.map((p, idx) => ({
    name: p.name,
    pos: p.pos || 'S1',
    statLine: idx === 0 ? `Lost 1–6, 2–6, 0–6 · 14 Double Faults, 0/6 Break Pts, 48 Unforced Errors` :
              idx === 1 ? `Lost 3–6, 1–6, 4–6 · 18 Double Faults, 1/9 Break Pts, 52 Unforced Errors` :
              `Lost 2–6, 3–6 · 8 Double Faults, 0 Breaks, 34 Unforced Errors`
  }));

  const rubbers = [
    { r: 'R1 (Singles 1)', playerA: teamAPlayers[0] ? teamAPlayers[0].name : 'Player 1', playerB: 'Opponent Ace 1', score: '1–6, 2–6, 0–6', winner: teamBName },
    { r: 'R2 (Singles 2)', playerA: teamAPlayers[1] ? teamAPlayers[1].name : 'Player 2', playerB: 'Opponent Ace 2', score: '3–6, 1–6, 4–6', winner: teamBName },
    { r: 'R3 (Doubles)', playerA: `${teamAPlayers[4] ? teamAPlayers[4].name : 'Doubles 1'} / ${teamAPlayers[5] ? teamAPlayers[5].name : 'Doubles 2'}`, playerB: 'Opponent Pair', score: '2–6, 3–6, 1–6', winner: teamBName },
    { r: 'R4 (Reverse S1)', playerA: teamAPlayers[0] ? teamAPlayers[0].name : 'Player 1', playerB: 'Opponent Ace 2', score: '0–6, 1–6', winner: teamBName },
    { r: 'R5 (Reverse S2)', playerA: teamAPlayers[1] ? teamAPlayers[1].name : 'Player 2', playerB: 'Opponent Ace 1', score: '2–6, 0–6', winner: teamBName }
  ];

  return {
    sport: 'tennis',
    teamA: teamAName,
    teamB: teamBName,
    rubbersWonA: 0,
    rubbersWonB: 5,
    setsA: 0,
    setsB: 13,
    rubbers,
    teamABox
  };
}

// Render Tennis Scorebook HTML
function renderTennisScorebookHTML(data) {
  let playerRows = '';
  data.teamABox.forEach(p => {
    playerRows += `
      <tr>
        <td class="p-info">${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.statLine}</td>
      </tr>
    `;
  });

  let rubberRows = '';
  data.rubbers.forEach(rb => {
    rubberRows += `
      <tr>
        <td style="font-weight:700">${rb.r}</td>
        <td>${rb.playerA}</td>
        <td>${rb.playerB}</td>
        <td style="font-weight:700">${rb.score}</td>
        <td style="color:#c53030;font-weight:700">${rb.winner}</td>
      </tr>
    `;
  });

  return `
    <div class="nba-scorebook" style="background:#fcfbf6">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">🎾 OFFICIAL DAVIS CUP TIE SCORESHEET & RUBBER LEDGER</div>
          <div class="nba-sb-meta">${data.teamA} vs ${data.teamB} · World Group Relegation Tie</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          TIE RESULT: ${data.teamB} 5, ${data.teamA} 0
        </div>
      </div>

      <!-- Tie Summary Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">National Squad</th>
            <th>RUBBERS</th>
            <th>SETS WON</th>
            <th>UNFORCED ERRORS</th>
            <th class="tot">STATUS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>0</td>
            <td>0</td>
            <td>184</td>
            <td class="tot" style="color:#c53030">WHITEWASHED 0–5</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>5</td>
            <td>13</td>
            <td>38</td>
            <td class="tot" style="color:#1e6b3a">VICTORY (5–0)</td>
          </tr>
        </tbody>
      </table>

      <!-- Rubbers Ledger -->
      <div style="margin:16px 0">
        <div style="font-family:'Oswald';font-size:.85rem;font-weight:700;color:#2c3e2e;text-transform:uppercase;margin-bottom:6px">📋 5-Rubber Match Breakdown</div>
        <table class="nba-linescore" style="text-align:left">
          <thead>
            <tr><th>RUBBER</th><th>YOUR NOMINEE</th><th>OPPONENT</th><th>SET SCORES</th><th>WINNER</th></tr>
          </thead>
          <tbody>${rubberRows}</tbody>
        </table>
      </div>

      <!-- Individual Player Stats -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr><th style="width:200px;text-align:left;padding-left:8px">TENNIS NOMINEE / POS</th><th>SERVE STATS & ERROR TOTALS</th></tr>
          </thead>
          <tbody>${playerRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

// Generate Golf Ryder Cup Match Scorebook Data
function generateGolfMatchData(teamAName, teamBName, teamAPlayers, teamBPlayers) {
  const teamABox = teamAPlayers.map((p, idx) => ({
    name: p.name,
    pos: p.pos || 'P1',
    statLine: idx === 0 ? `0–3–0 Record, 6 Water Balls, 8 Three-Putts, Lost Singles 5&4` :
              idx === 1 ? `0–2–1 Record, 4 Bunkers Trapped, 12 Missed Greens in Reg, Lost 3&2` :
              `0–2–0 Record, +8 Over Par in Match Play, Lost 4&3`
  }));

  const matches = [
    { m: 'Friday Foursomes 1', pA: `${teamAPlayers[0]?teamAPlayers[0].name:'Player 1'} / ${teamAPlayers[1]?teamAPlayers[1].name:'Player 2'}`, pB: 'Opponent Pair 1', res: 'Lost 6 & 5', margin: 'Europe 1.0, USA 0.0' },
    { m: 'Friday Foursomes 2', pA: `${teamAPlayers[2]?teamAPlayers[2].name:'Player 3'} / ${teamAPlayers[3]?teamAPlayers[3].name:'Player 4'}`, pB: 'Opponent Pair 2', res: 'Lost 4 & 3', margin: 'Europe 1.0, USA 0.0' },
    { m: 'Friday Fourballs 1', pA: `${teamAPlayers[4]?teamAPlayers[4].name:'Player 5'} / ${teamAPlayers[5]?teamAPlayers[5].name:'Player 6'}`, pB: 'Opponent Pair 3', res: 'Lost 3 & 2', margin: 'Europe 1.0, USA 0.0' },
    { m: 'Saturday Foursomes 1', pA: `${teamAPlayers[0]?teamAPlayers[0].name:'Player 1'} / ${teamAPlayers[4]?teamAPlayers[4].name:'Player 5'}`, pB: 'Opponent Pair 1', res: 'Halved (0.5 pts)', margin: 'Europe 0.5, USA 0.5' },
    { m: 'Sunday Singles #1', pA: teamAPlayers[0]?teamAPlayers[0].name:'Player 1', pB: 'Opponent Ace 1', res: 'Lost 5 & 4', margin: 'Europe 1.0, USA 0.0' },
    { m: 'Sunday Singles #2', pA: teamAPlayers[1]?teamAPlayers[1].name:'Player 2', pB: 'Opponent Ace 2', res: 'Lost 4 & 2', margin: 'Europe 1.0, USA 0.0' }
  ];

  return {
    sport: 'golf',
    teamA: teamAName,
    teamB: teamBName,
    ptsA: 0.5,
    ptsB: 5.5,
    matches,
    teamABox
  };
}

// Render Golf Scorebook HTML
function renderGolfScorebookHTML(data) {
  let playerRows = '';
  data.teamABox.forEach(p => {
    playerRows += `
      <tr>
        <td class="p-info">${p.name} <span style="font-family:'Oswald';font-weight:400;color:#666">(${p.pos})</span></td>
        <td>${p.statLine}</td>
      </tr>
    `;
  });

  let matchRows = '';
  data.matches.forEach(m => {
    const isLost = m.res.includes('Lost');
    matchRows += `
      <tr>
        <td style="font-weight:700">${m.m}</td>
        <td>${m.pA}</td>
        <td>${m.pB}</td>
        <td style="${isLost ? 'color:#c53030;font-weight:700' : ''}">${m.res}</td>
        <td>${m.margin}</td>
      </tr>
    `;
  });

  return `
    <div class="nba-scorebook" style="background:#f4f9f2">
      <div class="nba-sb-head">
        <div>
          <div class="nba-sb-title">⛳ OFFICIAL RYDER CUP MATCH LEDGER & SCORECARD</div>
          <div class="nba-sb-meta">${data.teamA} vs ${data.teamB} · Team Match Play Session</div>
        </div>
        <div style="font-family:'Anton';font-size:1.5rem;color:#c53030">
          SESSION TOTAL: ${data.teamB} ${data.ptsB}, ${data.teamA} ${data.ptsA}
        </div>
      </div>

      <!-- Points Summary Table -->
      <table class="nba-linescore">
        <thead>
          <tr>
            <th class="t-name">Team</th>
            <th>FOURSOMES</th>
            <th>FOURBALLS</th>
            <th>SINGLES</th>
            <th class="tot">TOTAL POINTS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="t-name">${data.teamA}</td>
            <td>0.5</td>
            <td>0.0</td>
            <td>0.0</td>
            <td class="tot" style="color:#c53030">${data.ptsA} PTS</td>
          </tr>
          <tr>
            <td class="t-name">${data.teamB}</td>
            <td>2.5</td>
            <td>1.0</td>
            <td>2.0</td>
            <td class="tot" style="color:#1e6b3a">${data.ptsB} PTS</td>
          </tr>
        </tbody>
      </table>

      <!-- Matches Ledger -->
      <div style="margin:16px 0">
        <div style="font-family:'Oswald';font-size:.85rem;font-weight:700;color:#1e4d2b;text-transform:uppercase;margin-bottom:6px">📋 Match Results & Margin of Defeat</div>
        <table class="nba-linescore" style="text-align:left">
          <thead>
            <tr><th>SESSION / MATCH</th><th>YOUR PAIR / PLAYER</th><th>OPPONENTS</th><th>RESULT</th><th>POINTS AWARDED</th></tr>
          </thead>
          <tbody>${matchRows}</tbody>
        </table>
      </div>

      <!-- Individual Player Stats -->
      <div style="overflow-x:auto">
        <table class="nba-box-table">
          <thead>
            <tr><th style="width:200px;text-align:left;padding-left:8px">GOLFER / ROSTER POS</th><th>MATCH RECORD & TOURNAMENT STATS</th></tr>
          </thead>
          <tbody>${playerRows}</tbody>
        </table>
      </div>
    </div>
  `;
}

// Generate Vintage Retro Souvenir Card onto HTML5 Canvas
function drawVintageSouvenirCard(canvas, sport, teamName, recordStr, players, rating) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);
  players = Array.isArray(players) ? players : [];

  if (sport === 'nfl') {
    // Gridiron Turf Football Card Style
    ctx.fillStyle = '#111d12';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#1c2e1f';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#f5b027';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#0a120b';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#d94d38';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#f5b027';
    ctx.font = 'bold 36px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("NFL CELLAR ALL-STARS", W / 2, 80);

    ctx.fillStyle = '#f4f6e8';
    ctx.font = '20px "Oswald", sans-serif';
    ctx.fillText("0–16 HISTORIC TANKING COLLECTIBLE", W / 2, 108);

    ctx.fillStyle = '#d94d38';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#f4f6e8';
    ctx.font = 'bold 54px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#f5b027';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("16-GAME GRIDIRON COLLAPSE", W / 2, 285);

    ctx.fillStyle = '#0a120b';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(245,176,39,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#f5b027';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("OFFENSE & DEFENSE ROSTER", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC SQUAD", W - 56, 340);

    players.slice(0, 12).forEach((p, idx) => {
      const y = 376 + idx * 28;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 6 ? '#ffffff' : '#a3b8a6';
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'ATH'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#f5b027';
      ctx.font = '14px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'NFL Tanker', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#d94d38';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#d94d38';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("SAFETY & PICK-6", 0, 8);
    ctx.restore();

  } else if (sport === 'nhl') {
    // Frost Ice Rink Hockey Card Style
    ctx.fillStyle = '#0a131a';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#14232e';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#457b9d';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#070d12';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#e63946';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#edf5fb';
    ctx.font = 'bold 36px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("NHL CELLAR ALL-STARS", W / 2, 80);

    ctx.fillStyle = '#95acbd';
    ctx.font = '20px "Oswald", sans-serif';
    ctx.fillText("FROZEN FUTILITY COLLECTIBLE · 1970–2025", W / 2, 108);

    ctx.fillStyle = '#e63946';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#edf5fb';
    ctx.font = 'bold 54px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#457b9d';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("82-GAME FROZEN CELLAR RECORD", W / 2, 285);

    ctx.fillStyle = '#070d12';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(69,123,157,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#edf5fb';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("SKATERS & GOALTENDER", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC SQUAD", W - 56, 340);

    players.slice(0, 10).forEach((p, idx) => {
      const y = 380 + idx * 32;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 6 ? '#ffffff' : '#95acbd';
      ctx.font = '16px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'F'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#457b9d';
      ctx.font = '14px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'NHL Tanker', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#e63946';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("MINUS-82 PLUS/MINUS", 0, 8);
    ctx.restore();

  } else if (sport === 'wnba') {
    // WNBA Fire Sunset Card Style
    ctx.fillStyle = '#140804';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#28150d';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#ff9f1c';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#100603';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#ff4d2e';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#ff9f1c';
    ctx.font = 'bold 36px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("WNBA CELLAR ALL-STARS", W / 2, 80);

    ctx.fillStyle = '#fff4ed';
    ctx.font = '20px "Oswald", sans-serif';
    ctx.fillText("HARDWOOD TANKING COLLECTIBLE · 1997–2025", W / 2, 108);

    ctx.fillStyle = '#ff4d2e';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#fff4ed';
    ctx.font = 'bold 54px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#ff9f1c';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("34-GAME WNBA TANK RECORD", W / 2, 285);

    ctx.fillStyle = '#100603';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(255,159,28,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#ff9f1c';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("ROTATION & BENCH", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC SQUAD", W - 56, 340);

    players.slice(0, 10).forEach((p, idx) => {
      const y = 380 + idx * 32;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 5 ? '#ffffff' : '#c4a493';
      ctx.font = '16px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'G'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#ff9f1c';
      ctx.font = '14px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'WNBA Tanker', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#ff4d2e';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#ff4d2e';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("CERTIFIED BRICK", 0, 8);
    ctx.restore();

  } else if (sport === 'nba') {
    // 1990s NBA Skybox / Hoops Hardwood Style
    ctx.fillStyle = '#2b160b';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#422415';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#e89f3c';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#1c0f08';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#e2533c';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#e89f3c';
    ctx.font = 'bold 36px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("NBA CELLAR ALL-STARS", W / 2, 80);

    ctx.fillStyle = '#f8f2e6';
    ctx.font = '20px "Oswald", sans-serif';
    ctx.fillText("HISTORIC TANKING COLLECTIBLE · 1950–2025", W / 2, 108);

    ctx.fillStyle = '#e2533c';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#f8f2e6';
    ctx.font = 'bold 54px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#e89f3c';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("82-GAME COLLAPSE SEASON RECORD", W / 2, 285);

    ctx.fillStyle = '#1c0f08';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(232,159,60,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#e89f3c';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("ROTATION ROSTER", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC SQUAD", W - 56, 340);

    players.slice(0, 10).forEach((p, idx) => {
      const y = 380 + idx * 32;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 5 ? '#ffffff' : '#bda591';
      ctx.font = '16px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'G'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#e89f3c';
      ctx.font = '14px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'NBA Tanker', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#c53030';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#c53030';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("CERTIFIED BRICK", 0, 8);
    ctx.restore();

  } else if (sport === 'soccer') {
    // Vintage Panini Sticker / Football Album Card
    ctx.fillStyle = '#0a1d12';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#163824';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#52b788';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#06140b';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#e63946';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#74c69d';
    ctx.font = 'bold 34px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("FOOTBALL CELLAR XI", W / 2, 80);

    ctx.fillStyle = '#d8f3dc';
    ctx.font = '19px "Oswald", sans-serif';
    ctx.fillText("HISTORIC RELEGATION COLLECTIBLE · 1960–2025", W / 2, 108);

    ctx.fillStyle = '#e63946';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#d8f3dc';
    ctx.font = 'bold 50px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#52b788';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("38-MATCH LEAGUE COLLAPSE RECORD", W / 2, 285);

    ctx.fillStyle = '#06140b';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(82,183,136,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#52b788';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("STARTING XI & SQUAD", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC CLUB", W - 56, 340);

    players.slice(0, 11).forEach((p, idx) => {
      const y = 376 + idx * 30;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 8 ? '#ffffff' : '#95d5b2';
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'ST'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#52b788';
      ctx.font = '13px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'Relegated XI', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#e63946';
    ctx.lineWidth = 4;
    ctx.strokeRect(-95, -25, 190, 50);
    ctx.fillStyle = '#e63946';
    ctx.font = 'bold 20px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("RELEGATION GUARANTEED", 0, 8);
    ctx.restore();

  } else if (sport === 'wsoccer') {
    // NWSL Modern Electric Teal & Fuchsia Collectible Card
    ctx.fillStyle = '#061a1b';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#0b2b2d';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#06d6a0';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#041011';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#ef476f';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#06d6a0';
    ctx.font = 'bold 34px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("WOMEN'S SOCCER CELLAR XI", W / 2, 80);

    ctx.fillStyle = '#f8f9fa';
    ctx.font = '19px "Oswald", sans-serif';
    ctx.fillText("HISTORIC NWSL / WSL TANKING CARD", W / 2, 108);

    ctx.fillStyle = '#ef476f';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#f8f9fa';
    ctx.font = 'bold 50px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#06d6a0';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("24-MATCH NWSL CAMPAIGN RECORD", W / 2, 285);

    ctx.fillStyle = '#041011';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(6,214,160,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#06d6a0';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("STARTING XI & SUBS", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("HISTORIC SQUAD", W - 56, 340);

    players.slice(0, 11).forEach((p, idx) => {
      const y = 376 + idx * 30;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 8 ? '#ffffff' : '#8ee4af';
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'ST'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#06d6a0';
      ctx.font = '13px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'NWSL Cellar', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = '#ef476f';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#ef476f';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("CELLAR SHIELD", 0, 8);
    ctx.restore();

  } else if (sport === 'tennis' || sport === 'wtennis') {
    // Vintage Wimbledon / BJK Cup Grass & Clay Tennis Card
    const isW = sport === 'wtennis';
    ctx.fillStyle = isW ? '#251224' : '#17231a';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = isW ? '#3d1c3a' : '#223829';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = isW ? '#f72585' : '#e9c46a';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = isW ? '#170b16' : '#0f1711';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = isW ? '#4cc9f0' : '#e76f51';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = isW ? '#f72585' : '#e9c46a';
    ctx.font = 'bold 34px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isW ? "BJK CUP CELLAR SQUAD" : "DAVIS CUP CELLAR SQUAD", W / 2, 80);

    ctx.fillStyle = '#f8f4e9';
    ctx.font = '19px "Oswald", sans-serif';
    ctx.fillText("HISTORIC 0–5 WHITEWASH COLLECTIBLE", W / 2, 108);

    ctx.fillStyle = isW ? '#4cc9f0' : '#e76f51';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = isW ? '#000000' : '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#f8f4e9';
    ctx.font = 'bold 50px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = isW ? '#f72585' : '#e9c46a';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("25-RUBBER WORLD GROUP RECORD", W / 2, 285);

    ctx.fillStyle = isW ? '#170b16' : '#0f1711';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = isW ? 'rgba(247,37,133,0.4)' : 'rgba(233,196,106,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = isW ? '#f72585' : '#e9c46a';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("SINGLES & DOUBLES SQUAD", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("NATIONAL TEAM", W - 56, 340);

    players.slice(0, 8).forEach((p, idx) => {
      const y = 380 + idx * 36;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 4 ? '#ffffff' : (isW ? '#e0aaff' : '#ccd5ae');
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'S1'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = isW ? '#f72585' : '#e9c46a';
      ctx.font = '13px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : (isW ? 'BJK Cup' : 'Davis Cup'), W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = isW ? '#f72585' : '#e76f51';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = isW ? '#f72585' : '#e76f51';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("0–5 WHITEWASH", 0, 8);
    ctx.restore();

  } else if (sport === 'golf' || sport === 'wgolf') {
    // Classic Country Club / Ryder Cup / Solheim Cup Scoreboard Style
    const isW = sport === 'wgolf';
    ctx.fillStyle = isW ? '#101d24' : '#102213';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = isW ? '#1b323e' : '#1d3b23';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = isW ? '#f4a261' : '#d4af37';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = isW ? '#0b1318' : '#0a160c';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = isW ? '#e76f51' : '#c53030';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = isW ? '#f4a261' : '#d4af37';
    ctx.font = 'bold 34px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isW ? "SOLHEIM CUP CELLAR SQUAD" : "RYDER CUP CELLAR TEAM", W / 2, 80);

    ctx.fillStyle = '#fbf8ee';
    ctx.font = '19px "Oswald", sans-serif';
    ctx.fillText(isW ? "HISTORIC SOLHEIM TANK SOUVENIR" : "HISTORIC HAL SUTTON TANK COLLECTIBLE", W / 2, 108);

    ctx.fillStyle = isW ? '#e76f51' : '#c53030';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#fbf8ee';
    ctx.font = 'bold 50px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = isW ? '#f4a261' : '#d4af37';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("28-MATCH SESSION TOTAL", W / 2, 285);

    ctx.fillStyle = isW ? '#0b1318' : '#0a160c';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = isW ? 'rgba(244,162,97,0.4)' : 'rgba(212,175,55,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = isW ? '#f4a261' : '#d4af37';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("MATCH PLAY ROSTER", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("YEAR / SQUAD", W - 56, 340);

    players.slice(0, 10).forEach((p, idx) => {
      const y = 376 + idx * 32;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 6 ? '#ffffff' : (isW ? '#bde0fe' : '#cbd5c0');
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'P1'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = isW ? '#f4a261' : '#d4af37';
      ctx.font = '13px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : (isW ? 'Solheim Veteran' : 'Cup Veteran'), W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.14);
    ctx.strokeStyle = isW ? '#e76f51' : '#c53030';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = isW ? '#e76f51' : '#c53030';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("YIPS & SHANKS", 0, 8);
    ctx.restore();

  } else {
    // 1980s Vintage Topps Baseball Wax Pack Style
    ctx.fillStyle = '#1c2921';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2b4034';
    ctx.fillRect(18, 18, W - 36, H - 36);

    ctx.strokeStyle = '#dcb45a';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    ctx.fillStyle = '#131e17';
    ctx.fillRect(40, 40, W - 80, 80);
    ctx.strokeStyle = '#e26a55';
    ctx.strokeRect(40, 40, W - 80, 80);

    ctx.fillStyle = '#dcb45a';
    ctx.font = 'bold 36px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("BASEBALL CELLAR ALL-STARS", W / 2, 80);

    ctx.fillStyle = '#efe9d6';
    ctx.font = '20px "Oswald", sans-serif';
    ctx.fillText("AUTHENTIC FUTILITY VINTAGE CARD", W / 2, 108);

    ctx.fillStyle = '#e26a55';
    ctx.fillRect(40, 136, W - 80, 52);
    ctx.fillStyle = '#131e17';
    ctx.font = 'bold 28px "Anton", sans-serif';
    ctx.fillText(teamName.toUpperCase(), W / 2, 172);

    ctx.fillStyle = '#efe9d6';
    ctx.font = 'bold 54px "Anton", sans-serif';
    ctx.fillText(recordStr, W / 2, 255);

    ctx.fillStyle = '#dcb45a';
    ctx.font = '18px "Oswald", sans-serif';
    ctx.fillText("162-GAME COLLAPSE SEASON RECORD", W / 2, 285);

    ctx.fillStyle = '#131e17';
    ctx.fillRect(40, 310, W - 80, 410);
    ctx.strokeStyle = 'rgba(220,180,90,0.4)';
    ctx.strokeRect(40, 310, W - 80, 410);

    ctx.fillStyle = '#dcb45a';
    ctx.font = 'bold 18px "Oswald", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText("STARTING LINEUP & ROTATION", 56, 340);
    ctx.textAlign = 'right';
    ctx.fillText("YEAR / CLUB", W - 56, 340);

    players.slice(0, 12).forEach((p, idx) => {
      const y = 376 + idx * 27;
      ctx.textAlign = 'left';
      ctx.fillStyle = idx < 8 ? '#ffffff' : '#9fb09f';
      ctx.font = '15px "Courier Prime", monospace';
      ctx.fillText(`${p.pos || 'P'}  ${p.name}`, 56, y);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#dcb45a';
      ctx.font = '13px "Oswald", sans-serif';
      ctx.fillText(p.src ? `${p.src.y} ${p.src.t}` : 'MLB Tanker', W - 56, y);
    });

    // Stamp
    ctx.save();
    ctx.translate(W - 130, H - 70);
    ctx.rotate(-0.12);
    ctx.strokeStyle = '#e26a55';
    ctx.lineWidth = 4;
    ctx.strokeRect(-90, -25, 180, 50);
    ctx.fillStyle = '#e26a55';
    ctx.font = 'bold 22px "Anton", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("100+ LOSSES", 0, 8);
    ctx.restore();
  }
}
