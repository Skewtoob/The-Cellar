"use strict";

// Global App Runtime Variables
let selectedDifficulty = 'rookie';
let selectedDecades = new Set();
let draftState = null;
let lastCompletedRecord = null;
let lastSimulatedShowdown = null;
let currentScorebookData = null;

// Initial Start
function initSportPlatform() {
  // Setup sport tab switching
  document.querySelectorAll('.sport-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const sport = tab.dataset.sport;
      if (tab.classList.contains('coming-soon')) {
        const name = tab.textContent.replace('Soon', '').trim();
        showToast(`🚧 ${name} is currently in development for The Cellar!`);
        return;
      }
      document.querySelectorAll('.sport-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      switchSport(sport);
    });
  });

  // Default to MLB
  switchSport('mlb');
  bindGlobalModalEvents();
}

// Switch Active Sport
function switchSport(sport) {
  currentSport = sport;
  document.body.classList.remove('theme-basketball', 'theme-football', 'theme-hockey', 'theme-wnba', 'theme-soccer', 'theme-wsoccer', 'theme-tennis', 'theme-wtennis', 'theme-golf', 'theme-wgolf');

  // Reset to front/start screen when switching sports
  const screenStart = document.getElementById('screen-start');
  const screenDraft = document.getElementById('screen-draft');
  const screenReveal = document.getElementById('screen-reveal');
  if (screenStart) screenStart.classList.remove('hidden');
  if (screenDraft) screenDraft.classList.add('hidden');
  if (screenReveal) screenReveal.classList.add('hidden');

  // Close any open modals
  ['scorebookModal', 'cardModal', 'leaderboardModal', 'trophyModal', 'worstTeamModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });

  window.scrollTo({ top: 0, behavior: 'instant' });

  if (sport === 'nba') {
    document.body.classList.add('theme-basketball');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · NBA';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst NBA Basketball Team in History';
    document.getElementById('rosterCountRule').textContent = '12 historical figures (GM + Head Coach + 5 Starters + 5 Bench)';
    document.getElementById('yrspan').textContent = NBA_DATA.meta.minYear + '–' + NBA_DATA.meta.maxYear;
    document.getElementById('goalBadge').textContent = 'The goal is to go 0–82.';
    document.getElementById('goalNote').textContent = 'The 2011–12 Charlotte Bobcats were 7–59 (.106) and the 1972–73 76ers went 9–73. Can you go 0–82?';
    document.getElementById('teamname').placeholder = 'The Charlotte Bricks';
    
    // Mendoza / Bricklayer Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#e89f3c">Bricklayer Challenge 🧱</span> <span>🧱</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Every single drafted player must shoot under 40.0% FG / .480 TS%!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-40% FG Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 82-Game Collapse — Month-by-Month Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 1990s Vintage NBA Hoops Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A vintage 1990s Skybox/Hoops basketball card commemorating your franchise\'s historic tank job.';
    document.getElementById('footerCredit').textContent = 'Real historical NBA data. Season record is simulated using an advanced Net Rating & True Shooting model.';

    // Populate Decades
    selectedDecades = new Set(NBA_DECADES.map(d => d.label));
    renderDecadeChips(NBA_DECADES);
    document.getElementById('availTeamsCount').textContent = `${NBA_DATA.ty.length} Historical NBA Squads Available`;

  } else if (sport === 'nfl') {
    document.body.classList.add('theme-football');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · NFL';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst NFL Football Team in History';
    document.getElementById('rosterCountRule').textContent = '14 historical figures (GM + Coach + 6 Offense + 6 Defense)';
    document.getElementById('yrspan').textContent = (NFL_DATA.meta ? NFL_DATA.meta.minYear : 1970) + '–' + (NFL_DATA.meta ? NFL_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is to go 0–16 (or 0–17).';
    document.getElementById('goalNote').textContent = 'The 2008 Detroit Lions and 2017 Cleveland Browns went 0–16. Can your gridiron disaster match them?';
    document.getElementById('teamname').placeholder = 'The Detroit Whiffs';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#f5b027">Pick-Six Challenge 🏈</span> <span>🚨</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: QB must have sub-65 passer rating, and rushers under 3.2 YPC!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-65 Rating Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 16-Game Gridiron Collapse — Week-by-Week Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 1980s Retro Gridiron Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A vintage football card commemorating your franchise\'s historic 0-16 campaign.';
    document.getElementById('footerCredit').textContent = 'Real historical NFL data. Season record is simulated using EPA/play and turnover differential.';

    // Populate Decades
    selectedDecades = new Set(NFL_DECADES.map(d => d.label));
    renderDecadeChips(NFL_DECADES);
    document.getElementById('availTeamsCount').textContent = `${NFL_DATA.ty ? NFL_DATA.ty.length : 0} Historical NFL Squads Available`;

  } else if (sport === 'nhl') {
    document.body.classList.add('theme-hockey');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · NHL';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst NHL Hockey Team in History';
    document.getElementById('rosterCountRule').textContent = '12 historical figures (GM + Head Coach + 6 Forwards + 3 Defense + 1 Goalie)';
    document.getElementById('yrspan').textContent = (NHL_DATA.meta ? NHL_DATA.meta.minYear : 1970) + '–' + (NHL_DATA.meta ? NHL_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is 8 or fewer wins (1975 Capitals territory).';
    document.getElementById('goalNote').textContent = 'The 1974–75 Washington Capitals finished 8–67–5 (-265 goal diff). Can you draft a colder ice squad?';
    document.getElementById('teamname').placeholder = 'The Frozen Pucks';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#457b9d">Minus-82 Challenge 🏒</span> <span>🧊</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Skaters must be minus-25 or worse, goalies sub-.880 SV%!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-.880 SV% Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 82-Game Frozen Tailspin — Month-by-Month Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 Vintage O-Pee-Chee Hockey Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A retro 1970s O-Pee-Chee style ice hockey card commemorating your historic cellar finish.';
    document.getElementById('footerCredit').textContent = 'Real historical NHL data. Season record is simulated using Goal Differential and Save Percentage models.';

    // Populate Decades
    selectedDecades = new Set(NHL_DECADES.map(d => d.label));
    renderDecadeChips(NHL_DECADES);
    document.getElementById('availTeamsCount').textContent = `${NHL_DATA.ty ? NHL_DATA.ty.length : 0} Historical NHL Squads Available`;

  } else if (sport === 'wnba') {
    document.body.classList.add('theme-wnba');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · WNBA';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst WNBA Team in History';
    document.getElementById('rosterCountRule').textContent = '12 historical figures (GM + Head Coach + 5 Starters + 5 Bench)';
    document.getElementById('yrspan').textContent = (WNBA_DATA.meta ? WNBA_DATA.meta.minYear : 1997) + '–' + (WNBA_DATA.meta ? WNBA_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is to go 0–34 (2011 Tulsa Shock territory).';
    document.getElementById('goalNote').textContent = 'The 2011 Tulsa Shock finished 3–31 (.088) with a 20-game skid. Can you go completely winless?';
    document.getElementById('teamname').placeholder = 'The Tulsa Clankers';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#ff9f1c">WNBA Bricklayer Challenge 🧱</span> <span>🔥</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Every drafted player must shoot under 38.0% FG!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-38% FG Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 34-Game Hardwood Collapse — Month-by-Month Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 Retro WNBA Hardwood Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A fiery commemorative WNBA collector card for your historic tank job.';
    document.getElementById('footerCredit').textContent = 'Real historical WNBA data. Season record is simulated using Offensive/Defensive Rating models.';

    // Populate Decades
    selectedDecades = new Set(WNBA_DECADES.map(d => d.label));
    renderDecadeChips(WNBA_DECADES);
    document.getElementById('availTeamsCount').textContent = `${WNBA_DATA.ty ? WNBA_DATA.ty.length : 0} Historical WNBA Squads Available`;

  } else if (sport === 'soccer') {
    document.body.classList.add('theme-soccer');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · SOCCER (M)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Men\'s Football Club in History';
    document.getElementById('rosterCountRule').textContent = '14 historical figures (GM + Manager + 11 Starting XI + 1 Sub)';
    document.getElementById('yrspan').textContent = (SOCCER_DATA.meta ? SOCCER_DATA.meta.minYear : 1960) + '–' + (SOCCER_DATA.meta ? SOCCER_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is 11 or fewer points (2008 Derby County territory).';
    document.getElementById('goalNote').textContent = 'Derby County managed just 1 win and 11 points in 2007–08 (-69 GD). Can you build an even more relegated side?';
    document.getElementById('teamname').placeholder = 'The Derby Disasters';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#52b788">Relegation Challenge ⚽</span> <span>📉</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Strikers under 4 goals, defenders with heavy minus goal diffs!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-4 Goals Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 38-Match Relegation Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 Vintage Panini Football Souvenir Sticker';
    document.getElementById('cardModalDesc').textContent = 'A retro sticker album card commemorating your club\'s historic relegation.';
    document.getElementById('footerCredit').textContent = 'Real historical Soccer data. Match results simulated via expected goal differential and defensive error ratings.';

    // Populate Decades
    selectedDecades = new Set(SOCCER_DECADES.map(d => d.label));
    renderDecadeChips(SOCCER_DECADES);
    document.getElementById('availTeamsCount').textContent = `${SOCCER_DATA.ty ? SOCCER_DATA.ty.length : 0} Historical Football Squads Available`;

  } else if (sport === 'wsoccer') {
    document.body.classList.add('theme-wsoccer');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · SOCCER (W)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Women\'s Soccer Team in History';
    document.getElementById('rosterCountRule').textContent = '14 historical figures (GM + Head Coach + 11 Starting XI + 1 Sub)';
    document.getElementById('yrspan').textContent = (WSOCCER_DATA.meta ? WSOCCER_DATA.meta.minYear : 2013) + '–' + (WSOCCER_DATA.meta ? WSOCCER_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is 9 or fewer points (2018 Sky Blue FC territory).';
    document.getElementById('goalNote').textContent = 'Sky Blue FC opened 2018 with a 23-game winless drought (1–6–17). Can you engineer a total NWSL collapse?';
    document.getElementById('teamname').placeholder = 'The Sky Blue Drops';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#06d6a0">NWSL Cellar Challenge ⚡</span> <span>☁️</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Attackers with under 10% shot conversion rate!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-10% Conv Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 24-Match NWSL Collapse Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 Retro NWSL / WSL Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'An electric collector card for your historic women\'s soccer cellar campaign.';
    document.getElementById('footerCredit').textContent = 'Real historical Women\'s Soccer data. Simulated via NWSL/WSL offensive and defensive indices.';

    // Populate Decades
    selectedDecades = new Set(WSOCCER_DECADES.map(d => d.label));
    renderDecadeChips(WSOCCER_DECADES);
    document.getElementById('availTeamsCount').textContent = `${WSOCCER_DATA.ty ? WSOCCER_DATA.ty.length : 0} Historical Women's Soccer Squads Available`;

  } else if (sport === 'tennis') {
    document.body.classList.add('theme-tennis');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · TENNIS (M)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Davis Cup Tennis Squad in History';
    document.getElementById('rosterCountRule').textContent = '10 historical figures (Captain + Coach + 4 Singles + 2 Doubles + 2 Alternates)';
    document.getElementById('yrspan').textContent = (TENNIS_DATA.meta ? TENNIS_DATA.meta.minYear : 1990) + '–' + (TENNIS_DATA.meta ? TENNIS_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is a 0–5 tie whitewash (0 rubbers won).';
    document.getElementById('goalNote').textContent = 'Great Britain in 2000 and the USA in 2003 suffered infamous 0–5 sweeps. Can your squad drop all 25 rubbers?';
    document.getElementById('teamname').placeholder = 'The Double Faults';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#e9c46a">Double Fault Challenge 🎾</span> <span>💥</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Every singles player must average 10+ double faults / 40+ unforced errors!';
    document.getElementById('diffMendozaBadge').textContent = 'Double Fault Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 25-Rubber Davis Cup World Group Skid';
    document.getElementById('cardModalTitle').textContent = '📸 Vintage Grass & Clay Tennis Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A classic retro tennis card commemorating your historic 0-5 whitewash.';
    document.getElementById('footerCredit').textContent = 'Real historical Men\'s Tennis data. Match rubbers simulated via break point conversion and unforced error metrics.';

    // Populate Decades
    selectedDecades = new Set(TENNIS_DECADES.map(d => d.label));
    renderDecadeChips(TENNIS_DECADES);
    document.getElementById('availTeamsCount').textContent = `${TENNIS_DATA.ty ? TENNIS_DATA.ty.length : 0} Historical Davis Cup Squads Available`;

  } else if (sport === 'wtennis') {
    document.body.classList.add('theme-wtennis');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · TENNIS (W)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Billie Jean King Cup Team in History';
    document.getElementById('rosterCountRule').textContent = '10 historical figures (Captain + Coach + 4 Singles + 2 Doubles + 2 Alternates)';
    document.getElementById('yrspan').textContent = (WTENNIS_DATA.meta ? WTENNIS_DATA.meta.minYear : 1995) + '–' + (WTENNIS_DATA.meta ? WTENNIS_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is a 0–5 tie whitewash (0 rubbers won).';
    document.getElementById('goalNote').textContent = 'France in 2011 and USA in 2002 suffered agonizing BJK Cup collapses. Can your team drop all 25 rubbers?';
    document.getElementById('teamname').placeholder = 'The BJK Bagels';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#f72585">BJK Unforced Error Challenge 🎾</span> <span>💥</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Every singles player must average 12+ double faults / 45+ unforced errors!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-15% BP Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 25-Rubber Billie Jean King Cup World Group Skid';
    document.getElementById('cardModalTitle').textContent = '📸 Retro Billie Jean King Cup Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A collectible tennis card commemorating your historic BJK Cup whitewash.';
    document.getElementById('footerCredit').textContent = 'Real historical Women\'s Tennis data. Match rubbers simulated via break point conversion and unforced error metrics.';

    // Populate Decades
    selectedDecades = new Set(WTENNIS_DECADES.map(d => d.label));
    renderDecadeChips(WTENNIS_DECADES);
    document.getElementById('availTeamsCount').textContent = `${WTENNIS_DATA.ty ? WTENNIS_DATA.ty.length : 0} Historical BJK Cup Squads Available`;

  } else if (sport === 'golf') {
    document.body.classList.add('theme-golf');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · GOLF (M)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Ryder Cup Team in History';
    document.getElementById('rosterCountRule').textContent = '12 historical figures (Captain + Vice Captain + 8 Match Players + 2 Alternates)';
    document.getElementById('yrspan').textContent = (GOLF_DATA.meta ? GOLF_DATA.meta.minYear : 1990) + '–' + (GOLF_DATA.meta ? GOLF_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is 9.5 or fewer total points (2004 Oakland Hills territory).';
    document.getElementById('goalNote').textContent = 'Hal Sutton paired Tiger & Phil twice in 2004 en route to a 9.5–18.5 blowout. Can you draft a worse cup team?';
    document.getElementById('teamname').placeholder = 'The Van de Veldes';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#d4af37">The Yips Challenge ⛳</span> <span>🕳️</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Players with water hazard penalties and 0 match play wins!';
    document.getElementById('diffMendozaBadge').textContent = 'The Yips Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 28-Match Ryder Cup Collapse Ledger';
    document.getElementById('cardModalTitle').textContent = '📸 Country Club / Ryder Cup Souvenir Scorecard';
    document.getElementById('cardModalDesc').textContent = 'A prestigious souvenir scorecard commemorating your historic cup loss.';
    document.getElementById('footerCredit').textContent = 'Real historical Men\'s Golf data. Match play outcomes simulated via strokes gained, water balls, and putting yips.';

    // Populate Decades
    selectedDecades = new Set(GOLF_DECADES.map(d => d.label));
    renderDecadeChips(GOLF_DECADES);
    document.getElementById('availTeamsCount').textContent = `${GOLF_DATA.ty ? GOLF_DATA.ty.length : 0} Historical Ryder Cup Squads Available`;

  } else if (sport === 'wgolf') {
    document.body.classList.add('theme-wgolf');
    document.getElementById('heroTitle').textContent = 'THE CELLAR · GOLF (W)';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Solheim Cup Team in History';
    document.getElementById('rosterCountRule').textContent = '12 historical figures (Captain + Vice Captain + 8 Match Players + 2 Alternates)';
    document.getElementById('yrspan').textContent = (WGOLF_DATA.meta ? WGOLF_DATA.meta.minYear : 1990) + '–' + (WGOLF_DATA.meta ? WGOLF_DATA.meta.maxYear : 2024);
    document.getElementById('goalBadge').textContent = 'The goal is 10.0 or fewer total points (2013 Colorado territory).';
    document.getElementById('goalNote').textContent = 'Europe routed the USA 18–10 in 2013 at Colorado Golf Club with a Saturday clean sweep. Can you drop even more matches?';
    document.getElementById('teamname').placeholder = 'The Fescue Finders';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#f4a261">Solheim Yips Challenge ⛳</span> <span>🕳️</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Match players with water balls and 0 four-ball/foursome points!';
    document.getElementById('diffMendozaBadge').textContent = 'Solheim Yips Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 28-Match Solheim Cup Collapse Ledger';
    document.getElementById('cardModalTitle').textContent = '📸 Solheim Cup Souvenir Scorecard';
    document.getElementById('cardModalDesc').textContent = 'A collectible souvenir scorecard commemorating your historic Solheim Cup loss.';
    document.getElementById('footerCredit').textContent = 'Real historical Women\'s Golf data. Match play outcomes simulated via strokes gained, water balls, and putting yips.';

    // Populate Decades
    selectedDecades = new Set(WGOLF_DECADES.map(d => d.label));
    renderDecadeChips(WGOLF_DECADES);
    document.getElementById('availTeamsCount').textContent = `${WGOLF_DATA.ty ? WGOLF_DATA.ty.length : 0} Historical Solheim Cup Squads Available`;

  } else {
    // MLB Baseball
    document.getElementById('heroTitle').textContent = 'THE CELLAR · MLB';
    document.getElementById('heroSub').textContent = 'The Blind Draft for the Worst Baseball Team in History';
    document.getElementById('rosterCountRule').textContent = '18 historical figures (GM + Manager + 8 Hitters + 8 Pitchers)';
    document.getElementById('yrspan').textContent = MLB_DATA.meta.minYear + '–' + MLB_DATA.meta.maxYear;
    document.getElementById('goalBadge').textContent = 'The goal is to go 0–162.';
    document.getElementById('goalNote').textContent = 'Nobody in MLB history has gone 0–162. The 1899 Cleveland Spiders came closest at 20–134. Beat them.';
    document.getElementById('teamname').placeholder = 'The Cellar Dwellers';

    // Mendoza Card
    document.getElementById('diffMendozaTitle').innerHTML = '<span style="color:#d97706">Mendoza Challenge 📉</span> <span>🪵</span>';
    document.getElementById('diffMendozaDesc').textContent = 'Strict Rule: Every single position player must bat strictly below .200!';
    document.getElementById('diffMendozaBadge').textContent = 'Sub-.200 Rule';

    // Timeline Header Title
    document.getElementById('timelineHeaderTitle').textContent = '🗓️ The 162-Game Collapse — Month-by-Month Chronicle';
    document.getElementById('cardModalTitle').textContent = '📸 1980s Vintage Topps Souvenir Card';
    document.getElementById('cardModalDesc').textContent = 'A vintage wax-pack souvenir commemorating your franchise\'s historic collapse.';
    document.getElementById('footerCredit').textContent = 'Real historical MLB data. Season record is simulated using a weighted Pythagorean model factoring OPS and ERA.';

    // Populate Decades
    selectedDecades = new Set(MLB_DECADES.map(d => d.label));
    renderDecadeChips(MLB_DECADES);
    document.getElementById('availTeamsCount').textContent = `${MLB_DATA.ty.length} Historical MLB Squads Available`;
  }

  initStartConfig();
}

// Render Decade Chips for the Selected Sport
function renderDecadeChips(decadesList) {
  const grid = document.getElementById('decadesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  (decadesList || []).forEach(dec => {
    const chip = document.createElement('div');
    chip.className = 'decade-chip selected';
    chip.dataset.label = dec.label;
    chip.textContent = dec.label;
    chip.addEventListener('click', () => {
      if (selectedDecades.has(dec.label)) {
        if (selectedDecades.size > 1) {
          selectedDecades.delete(dec.label);
          chip.classList.remove('selected');
        } else {
          showToast('You must keep at least one decade active!');
        }
      } else {
        selectedDecades.add(dec.label);
        chip.classList.add('selected');
      }
      updateDecadeSummaryText();
    });
    grid.appendChild(chip);
  });
  updateDecadeSummaryText();
}

function updateDecadeSummaryText() {
  const summaryEl = document.getElementById('selectedDecadesSummary');
  if (!summaryEl) return;
  const currentList = currentSport === 'nba' ? NBA_DECADES :
                      currentSport === 'nfl' ? NFL_DECADES :
                      currentSport === 'nhl' ? NHL_DECADES :
                      currentSport === 'wnba' ? WNBA_DECADES :
                      currentSport === 'soccer' ? SOCCER_DECADES :
                      currentSport === 'wsoccer' ? WSOCCER_DECADES :
                      currentSport === 'tennis' ? TENNIS_DECADES :
                      currentSport === 'wtennis' ? WTENNIS_DECADES :
                      currentSport === 'golf' ? GOLF_DECADES :
                      currentSport === 'wgolf' ? WGOLF_DECADES : MLB_DECADES;

  if (selectedDecades.size === currentList.length) {
    summaryEl.textContent = 'All historical decades selected';
  } else {
    summaryEl.textContent = `${selectedDecades.size} of ${currentList.length} decades active (${Array.from(selectedDecades).join(', ')})`;
  }
}

// Initialize Start Configurations and Event Listeners
function initStartConfig() {
  const todayStr = new Date().toLocaleDateString('en-US', { month:'short', day:'numeric' });
  const dBadge = document.getElementById('dailyDateBadge');
  if (dBadge) dBadge.textContent = todayStr;

  // Difficulty selection
  document.querySelectorAll('.diff-card').forEach(card => {
    card.onclick = () => {
      document.querySelectorAll('.diff-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedDifficulty = card.dataset.diff;
    };
  });

  // Era Presets
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const presetKey = btn.dataset.preset;
      const presets = currentSport === 'nba' ? NBA_ERA_PRESETS :
                      currentSport === 'nfl' ? NFL_ERA_PRESETS :
                      currentSport === 'nhl' ? NHL_ERA_PRESETS :
                      currentSport === 'wnba' ? WNBA_ERA_PRESETS :
                      currentSport === 'soccer' ? SOCCER_ERA_PRESETS :
                      currentSport === 'wsoccer' ? WSOCCER_ERA_PRESETS :
                      currentSport === 'tennis' ? TENNIS_ERA_PRESETS :
                      currentSport === 'wtennis' ? WTENNIS_ERA_PRESETS :
                      currentSport === 'golf' ? GOLF_ERA_PRESETS :
                      currentSport === 'wgolf' ? WGOLF_ERA_PRESETS : MLB_ERA_PRESETS;
      const list = presets[presetKey] || presets.all;
      selectedDecades = new Set(list);
      document.querySelectorAll('.decade-chip').forEach(chip => {
        if (selectedDecades.has(chip.dataset.label)) chip.classList.add('selected');
        else chip.classList.remove('selected');
      });
      updateDecadeSummaryText();
    };
  });

  // Select All / Clear Decades
  document.getElementById('btnSelectAllDecades').onclick = () => {
    const list = currentSport === 'nba' ? NBA_DECADES :
                 currentSport === 'nfl' ? NFL_DECADES :
                 currentSport === 'nhl' ? NHL_DECADES :
                 currentSport === 'wnba' ? WNBA_DECADES :
                 currentSport === 'soccer' ? SOCCER_DECADES :
                 currentSport === 'wsoccer' ? WSOCCER_DECADES :
                 currentSport === 'tennis' ? TENNIS_DECADES :
                 currentSport === 'wtennis' ? WTENNIS_DECADES :
                 currentSport === 'golf' ? GOLF_DECADES :
                 currentSport === 'wgolf' ? WGOLF_DECADES : MLB_DECADES;
    selectedDecades = new Set(list.map(d => d.label));
    document.querySelectorAll('.decade-chip').forEach(c => c.classList.add('selected'));
    updateDecadeSummaryText();
  };

  document.getElementById('btnClearDecades').onclick = () => {
    selectedDecades = new Set(['2010s','2020s']);
    document.querySelectorAll('.decade-chip').forEach(c => {
      if (selectedDecades.has(c.dataset.label)) c.classList.add('selected');
      else c.classList.remove('selected');
    });
    updateDecadeSummaryText();
  };

  // Random Name Generator
  document.getElementById('btnRandomName').onclick = () => {
    const mlbNames = [
      'The Cellar Dwellers', 'The 120-Loss Club', 'The Mendoza All-Stars', 'The Mud Sliders',
      'The Error Makers', 'The Blown Saves', 'The Strikeout Kings', 'The 1899 Replicas'
    ];
    const nbaNames = [
      'The Charlotte Bricks', 'The Airball Artists', 'The Process Trusters', 'The Rim Clankers',
      'The 0–82 Chasers', 'The Ping-Pong Balls', 'The Turnover Machines', 'The 28-Game Skid'
    ];
    const nflNames = [
      'The 0–16 Lions Club', 'The Safety Scramblers', 'The Pick-Six Pilgrims', 'The Punt Formation',
      'The Fumble Factory', 'The 4th & 30 Chasers', 'The Shanked Kicks', 'The Red Zone Stalls'
    ];
    const nhlNames = [
      'The 1975 Capitals Clone', 'The Empty Netters', 'The Minus-82 Brigade', 'The Sin Bin Dwellers',
      'The Frozen Pucks', 'The Zamboni Sliders', 'The Soft Goal Squad', 'The Ice Tankers'
    ];
    const wnbaNames = [
      'The Tulsa Clankers', 'The Airball Aces', 'The Brick City Queens', 'The Shot Clock Beaters',
      'The 20-Game Skid', 'The Full Court Pressed', 'The Hardwood Cellar', 'The Fast Break Busters'
    ];
    const soccerNames = [
      'The Derby Disasters', 'The Relegation Rovers', 'The Own Goal Athletic', 'The Tasmanian Strollers',
      'The Nil-Point Wanderers', 'The Parked Bus FC', 'The Red Card Town', 'The Clean Sheet Drought'
    ];
    const wsoccerNames = [
      'The Sky Blue Drops', 'The Gotham Skid', 'The NWSL Cellar Queens', 'The Crossbar Clankers',
      'The Corner Flag Rovers', 'The Extra Time Conceders', 'The 23-Game Drought', 'The Box Deflated'
    ];
    const tennisNames = [
      'The Double Faults', 'The 0–5 Whitewashers', 'The Net Cord Droppers', 'The Bagel Collectors',
      'The Unforced Errors', 'The Smashed Racquets', 'The Foot Fault Ace', 'The Clay Sliders'
    ];
    const wtennisNames = [
      'The BJK Bagels', 'The Double Fault Queens', 'The Net Cord Deflections', 'The Unforced Errors W',
      'The Break Point Wasters', 'The Whitewash Express', 'The Foot Fault Stars', 'The Wooden Spoons W'
    ];
    const golfNames = [
      'The Van de Veldes', 'The Hal Sutton Pairings', 'The Barry Burn Paddlers', 'The 5-Putt Putters',
      'The Shank Specialists', 'The Water Hazard Society', 'The Deep Fescue Wanderers', 'The Yips Academy'
    ];
    const wgolfNames = [
      'The Fescue Finders', 'The Solheim Yips', 'The Water Hazard Queens', 'The 4-Putt Fairways',
      'The Shank Specialists W', 'The Four-Ball Drought', 'The Colorado 10-Pointers', 'The Deep Rough Divots'
    ];

    const pool = currentSport === 'nba' ? nbaNames :
                 currentSport === 'nfl' ? nflNames :
                 currentSport === 'nhl' ? nhlNames :
                 currentSport === 'wnba' ? wnbaNames :
                 currentSport === 'soccer' ? soccerNames :
                 currentSport === 'wsoccer' ? wsoccerNames :
                 currentSport === 'tennis' ? tennisNames :
                 currentSport === 'wtennis' ? wtennisNames :
                 currentSport === 'golf' ? golfNames :
                 currentSport === 'wgolf' ? wgolfNames : mlbNames;
    const name = pool[Math.floor(Math.random() * pool.length)];
    document.getElementById('teamname').value = name;
  };

  // Start Draft Button
  document.getElementById('startBtn').onclick = () => {
    startDraft();
  };
}

// ================= DRAFT EXECUTION =================
function startDraft() {
  const sport = currentSport;
  const data = sport === 'nba' ? NBA_DATA :
               sport === 'nfl' ? NFL_DATA :
               sport === 'nhl' ? NHL_DATA :
               sport === 'wnba' ? WNBA_DATA :
               sport === 'soccer' ? SOCCER_DATA :
               sport === 'wsoccer' ? WSOCCER_DATA :
               sport === 'tennis' ? TENNIS_DATA :
               sport === 'wtennis' ? WTENNIS_DATA :
               sport === 'golf' ? GOLF_DATA :
               sport === 'wgolf' ? WGOLF_DATA : MLB_DATA;

  const defaultNames = {
    mlb: 'The Cellar Dwellers',
    nba: 'The Charlotte Bricks',
    nfl: 'The 0–16 Lions Club',
    nhl: 'The Frozen Pucks',
    wnba: 'The Tulsa Clankers',
    soccer: 'The Derby Disasters',
    wsoccer: 'The Sky Blue Drops',
    tennis: 'The Double Faults',
    wtennis: 'The BJK Bagels',
    golf: 'The Van de Veldes',
    wgolf: 'The Fescue Finders'
  };

  const teamNameInput = document.getElementById('teamname').value.trim();
  const teamName = teamNameInput || defaultNames[sport] || 'The Cellar Dwellers';
  const cfg = DIFFICULTY_CONFIG[selectedDifficulty] || DIFFICULTY_CONFIG.rookie;

  let prng = null;
  if (cfg.mode === 'daily') {
    prng = createPRNG(getDailySeed() + (sport === 'nba' ? 777 : sport === 'nfl' ? 888 : sport === 'nhl' ? 999 : sport === 'wnba' ? 555 : sport === 'soccer' ? 444 : sport === 'wsoccer' ? 333 : sport === 'tennis' ? 222 : sport === 'wtennis' ? 223 : sport === 'golf' ? 666 : sport === 'wgolf' ? 667 : 111));
  }

  // Filter available team years by selected decades
  const filteredTeamYears = (data.ty || []).filter(ty => {
    const decStr = Math.floor(ty.y / 10) * 10 + 's';
    return selectedDecades.has(decStr);
  });

  if (filteredTeamYears.length === 0) {
    showToast('No teams found in selected decades! Please select more decades.');
    return;
  }

  // Initialize Lineup Slots per sport
  let lineup = {};
  if (sport === 'nba') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach', player: null }],
      B: NBA_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'B',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'wnba') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach', player: null }],
      B: WNBA_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'B',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'soccer') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'Sporting Director', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'MGR', name: 'Head Coach / Manager', player: null }],
      H: SOCCER_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'wsoccer') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach', player: null }],
      H: WSOCCER_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'tennis') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'CAP', name: 'Davis Cup Captain', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach / Trainer', player: null }],
      H: TENNIS_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'wtennis') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'CAP', name: 'BJK Cup Captain', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach / Trainer', player: null }],
      H: WTENNIS_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'golf') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'CAP', name: 'Ryder Cup Captain', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'VCAP', name: 'Vice Captain', player: null }],
      H: GOLF_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'wgolf') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'CAP', name: 'Solheim Cup Captain', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'VCAP', name: 'Vice Captain', player: null }],
      H: WGOLF_ROSTER_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        starter: slot.starter,
        player: null
      }))
    };
  } else if (sport === 'nfl') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach', player: null }],
      OFF: NFL_OFF_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'OFF',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        player: null
      })),
      DEF: NFL_DEF_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'DEF',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        player: null
      }))
    };
  } else if (sport === 'nhl') {
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      COACH: [{ idx: 0, kind: 'COACH', label: 'COACH', name: 'Head Coach', player: null }],
      FWD: NHL_FWD_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'FWD',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        player: null
      })),
      DEF: NHL_DEF_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'DEF',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        player: null
      })),
      G: NHL_G_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'G',
        code: slot.code,
        label: slot.label,
        name: slot.name,
        player: null
      }))
    };
  } else {
    // MLB
    lineup = {
      GM: [{ idx: 0, kind: 'GM', label: 'GM', name: 'General Manager', player: null }],
      MGR: [{ idx: 0, kind: 'MGR', label: 'MGR', name: 'Field Manager', player: null }],
      H: MLB_HIT_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'H',
        code: slot.code,
        label: slot.label,
        player: null
      })),
      P: MLB_PIT_SLOTS.map((slot, idx) => ({
        idx,
        kind: 'P',
        code: slot.code,
        label: slot.label,
        player: null
      }))
    };
  }

  const totalSlotsMap = {
    mlb: '/18',
    nba: '/12',
    nfl: '/14',
    nhl: '/12',
    wnba: '/12',
    soccer: '/14',
    wsoccer: '/14',
    tennis: '/10',
    wtennis: '/10',
    golf: '/12',
    wgolf: '/12'
  };

  draftState = {
    sport,
    teamName,
    difficulty: selectedDifficulty,
    cfg,
    prng,
    peeksRemaining: cfg.peeks,
    rerollsRemaining: cfg.rerolls,
    mulligansRemaining: cfg.mulligans,
    lineup,
    availableTeams: filteredTeamYears,
    usedTeamIndices: new Set(),
    draftedPlayerNames: new Set(),
    currentTeam: null,
    mendozaViolations: 0,
    mendozaChecked: 0
  };

  // Switch to Draft Screen
  document.getElementById('screen-start').classList.add('hidden');
  document.getElementById('screen-reveal').classList.remove('hidden');
  document.getElementById('screen-draft').classList.remove('hidden');

  document.getElementById('dTeam').textContent = teamName;
  document.getElementById('dSettings').textContent = `${cfg.name.toUpperCase()} · ${sport.toUpperCase()} · ${Array.from(selectedDecades).join(', ')}`;
  document.getElementById('dTotalRoster').textContent = totalSlotsMap[sport] || '/18';

  // Mendoza / Bricklayer Tracker Banner
  const mBanner = document.getElementById('mendozaBanner');
  if (cfg.mode === 'mendoza') {
    mBanner.classList.remove('hidden');
    if (sport === 'nba' || sport === 'wnba') {
      document.getElementById('mendozaBannerText').innerHTML = '🧱 <b>BRICKLAYER CHALLENGE:</b> All players must shoot under 40.0% FG!';
      document.getElementById('mendozaProgress').textContent = '0 / 10 Drafted';
    } else if (sport === 'nfl') {
      document.getElementById('mendozaBannerText').innerHTML = '🏈 <b>PICK-SIX CHALLENGE:</b> Passer rating <65, Rushers <3.2 YPC!';
      document.getElementById('mendozaProgress').textContent = '0 / 12 Drafted';
    } else if (sport === 'nhl') {
      document.getElementById('mendozaBannerText').innerHTML = '🏒 <b>MINUS-82 CHALLENGE:</b> Skaters must be minus-25 or worse, goalie <.880 SV%!';
      document.getElementById('mendozaProgress').textContent = '0 / 10 Drafted';
    } else if (sport === 'soccer' || sport === 'wsoccer') {
      document.getElementById('mendozaBannerText').innerHTML = '⚽ <b>RELEGATION CHALLENGE:</b> Strikers under 4 goals, defenders with heavy minus goal diffs!';
      document.getElementById('mendozaProgress').textContent = '0 / 12 Drafted';
    } else if (sport === 'tennis' || sport === 'wtennis') {
      document.getElementById('mendozaBannerText').innerHTML = '🎾 <b>DOUBLE FAULT CHALLENGE:</b> Singles players with 10+ double faults / 40+ unforced errors!';
      document.getElementById('mendozaProgress').textContent = '0 / 8 Drafted';
    } else if (sport === 'golf' || sport === 'wgolf') {
      document.getElementById('mendozaBannerText').innerHTML = '⛳ <b>THE YIPS CHALLENGE:</b> Players with water hazards and 0 match wins!';
      document.getElementById('mendozaProgress').textContent = '0 / 10 Drafted';
    } else {
      document.getElementById('mendozaBannerText').innerHTML = '📉 <b>MENDOZA CHALLENGE:</b> All position players must bat strictly under .200!';
      document.getElementById('mendozaProgress').textContent = '0 / 8 Hitters Drafted';
    }
  } else {
    mBanner.classList.add('hidden');
  }

  updateDraftHeaderResources();
  renderLineupCardUI();
  drawNextTeamPool();
}

function updateDraftHeaderResources() {
  document.getElementById('peekCount').textContent = draftState.peeksRemaining;
  document.getElementById('rerollCount').textContent = draftState.rerollsRemaining;

  let filled = 0;
  if (draftState.sport === 'nba' || draftState.sport === 'wnba') {
    filled = (draftState.lineup.GM && draftState.lineup.GM[0].player ? 1 : 0) +
             (draftState.lineup.COACH && draftState.lineup.COACH[0].player ? 1 : 0) +
             draftState.lineup.B.filter(s => s.player !== null).length;
  } else if (draftState.sport === 'nfl') {
    filled = (draftState.lineup.GM && draftState.lineup.GM[0].player ? 1 : 0) +
             (draftState.lineup.COACH && draftState.lineup.COACH[0].player ? 1 : 0) +
             draftState.lineup.OFF.filter(s => s.player !== null).length +
             draftState.lineup.DEF.filter(s => s.player !== null).length;
  } else if (draftState.sport === 'nhl') {
    filled = (draftState.lineup.GM && draftState.lineup.GM[0].player ? 1 : 0) +
             (draftState.lineup.COACH && draftState.lineup.COACH[0].player ? 1 : 0) +
             draftState.lineup.FWD.filter(s => s.player !== null).length +
             draftState.lineup.DEF.filter(s => s.player !== null).length +
             draftState.lineup.G.filter(s => s.player !== null).length;
  } else if (draftState.sport === 'soccer' || draftState.sport === 'wsoccer' || draftState.sport === 'tennis' || draftState.sport === 'wtennis' || draftState.sport === 'golf' || draftState.sport === 'wgolf') {
    filled = (draftState.lineup.GM && draftState.lineup.GM[0].player ? 1 : 0) +
             (draftState.lineup.COACH && draftState.lineup.COACH[0].player ? 1 : 0) +
             draftState.lineup.H.filter(s => s.player !== null).length;
  } else {
    filled = (draftState.lineup.GM && draftState.lineup.GM[0].player ? 1 : 0) +
             (draftState.lineup.MGR && draftState.lineup.MGR[0].player ? 1 : 0) +
             draftState.lineup.H.filter(s => s.player !== null).length +
             draftState.lineup.P.filter(s => s.player !== null).length;
  }
  document.getElementById('dFilled').textContent = filled;

  const rerollBtn = document.getElementById('rerollBtn');
  rerollBtn.disabled = draftState.rerollsRemaining <= 0;
  rerollBtn.onclick = () => {
    if (draftState.rerollsRemaining > 0) {
      draftState.rerollsRemaining--;
      updateDraftHeaderResources();
      showToast('🔄 Passed historical team!');
      drawNextTeamPool();
    }
  };
}

// Render Lineup Card UI
function renderLineupCardUI() {
  const container = document.getElementById('lineup');
  container.innerHTML = '';

  const sport = draftState.sport;

  // Front Office & Leadership
  const foHead = document.createElement('h3');
  foHead.innerHTML = '<span>Front Office & Staff</span> <span class="tiny">2 SPOTS</span>';
  container.appendChild(foHead);

  // GM Slot
  const gmSlot = draftState.lineup.GM[0];
  const gmRow = document.createElement('div');
  gmRow.className = 'slot';
  let gmDfa = '';
  if (gmSlot.player && draftState.mulligansRemaining > 0) {
    gmDfa = `<button class="dfa-btn" data-kind="GM">Cut</button>`;
  }
  gmRow.innerHTML = `
    <div class="slot-main">
      <span class="pos gm-pos">${gmSlot.label || 'GM'}</span>
      <span class="nm ${gmSlot.player ? '' : 'open'}">${gmSlot.player ? gmSlot.player.name : (gmSlot.name || 'Open Executive Slot')}</span>
    </div>
    ${gmDfa}
  `;
  if (gmDfa) {
    gmRow.querySelector('.dfa-btn').onclick = (e) => {
      e.stopPropagation();
      cutRosterPlayer('GM', 0);
    };
  }
  container.appendChild(gmRow);

  // Coach / Manager Slot
  const coachKey = (sport === 'nba' || sport === 'wnba' || sport === 'nfl' || sport === 'nhl' || sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? 'COACH' : 'MGR';
  const coachSlot = draftState.lineup[coachKey][0];
  const coachRow = document.createElement('div');
  coachRow.className = 'slot';
  let coachDfa = '';
  if (coachSlot.player && draftState.mulligansRemaining > 0) {
    coachDfa = `<button class="dfa-btn" data-kind="${coachKey}">Cut</button>`;
  }
  coachRow.innerHTML = `
    <div class="slot-main">
      <span class="pos coach-pos">${coachSlot.label}</span>
      <span class="nm ${coachSlot.player ? '' : 'open'}">${coachSlot.player ? coachSlot.player.name : (coachSlot.name || 'Open Head Coach / Manager')}</span>
    </div>
    ${coachDfa}
  `;
  if (coachDfa) {
    coachRow.querySelector('.dfa-btn').onclick = (e) => {
      e.stopPropagation();
      cutRosterPlayer(coachKey, 0);
    };
  }
  container.appendChild(coachRow);

  if (sport === 'nba' || sport === 'wnba') {
    const h3 = document.createElement('h3');
    h3.innerHTML = '<span>Rotation & Lineup</span> <span class="tiny">10 SPOTS</span>';
    container.appendChild(h3);

    const startersLabel = document.createElement('div');
    startersLabel.className = 'divlabel';
    startersLabel.textContent = 'Starting Five (70% Usage)';
    container.appendChild(startersLabel);

    (draftState.lineup.B || []).forEach((slot, idx) => {
      if (idx === 5) {
        const benchLabel = document.createElement('div');
        benchLabel.className = 'divlabel';
        benchLabel.textContent = 'Bench & Reserves (30% Usage)';
        container.appendChild(benchLabel);
      }

      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;

      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-slot="${idx}">Cut</button>`;
      }

      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Position'}</span>
        </div>
        ${dfaBtn}
      `;

      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('B', idx);
        };
      }
      container.appendChild(row);
    });

  } else if (sport === 'soccer' || sport === 'wsoccer') {
    const h3 = document.createElement('h3');
    h3.innerHTML = `<span>Matchday Squad</span> <span class="tiny">12 SPOTS</span>`;
    container.appendChild(h3);

    const xiLabel = document.createElement('div');
    xiLabel.className = 'divlabel';
    xiLabel.textContent = 'Starting XI (Formation 4-3-3)';
    container.appendChild(xiLabel);

    (draftState.lineup.H || []).forEach((slot, idx) => {
      if (idx === 11) {
        const subLabel = document.createElement('div');
        subLabel.className = 'divlabel';
        subLabel.textContent = 'Bench / Impact Substitute';
        container.appendChild(subLabel);
      }

      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;

      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-slot="${idx}">Cut</button>`;
      }

      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : (slot.name || 'Open Position')}</span>
        </div>
        ${dfaBtn}
      `;

      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('H', idx);
        };
      }
      container.appendChild(row);
    });

  } else if (sport === 'tennis' || sport === 'wtennis') {
    const h3 = document.createElement('h3');
    h3.innerHTML = `<span>${sport === 'wtennis' ? 'Billie Jean King Cup' : 'Davis Cup'} Roster</span> <span class="tiny">8 SPOTS</span>`;
    container.appendChild(h3);

    const singlesLabel = document.createElement('div');
    singlesLabel.className = 'divlabel';
    singlesLabel.textContent = 'Singles Rubbers (Aces 1–4)';
    container.appendChild(singlesLabel);

    (draftState.lineup.H || []).forEach((slot, idx) => {
      if (idx === 4) {
        const dLabel = document.createElement('div');
        dLabel.className = 'divlabel';
        dLabel.textContent = 'Doubles Pairing & Alternates';
        container.appendChild(dLabel);
      }

      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;

      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-slot="${idx}">Cut</button>`;
      }

      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : (slot.name || 'Open Player')}</span>
        </div>
        ${dfaBtn}
      `;

      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('H', idx);
        };
      }
      container.appendChild(row);
    });

  } else if (sport === 'golf' || sport === 'wgolf') {
    const h3 = document.createElement('h3');
    h3.innerHTML = `<span>${sport === 'wgolf' ? 'Solheim Cup' : 'Ryder Cup'} Team</span> <span class="tiny">10 SPOTS</span>`;
    container.appendChild(h3);

    const pairsLabel = document.createElement('div');
    pairsLabel.className = 'divlabel';
    pairsLabel.textContent = 'Foursomes & Four-Ball Pairings (Slots 1–8)';
    container.appendChild(pairsLabel);

    (draftState.lineup.H || []).forEach((slot, idx) => {
      if (idx === 8) {
        const pickLabel = document.createElement('div');
        pickLabel.className = 'divlabel';
        pickLabel.textContent = "Captain's Wildcard Picks (Slots 9–10)";
        container.appendChild(pickLabel);
      }

      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;

      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-slot="${idx}">Cut</button>`;
      }

      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : (slot.name || 'Open Golfer')}</span>
        </div>
        ${dfaBtn}
      `;

      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('H', idx);
        };
      }
      container.appendChild(row);
    });

  } else if (sport === 'nfl') {
    // NFL Offense & Defense
    const offHead = document.createElement('h3');
    offHead.innerHTML = '<span>Offense (6 Spots)</span> <span class="tiny">6 SPOTS</span>';
    container.appendChild(offHead);

    (draftState.lineup.OFF || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = p && draftState.mulligansRemaining > 0 ? `<button class="dfa-btn">Cut</button>` : '';
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Slot'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('OFF', idx);
        };
      }
      container.appendChild(row);
    });

    const defHead = document.createElement('h3');
    defHead.innerHTML = '<span>Defense (6 Spots)</span> <span class="tiny">6 SPOTS</span>';
    container.appendChild(defHead);

    (draftState.lineup.DEF || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = p && draftState.mulligansRemaining > 0 ? `<button class="dfa-btn">Cut</button>` : '';
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Slot'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('DEF', idx);
        };
      }
      container.appendChild(row);
    });

  } else if (sport === 'nhl') {
    // NHL Forwards, Defense, Goalie
    const fwdHead = document.createElement('h3');
    fwdHead.innerHTML = '<span>Forwards (6 Spots)</span> <span class="tiny">6 SPOTS</span>';
    container.appendChild(fwdHead);

    (draftState.lineup.FWD || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = p && draftState.mulligansRemaining > 0 ? `<button class="dfa-btn">Cut</button>` : '';
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Forward'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('FWD', idx);
        };
      }
      container.appendChild(row);
    });

    const defHead = document.createElement('h3');
    defHead.innerHTML = '<span>Defense & Goaltender</span> <span class="tiny">4 SPOTS</span>';
    container.appendChild(defHead);

    (draftState.lineup.DEF || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = p && draftState.mulligansRemaining > 0 ? `<button class="dfa-btn">Cut</button>` : '';
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Defenseman'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('DEF', idx);
        };
      }
      container.appendChild(row);
    });

    // Goalie
    const gSlot = draftState.lineup.G && draftState.lineup.G[0] ? draftState.lineup.G[0] : { label:'G', name:'Open Goaltender' };
    const gRow = document.createElement('div');
    gRow.className = 'slot';
    let gDfa = gSlot.player && draftState.mulligansRemaining > 0 ? `<button class="dfa-btn">Cut</button>` : '';
    gRow.innerHTML = `
      <div class="slot-main">
        <span class="pos coach-pos">G</span>
        <span class="nm ${gSlot.player ? '' : 'open'}">${gSlot.player ? gSlot.player.name : 'Open Goaltender'}</span>
      </div>
      ${gDfa}
    `;
    if (gDfa) {
      gRow.querySelector('.dfa-btn').onclick = (e) => {
        e.stopPropagation();
        cutRosterPlayer('G', 0);
      };
    }
    container.appendChild(gRow);

  } else {
    // MLB Lineup
    const h3 = document.createElement('h3');
    h3.innerHTML = '<span>Lineup & Rotation</span> <span class="tiny">16 SPOTS</span>';
    container.appendChild(h3);

    const hitLabel = document.createElement('div');
    hitLabel.className = 'divlabel';
    hitLabel.textContent = 'Position Players';
    container.appendChild(hitLabel);

    (draftState.lineup.H || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-kind="H" data-slot="${idx}">DFA</button>`;
      }
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Slot'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('H', idx);
        };
      }
      container.appendChild(row);
    });

    const pitLabel = document.createElement('div');
    pitLabel.className = 'divlabel';
    pitLabel.textContent = 'Pitching Staff (5 SP · 2 RP · 1 CL)';
    container.appendChild(pitLabel);

    (draftState.lineup.P || []).forEach((slot, idx) => {
      const row = document.createElement('div');
      row.className = 'slot';
      const p = slot.player;
      let dfaBtn = '';
      if (p && draftState.mulligansRemaining > 0) {
        dfaBtn = `<button class="dfa-btn" data-kind="P" data-slot="${idx}">DFA</button>`;
      }
      row.innerHTML = `
        <div class="slot-main">
          <span class="pos">${slot.label}</span>
          <span class="nm ${p ? '' : 'open'}">${p ? p.name : 'Open Slot'}</span>
        </div>
        ${dfaBtn}
      `;
      if (dfaBtn) {
        row.querySelector('.dfa-btn').onclick = (e) => {
          e.stopPropagation();
          cutRosterPlayer('P', idx);
        };
      }
      container.appendChild(row);
    });
  }
}

// Cut a player or staff using Mulligan
function cutRosterPlayer(kind, idx) {
  if (draftState.mulligansRemaining <= 0) return;
  draftState.mulligansRemaining--;
  const slot = (kind === 'B' || kind === 'OFF' || kind === 'DEF' || kind === 'FWD' || kind === 'G' || kind === 'H') ?
               draftState.lineup[kind][idx] :
               kind === 'GM' ? draftState.lineup.GM[0] :
               kind === 'COACH' ? draftState.lineup.COACH[0] :
               kind === 'MGR' ? draftState.lineup.MGR[0] :
               draftState.lineup[kind][idx];

  if (slot && slot.player) {
    draftState.draftedPlayerNames.delete(slot.player.name);
    slot.player = null;
    showToast('Cut personnel from roster!');
    updateDraftHeaderResources();
    renderLineupCardUI();
  }
}

// Draw Next Team Pool
function drawNextTeamPool() {
  const sport = draftState.sport;
  const avail = draftState.availableTeams;

  // Check if draft is full
  let isComplete = false;
  if (sport === 'nba' || sport === 'wnba') {
    isComplete = draftState.lineup.GM[0].player !== null &&
                 draftState.lineup.COACH[0].player !== null &&
                 draftState.lineup.B.every(s => s.player !== null);
  } else if (sport === 'nfl') {
    isComplete = draftState.lineup.GM[0].player !== null &&
                 draftState.lineup.COACH[0].player !== null &&
                 draftState.lineup.OFF.every(s => s.player !== null) &&
                 draftState.lineup.DEF.every(s => s.player !== null);
  } else if (sport === 'nhl') {
    isComplete = draftState.lineup.GM[0].player !== null &&
                 draftState.lineup.COACH[0].player !== null &&
                 draftState.lineup.FWD.every(s => s.player !== null) &&
                 draftState.lineup.DEF.every(s => s.player !== null) &&
                 draftState.lineup.G.every(s => s.player !== null);
  } else if (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') {
    isComplete = draftState.lineup.GM[0].player !== null &&
                 draftState.lineup.COACH[0].player !== null &&
                 draftState.lineup.H.every(s => s.player !== null);
  } else {
    isComplete = draftState.lineup.GM[0].player !== null &&
                 draftState.lineup.MGR[0].player !== null &&
                 draftState.lineup.H.every(s => s.player !== null) &&
                 draftState.lineup.P.every(s => s.player !== null);
  }

  if (isComplete) {
    completeDraftAndReveal();
    return;
  }

  // Pick random team year not yet used
  let attempts = 0;
  let pickedTeam = null;
  while (attempts < 100) {
    const randIdx = draftState.prng ?
      Math.floor(draftState.prng() * avail.length) :
      Math.floor(Math.random() * avail.length);
    const candidate = avail[randIdx];
    const key = `${candidate.y}_${candidate.t}`;
    if (!draftState.usedTeamIndices.has(key)) {
      draftState.usedTeamIndices.add(key);
      pickedTeam = candidate;
      break;
    }
    attempts++;
  }

  if (!pickedTeam) {
    draftState.usedTeamIndices.clear();
    pickedTeam = avail[Math.floor(Math.random() * avail.length)];
  }

  draftState.currentTeam = pickedTeam;

  // Update Pool Header
  document.getElementById('poolSrc').innerHTML = `<span class="yr">${pickedTeam.y}</span> ${pickedTeam.t}`;

  // Clue badge
  const clueContainer = document.getElementById('teamClueContainer');
  clueContainer.innerHTML = '';
  if (draftState.cfg.showRecordClue) {
    const badge = document.createElement('span');
    const isBad = (sport === 'nfl' && pickedTeam.w <= 3) ||
                  (sport === 'nhl' && pickedTeam.w <= 16) ||
                  (sport === 'wnba' && pickedTeam.w <= 6) ||
                  (sport === 'nba' && pickedTeam.w <= 15) ||
                  (sport === 'soccer' && pickedTeam.w <= 4) ||
                  (sport === 'wsoccer' && pickedTeam.w <= 2) ||
                  (sport === 'tennis' && pickedTeam.w <= 1) ||
                  (sport === 'golf' && pickedTeam.w <= 2) ||
                  (sport === 'mlb' && pickedTeam.w <= 45);
    badge.className = 'team-badge ' + (isBad ? 'bad-team' : 'avg-team');
    badge.textContent = `${pickedTeam.w}–${pickedTeam.l}`;
    clueContainer.appendChild(badge);
  }

  // Lore text
  const loreList = sport === 'nba' ? NBA_FUTILITY_LORE :
                   sport === 'nfl' ? NFL_FUTILITY_LORE :
                   sport === 'nhl' ? NHL_FUTILITY_LORE :
                   sport === 'wnba' ? WNBA_FUTILITY_LORE :
                   sport === 'soccer' ? SOCCER_FUTILITY_LORE :
                   sport === 'wsoccer' ? WSOCCER_FUTILITY_LORE :
                   sport === 'tennis' ? TENNIS_FUTILITY_LORE :
                   sport === 'golf' ? GOLF_FUTILITY_LORE : MLB_FUTILITY_LORE;
  const randLore = loreList[Math.floor(Math.random() * loreList.length)];
  document.getElementById('loreIcon').textContent = sport === 'nba' || sport === 'wnba' ? '🏀' :
                                                    sport === 'nfl' ? '🏈' :
                                                    sport === 'nhl' ? '🏒' :
                                                    sport === 'soccer' || sport === 'wsoccer' ? '⚽' :
                                                    sport === 'tennis' ? '🎾' :
                                                    sport === 'golf' ? '⛳' : '⚾';
  document.getElementById('loreText').textContent = randLore;

  // Render Player & Staff Cards for this Team
  renderPoolCardsUI(pickedTeam);
}

// Helper: Find an eligible open lineup slot for a player based on strict sport position rules
function findEligibleSlot(sport, raw, lineup) {
  if (sport === 'mlb') {
    const isPitcher = raw[0] === 1;
    const posCode = raw[2];
    if (isPitcher) {
      const role = MLB_ROLE_TAG[posCode] || 'SP';
      return lineup.P.find(s => s.player === null && s.code === role) || null;
    } else {
      // Hitter: 0:C, 1:1B, 2:2B, 3:3B, 4:SS, 5:OF (LF, CF, RF all code 5)
      return lineup.H.find(s => s.player === null && s.code === posCode) || null;
    }
  }

  if (sport === 'nba') {
    const posCode = raw[1]; // 0:PG, 1:SG, 2:SF, 3:PF, 4:C, 5:6M, 6:RES
    const slots = lineup.B;
    if (posCode === 0) { // PG
      return slots.find(s => s.player === null && s.code === 0 && s.starter) ||
             slots.find(s => s.player === null && s.label === 'G') ||
             slots.find(s => s.player === null && s.label === '6M') ||
             slots.find(s => s.player === null && s.label === 'UT') || null;
    } else if (posCode === 1) { // SG
      return slots.find(s => s.player === null && s.label === 'SG') ||
             slots.find(s => s.player === null && s.label === 'G') ||
             slots.find(s => s.player === null && s.label === '6M') ||
             slots.find(s => s.player === null && s.label === 'UT') || null;
    } else if (posCode === 2) { // SF
      return slots.find(s => s.player === null && s.label === 'SF') ||
             slots.find(s => s.player === null && s.label === 'F') ||
             slots.find(s => s.player === null && s.label === '6M') ||
             slots.find(s => s.player === null && s.label === 'UT') || null;
    } else if (posCode === 3) { // PF
      return slots.find(s => s.player === null && s.label === 'PF') ||
             slots.find(s => s.player === null && s.label === 'F') ||
             slots.find(s => s.player === null && s.label === 'C' && !s.starter) ||
             slots.find(s => s.player === null && s.label === '6M') ||
             slots.find(s => s.player === null && s.label === 'UT') || null;
    } else if (posCode === 4) { // C
      return slots.find(s => s.player === null && s.label === 'C' && s.starter) ||
             slots.find(s => s.player === null && s.label === 'C' && !s.starter) ||
             slots.find(s => s.player === null && s.label === 'UT') || null;
    } else if (posCode === 5) { // 6M
      return slots.find(s => s.player === null && s.label === '6M') ||
             slots.find(s => s.player === null && (s.label === 'UT' || s.label === 'G' || s.label === 'F')) || null;
    } else { // RES
      return slots.find(s => s.player === null && s.label === 'UT') ||
             slots.find(s => s.player === null && (s.label === 'G' || s.label === 'F')) || null;
    }
  }

  if (sport === 'wnba') {
    const posCode = raw[1]; // 0:PG, 1:SG, 2:SF, 3:PF, 4:C, 5:G, 6:F
    const slots = lineup.B;
    if (posCode === 0) { // PG
      return slots.find(s => s.player === null && s.label === 'PG') ||
             slots.find(s => s.player === null && s.label === 'G') ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    } else if (posCode === 1) { // SG
      return slots.find(s => s.player === null && s.label === 'SG') ||
             slots.find(s => s.player === null && s.label === 'G') ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    } else if (posCode === 2) { // SF
      return slots.find(s => s.player === null && s.label === 'SF') ||
             slots.find(s => s.player === null && s.label === 'F') ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    } else if (posCode === 3) { // PF
      return slots.find(s => s.player === null && s.label === 'PF') ||
             slots.find(s => s.player === null && s.label === 'F') ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    } else if (posCode === 4) { // C
      return slots.find(s => s.player === null && s.label === 'C') ||
             slots.find(s => s.player === null && s.label === 'F') || null;
    } else if (posCode === 5) { // G
      return slots.find(s => s.player === null && s.label === 'G') ||
             slots.find(s => s.player === null && (s.label === 'PG' || s.label === 'SG')) ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    } else { // F
      return slots.find(s => s.player === null && s.label === 'F') ||
             slots.find(s => s.player === null && (s.label === 'SF' || s.label === 'PF')) ||
             slots.find(s => s.player === null && s.label === '6M') || null;
    }
  }

  if (sport === 'nfl') {
    const posCode = raw[1]; // 0:QB, 1:RB, 2:WR, 3:TE, 4:OL, 5:DL, 6:LB, 7:CB, 8:S, 9:K
    if (posCode <= 4) {
      return lineup.OFF.find(s => s.player === null && s.code === posCode) || null;
    } else {
      return lineup.DEF.find(s => s.player === null && s.code === posCode) || null;
    }
  }

  if (sport === 'nhl') {
    const posCode = raw[1]; // 0:C, 1:LW, 2:RW, 3:D, 4:G, 5:F
    if (posCode === 4) { // Goalie
      return lineup.G.find(s => s.player === null) || null;
    } else if (posCode === 3) { // Defense
      return lineup.DEF.find(s => s.player === null) || null;
    } else if (posCode === 0) { // Center
      return lineup.FWD.find(s => s.player === null && s.code === 0) ||
             lineup.FWD.find(s => s.player === null && s.code === 5) || null;
    } else if (posCode === 1) { // Left Wing
      return lineup.FWD.find(s => s.player === null && s.code === 1) ||
             lineup.FWD.find(s => s.player === null && s.code === 5) || null;
    } else if (posCode === 2) { // Right Wing
      return lineup.FWD.find(s => s.player === null && s.code === 2) ||
             lineup.FWD.find(s => s.player === null && s.code === 5) || null;
    } else { // General Forward (5)
      return lineup.FWD.find(s => s.player === null && s.code === 5) ||
             lineup.FWD.find(s => s.player === null) || null;
    }
  }

  if (sport === 'soccer' || sport === 'wsoccer') {
    const posCode = raw[1]; // 0:GK, 1:CB, 2:LB, 3:RB, 4:CM, 5:LM, 6:RM, 7:ST, 8:W
    const slots = lineup.H;
    if (posCode === 0) { // GK
      return slots.find(s => s.player === null && s.code === 0) || null;
    } else if (posCode === 1) { // CB
      return slots.find(s => s.player === null && s.code === 1) ||
             slots.find(s => s.player === null && (s.code === 2 || s.code === 3)) || null;
    } else if (posCode === 2) { // LB
      return slots.find(s => s.player === null && s.code === 2) ||
             slots.find(s => s.player === null && s.code === 1) ||
             slots.find(s => s.player === null && s.code === 3) || null;
    } else if (posCode === 3) { // RB
      return slots.find(s => s.player === null && s.code === 3) ||
             slots.find(s => s.player === null && s.code === 1) ||
             slots.find(s => s.player === null && s.code === 2) || null;
    } else if (posCode === 4) { // CM
      return slots.find(s => s.player === null && s.code === 4) ||
             slots.find(s => s.player === null && (s.code === 5 || s.code === 6 || s.code === 8)) || null;
    } else if (posCode === 5) { // LM
      return slots.find(s => s.player === null && s.code === 5) ||
             slots.find(s => s.player === null && (s.code === 8 || s.code === 4 || s.code === 6)) || null;
    } else if (posCode === 6) { // RM
      return slots.find(s => s.player === null && s.code === 6) ||
             slots.find(s => s.player === null && (s.code === 8 || s.code === 4 || s.code === 5)) || null;
    } else if (posCode === 7) { // ST
      return slots.find(s => s.player === null && s.code === 7) ||
             slots.find(s => s.player === null && s.code === 8) || null;
    } else if (posCode === 8) { // W
      return slots.find(s => s.player === null && s.code === 8) ||
             slots.find(s => s.player === null && (s.code === 5 || s.code === 6 || s.code === 7)) || null;
    }
  }

  if (sport === 'tennis' || sport === 'wtennis') {
    const posCode = raw[1]; // 0:S1, 1:S2, 2:S3, 3:S4, 4:D1, 5:D2, 6:RS, 7:RD
    const slots = lineup.H;
    if (posCode < 4 || posCode === 6) {
      return slots.find(s => s.player === null && s.code === posCode) ||
             slots.find(s => s.player === null && (s.code < 4 || s.code === 6)) || null;
    } else {
      return slots.find(s => s.player === null && s.code === posCode) ||
             slots.find(s => s.player === null && (s.code === 4 || s.code === 5 || s.code === 7)) || null;
    }
  }

  if (sport === 'golf' || sport === 'wgolf') {
    const posCode = raw[1];
    const slots = lineup.H;
    return slots.find(s => s.player === null && s.code === posCode) ||
           slots.find(s => s.player === null) || null;
  }

  return null;
}

// Render Player & Staff Cards Grid
function renderPoolCardsUI(teamYear) {
  const poolContainer = document.getElementById('pool');
  poolContainer.innerHTML = '';

  const sport = draftState.sport;
  const data = sport === 'nba' ? NBA_DATA :
               sport === 'nfl' ? NFL_DATA :
               sport === 'nhl' ? NHL_DATA :
               sport === 'wnba' ? WNBA_DATA :
               sport === 'soccer' ? SOCCER_DATA :
               sport === 'wsoccer' ? WSOCCER_DATA :
               sport === 'tennis' ? TENNIS_DATA :
               sport === 'wtennis' ? WTENNIS_DATA :
               sport === 'golf' ? GOLF_DATA :
               sport === 'wgolf' ? WGOLF_DATA : MLB_DATA;

  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'cards';

  // Front Office & Coaching Staff Cards
  const staff = (sport === 'nba' || sport === 'wnba' || sport === 'nfl' || sport === 'nhl' || sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? {
    gm: teamYear.gm || { name: `${teamYear.t} ${sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf' ? 'Captain' : 'Front Office'}`, stat: sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf' ? 'Captain' : 'General Manager' },
    coach: teamYear.coach || { name: `${sport === 'golf' || sport === 'wgolf' ? 'Vice Captain' : 'Head Coach'} (${teamYear.t})`, stat: sport === 'golf' || sport === 'wgolf' ? 'Vice Captain' : 'Head Coach' }
  } : getMLBStaffForTeam(teamYear);

  // 1. GM / Captain Card
  const gmName = staff.gm.name;
  const isGmDrafted = draftState.draftedPlayerNames.has(gmName);
  const isGmFull = !isGmDrafted && draftState.lineup.GM && draftState.lineup.GM[0] && draftState.lineup.GM[0].player !== null;
  const gmLabel = (sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? 'CAP' : (sport === 'soccer' ? 'DIR' : 'GM');
  const gmCard = document.createElement('div');
  gmCard.className = 'pcard' + (isGmDrafted ? ' dead' : (isGmFull ? ' pos-full ineligible' : ''));
  gmCard.innerHTML = `
    <span class="tag gm">${gmLabel}</span>
    <div class="nm">${gmName}</div>
    <div class="meta">${teamYear.y} ${teamYear.t} · ${sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf' ? 'Captain' : 'Front Office'}${isGmDrafted ? ' · (DRAFTED)' : (isGmFull ? ' · (FILLED)' : '')}</div>
    <button class="peekbtn" type="button">👁 Peek</button>
    <span class="qmark">?</span>
    <div class="peekline hidden">${staff.gm.stat}</div>
  `;
  const gmPeekBtn = gmCard.querySelector('.peekbtn');
  gmPeekBtn.onclick = (e) => {
    e.stopPropagation();
    if (draftState.peeksRemaining > 0 && !gmCard.classList.contains('peeked')) {
      draftState.peeksRemaining--;
      updateDraftHeaderResources();
      gmCard.classList.add('peeked');
      gmCard.querySelector('.peekline').classList.remove('hidden');
      gmPeekBtn.remove();
      playSoundEffect('whistle');
    } else if (draftState.peeksRemaining <= 0) {
      showToast('No peeks remaining!');
    }
  };
  gmCard.onclick = () => {
    if (isGmDrafted) {
      showToast('Executive already on your team!');
      return;
    }
    if (draftState.lineup.GM[0].player !== null) {
      showToast(`${gmLabel} slot already filled! (Use Cut to replace)`);
      return;
    }
    draftStaffToRoster('GM', gmName, staff.gm, teamYear);
  };
  cardsGrid.appendChild(gmCard);

  // 2. Coach / Manager / Vice Captain Card
  const coachName = staff.coach.name;
  const isCoachDrafted = draftState.draftedPlayerNames.has(coachName);
  const targetKey = 'COACH' in draftState.lineup ? 'COACH' : 'MGR';
  const isCoachFull = !isCoachDrafted && draftState.lineup[targetKey] && draftState.lineup[targetKey][0] && draftState.lineup[targetKey][0].player !== null;
  const coachLabel = (sport === 'nba' || sport === 'wnba' || sport === 'nfl' || sport === 'nhl' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis') ? 'COACH' :
                     sport === 'soccer' ? 'MGR' :
                     (sport === 'golf' || sport === 'wgolf') ? 'VCAP' : 'MGR';
  const coachCard = document.createElement('div');
  coachCard.className = 'pcard' + (isCoachDrafted ? ' dead' : (isCoachFull ? ' pos-full ineligible' : ''));
  coachCard.innerHTML = `
    <span class="tag coach">${coachLabel}</span>
    <div class="nm">${coachName}</div>
    <div class="meta">${teamYear.y} ${teamYear.t} · ${sport === 'golf' || sport === 'wgolf' ? 'Vice Captain' : 'Head Coach'}${isCoachDrafted ? ' · (DRAFTED)' : (isCoachFull ? ' · (FILLED)' : '')}</div>
    <button class="peekbtn" type="button">👁 Peek</button>
    <span class="qmark">?</span>
    <div class="peekline hidden">${staff.coach.stat}</div>
  `;
  const coachPeekBtn = coachCard.querySelector('.peekbtn');
  coachPeekBtn.onclick = (e) => {
    e.stopPropagation();
    if (draftState.peeksRemaining > 0 && !coachCard.classList.contains('peeked')) {
      draftState.peeksRemaining--;
      updateDraftHeaderResources();
      coachCard.classList.add('peeked');
      coachCard.querySelector('.peekline').classList.remove('hidden');
      coachPeekBtn.remove();
      playSoundEffect('whistle');
    } else if (draftState.peeksRemaining <= 0) {
      showToast('No peeks remaining!');
    }
  };
  coachCard.onclick = () => {
    if (isCoachDrafted) {
      showToast('Coach/Manager already on your team!');
      return;
    }
    if (draftState.lineup[targetKey][0].player !== null) {
      showToast(`${coachLabel} slot already filled! (Use Cut to replace)`);
      return;
    }
    draftStaffToRoster(targetKey, coachName, staff.coach, teamYear);
  };
  cardsGrid.appendChild(coachCard);

  // Roster Players
  const rosterRawList = (sport === 'mlb') ? [
    ...((teamYear.H || []).map(raw => [0, ...raw])),
    ...((teamYear.P || []).map(raw => [1, ...raw]))
  ] : (teamYear.R || []);

  rosterRawList.forEach(raw => {
    let playerName = 'Historical Player';
    let posLabel = 'ATH';
    let tagClass = '';
    let peekStatStr = '';

    if (sport === 'nba' || sport === 'wnba') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = (sport === 'wnba' ? WNBA_POS_LABEL[posCode] : NBA_POS_LABEL[posCode]) || 'G';
      tagClass = raw[1] <= 4 ? 'b-star' : 'b-bench';
      const ppg = (raw[2] / 10).toFixed(1);
      const fg = (raw[5] / 10).toFixed(1) + '%';
      const ts = (raw[11] ? (raw[11] / 10).toFixed(1) + '%' : (raw[5] / 10).toFixed(1) + '%');
      const tov = (raw[8] / 10).toFixed(1);
      peekStatStr = `${ppg} PPG · ${fg} FG% · ${ts} TS% · ${tov} TOV`;

    } else if (sport === 'nfl') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = NFL_POS_LABEL[posCode] || 'ATH';
      tagClass = posCode <= 4 ? 'b-star' : 'b-bench';
      if (posCode === 0) { // QB
        const yds = raw[2];
        const intP = raw[4];
        const rtg = (raw[5] / 10).toFixed(1);
        peekStatStr = `${yds} Pass Yds · ${intP} INT · ${rtg} Passer Rating`;
      } else if (posCode === 1) { // RB
        const yds = raw[6];
        const tds = raw[7];
        peekStatStr = `${yds} Rush Yds · ${tds} TD · ${raw[8]} Fum`;
      } else if (posCode <= 3) { // WR/TE
        peekStatStr = `${raw[6]} Rec Yds · ${raw[7]} TD · ${raw[8]} Drops/Fum`;
      } else if (posCode === 4) { // OL
        peekStatStr = `${raw[8]} Blown Blocks / Sacks Allowed`;
      } else if (posCode <= 8) { // DL/LB/CB/S
        peekStatStr = `${raw[9]} Tackles · ${(raw[10]/10).toFixed(1)} Sacks · ${raw[4] || 0} INT`;
      } else { // K
        peekStatStr = `Field Goal / Special Teams`;
      }

    } else if (sport === 'nhl') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = NHL_POS_LABEL[posCode] || 'F';
      tagClass = posCode === 4 ? 'coach' : (posCode === 3 ? 'b-bench' : 'b-star');
      if (posCode === 4) { // Goalie
        const gaa = (raw[6] / 100).toFixed(2);
        const svPct = (raw[7] / 1000).toFixed(3);
        peekStatStr = `${gaa} GAA · .${raw[7]} SV% · ${raw[9] || raw[8]} Losses`;
      } else {
        const pts = raw[4] || (raw[2] + raw[3]);
        const pm = raw[5];
        peekStatStr = `${raw[2]} G · ${raw[3]} A (${pts} PTS) · ${pm} +/-`;
      }

    } else if (sport === 'soccer' || sport === 'wsoccer') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = (sport === 'soccer' ? SOCCER_POS_LABEL[posCode] : WSOCCER_POS_LABEL[posCode]) || 'MID';
      tagClass = posCode === 0 ? 'coach' : (posCode >= 7 ? 'b-star' : 'b-bench');
      if (posCode === 0) {
        peekStatStr = `${raw[4]} GA · ${raw[6]} Clean Sheets · Disaster ${raw[7] || raw[5]}`;
      } else {
        peekStatStr = `${raw[2]} Goals · ${raw[3]} Assists · ${raw[4]} Apps`;
      }

    } else if (sport === 'tennis' || sport === 'wtennis') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = (sport === 'wtennis' ? WTENNIS_POS_LABEL[posCode] : TENNIS_POS_LABEL[posCode]) || 'S';
      tagClass = posCode < 4 ? 'b-star' : (posCode < 6 ? 'coach' : 'b-bench');
      peekStatStr = `${raw[2]}W–${raw[3]}L Rubbers · ${raw[6]} DFs · ${raw[7]} UEs`;

    } else if (sport === 'golf' || sport === 'wgolf') {
      const nameIdx = raw[0];
      playerName = data.names[nameIdx] || 'Historical Player';
      const posCode = raw[1];
      posLabel = (sport === 'wgolf' ? WGOLF_POS_LABEL[posCode] : GOLF_POS_LABEL[posCode]) || 'P';
      tagClass = posCode < 4 ? 'b-star' : (posCode < 8 ? 'coach' : 'b-bench');
      peekStatStr = `${raw[2]}W–${raw[3]}L–${raw[4]}H · ${raw[5]} 3-Putts · ${raw[6]} Water Balls`;

    } else {
      // MLB
      playerName = data.names[raw[1]] || 'Historical Player';
      const isPitcher = raw[0] === 1;
      if (raw[0] === 0) {
        posLabel = MLB_POS_LABEL[raw[2]] || 'OF';
        tagClass = '';
        const ops = (raw[4] / 1000).toFixed(3);
        const pa = raw[5] || 300;
        peekStatStr = `.OPS ${ops} · ${pa} PA`;
      } else {
        posLabel = MLB_ROLE_TAG[raw[2]] || 'SP';
        tagClass = posLabel.toLowerCase();
        const era = (raw[4] / 100).toFixed(2);
        const ip = raw[5] || 100;
        peekStatStr = `${era} ERA · ${ip} IP`;
      }
    }

    const isAlreadyDrafted = draftState.draftedPlayerNames.has(playerName);
    const eligibleSlot = isAlreadyDrafted ? null : findEligibleSlot(sport, raw, draftState.lineup);
    const isPosFull = !isAlreadyDrafted && !eligibleSlot;

    const pcard = document.createElement('div');
    pcard.className = 'pcard' + (isAlreadyDrafted ? ' dead' : (isPosFull ? ' pos-full ineligible' : ''));

    pcard.innerHTML = `
      <span class="tag ${tagClass}">${posLabel}</span>
      <div class="nm">${playerName}</div>
      <div class="meta">${teamYear.y} ${teamYear.t}${isAlreadyDrafted ? ' · (DRAFTED)' : (isPosFull ? ' · (POS FULL)' : '')}</div>
      <button class="peekbtn" type="button">👁 Peek</button>
      <span class="qmark">?</span>
      <div class="peekline hidden">${peekStatStr}</div>
    `;

    // Peek Button
    const peekBtn = pcard.querySelector('.peekbtn');
    peekBtn.onclick = (e) => {
      e.stopPropagation();
      if (draftState.peeksRemaining > 0 && !pcard.classList.contains('peeked')) {
        draftState.peeksRemaining--;
        updateDraftHeaderResources();
        pcard.classList.add('peeked');
        pcard.querySelector('.peekline').classList.remove('hidden');
        peekBtn.remove();
        playSoundEffect('whistle');
      } else if (draftState.peeksRemaining <= 0) {
        showToast('No peeks remaining!');
      }
    };

    // Draft Click
    pcard.onclick = () => {
      if (isAlreadyDrafted) {
        showToast('Player already drafted on your roster!');
        return;
      }
      const targetSlot = findEligibleSlot(sport, raw, draftState.lineup);
      if (!targetSlot) {
        showToast(`No open ${posLabel} slot on your roster!`);
        return;
      }
      draftPlayerToRoster(playerName, raw, teamYear);
    };

    cardsGrid.appendChild(pcard);
  });

  poolContainer.appendChild(cardsGrid);
}

// Draft Staff (GM or Coach/Manager)
function draftStaffToRoster(kind, name, staffObj, teamYear) {
  const pObj = {
    name,
    kind,
    pos: kind,
    stat: staffObj.stat,
    flaw: staffObj.flaw,
    p: [0, 0, 0],
    src: { y: teamYear.y, t: teamYear.t, w: teamYear.w, l: teamYear.l }
  };

  draftState.lineup[kind][0].player = pObj;
  draftState.draftedPlayerNames.add(name);
  playSoundEffect('draft');
  showToast(`Drafted ${name} as ${kind}!`);

  updateDraftHeaderResources();
  renderLineupCardUI();
  drawNextTeamPool();
}

// Draft Selected Player to Lineup Slot
function draftPlayerToRoster(name, raw, teamYear) {
  const sport = draftState.sport;

  const targetSlot = findEligibleSlot(sport, raw, draftState.lineup);
  if (!targetSlot) {
    showToast('No open eligible slot for this position!');
    return;
  }

  if (sport === 'nba' || sport === 'wnba') {
    const posCode = raw[1];
    const pObj = {
      name,
      pos: (sport === 'wnba' ? WNBA_POS_LABEL[posCode] : NBA_POS_LABEL[posCode]) || 'G',
      raw,
      p: raw,
      src: { y: teamYear.y, t: teamYear.t }
    };
    targetSlot.player = pObj;

  } else if (sport === 'nfl') {
    const posCode = raw[1];
    const pObj = {
      name,
      pos: NFL_POS_LABEL[posCode] || 'ATH',
      raw,
      p: raw,
      src: { y: teamYear.y, t: teamYear.t }
    };
    targetSlot.player = pObj;

  } else if (sport === 'nhl') {
    const posCode = raw[1];
    const pObj = {
      name,
      pos: NHL_POS_LABEL[posCode] || 'F',
      raw,
      p: raw,
      src: { y: teamYear.y, t: teamYear.t }
    };
    targetSlot.player = pObj;

  } else if (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') {
    const posCode = raw[1];
    const pObj = {
      name,
      pos: sport === 'soccer' ? (SOCCER_POS_LABEL[posCode] || 'MID') :
           sport === 'wsoccer' ? (WSOCCER_POS_LABEL[posCode] || 'MID') :
           (sport === 'tennis' || sport === 'wtennis') ? (TENNIS_POS_LABEL[posCode] || 'S') :
           (GOLF_POS_LABEL[posCode] || 'P'),
      raw,
      p: raw,
      src: { y: teamYear.y, t: teamYear.t }
    };
    targetSlot.player = pObj;

  } else {
    // MLB Drafting
    const isPitcher = raw[0] === 1;
    const posCode = raw[2];
    const pObj = {
      name,
      kind: isPitcher ? 'P' : 'H',
      pos: isPitcher ? (MLB_ROLE_TAG[posCode] || 'SP') : (MLB_POS_LABEL[posCode] || 'OF'),
      raw,
      p: [posCode, raw[4], raw[5]],
      src: { y: teamYear.y, t: teamYear.t }
    };
    targetSlot.player = pObj;
  }

  draftState.draftedPlayerNames.add(name);
  playSoundEffect('draft');
  showToast(`Drafted ${name} to ${targetSlot.label}!`);

  updateDraftHeaderResources();
  renderLineupCardUI();
  drawNextTeamPool();
}

// ================= SEASON REVEAL =================
function completeDraftAndReveal() {
  document.getElementById('screen-draft').classList.add('hidden');
  document.getElementById('screen-reveal').classList.remove('hidden');

  const sport = draftState.sport;
  const teamName = draftState.teamName;
  document.getElementById('rTeam').textContent = `${teamName} — FINAL REVEAL`;

  // Run Simulation for Selected Sport
  let simResult = null;
  if (sport === 'nba') simResult = simulateNBASeason(draftState);
  else if (sport === 'nfl') simResult = simulateNFLSeason(draftState);
  else if (sport === 'nhl') simResult = simulateNHLSeason(draftState);
  else if (sport === 'wnba') simResult = simulateWNBASeason(draftState);
  else if (sport === 'soccer') simResult = simulateSoccerSeason(draftState);
  else if (sport === 'wsoccer') simResult = simulateWSoccerSeason(draftState);
  else if (sport === 'tennis') simResult = simulateTennisSeason(draftState);
  else if (sport === 'wtennis') simResult = simulateWTennisSeason(draftState);
  else if (sport === 'golf') simResult = simulateGolfSeason(draftState);
  else if (sport === 'wgolf') simResult = simulateWGolfSeason(draftState);
  else simResult = simulateMLBSeason(draftState);

  lastCompletedRecord = {
    sport,
    teamName,
    wins: simResult.wins,
    losses: simResult.losses,
    simResult
  };

  // Animate Big Score
  animateRecordNumbers(simResult.wins, simResult.losses);

  // Verdict text
  const verdictEl = document.getElementById('rVerdict');
  const boxEl = document.getElementById('rBox');
  const totalGames = simResult.wins + simResult.losses;

  if (simResult.wins === 0) {
    verdictEl.className = 'verdict bad';
    verdictEl.textContent = `💀 THE IMMORTAL 0–${totalGames} CELLAR LEGENDS! PURE ARTISTRY OF FAILURE!`;
    if (sport === 'nba') unlockTrophy('pure0_82');
    else if (sport === 'nfl') unlockTrophy('sub1_nfl');
    else if (sport === 'tennis') unlockTrophy('rubbers0_tennis');
    else if (sport === 'wtennis') unlockTrophy('rubbers0_wtennis');
    else if (sport === 'mlb') unlockTrophy('pure0_162');
  } else if (simResult.wins <= (sport === 'nfl' ? 1 : (sport === 'wnba' ? 3 : (sport === 'soccer' || sport === 'wsoccer' ? 2 : (sport === 'tennis' || sport === 'wtennis' ? 3 : (sport === 'golf' || sport === 'wgolf' ? 9 : (sport === 'nba' ? 7 : (sport === 'nhl' ? 10 : 25)))))))) {
    verdictEl.className = 'verdict bad';
    verdictEl.textContent = sport === 'nfl' ? `🦁 2008 DETROIT LIONS TERRITORY! HISTORIC GRIDIRON COLLAPSE!` :
                            sport === 'nhl' ? `🏒 1975 WASHINGTON CAPITALS TERRITORY! FROZEN RECORD DISASTER!` :
                            sport === 'wnba' ? `⚡ 2011 TULSA SHOCK TERRITORY! HISTORIC WNBA TANK JOB!` :
                            sport === 'soccer' ? `🐏 2008 DERBY COUNTY TERRITORY (11 PTS)! RELEGATION MASTERPIECE!` :
                            sport === 'wsoccer' ? `☁️ 2018 SKY BLUE FC TERRITORY (9 PTS)! HISTORIC NWSL DROUGHT!` :
                            sport === 'tennis' ? `🎾 2000 GREAT BRITAIN 0–5 WHITEWASH TERRITORY! COMPLETE RUBBER COLLAPSE!` :
                            sport === 'wtennis' ? `🎾 2004 ARGENTINA FED CUP WHITEWASH TERRITORY! COMPLETE RUBBER COLLAPSE!` :
                            sport === 'golf' ? `⛳ 2004 OAKLAND HILLS HAL SUTTON TERRITORY! RYDER CUP DEMOLITION!` :
                            sport === 'wgolf' ? `⛳ 2013 COLORADO GOLF CLUB 10–18 TERRITORY! SOLHEIM CUP DEMOLITION!` :
                            sport === 'nba' ? `🐱 SURPASSED THE 2012 BOBCATS (7–59)! A TRUE TANKING MASTERPIECE!` :
                            `🕷️ ECLIPSED THE 1899 CLEVELAND SPIDERS (20–134)! COSMIC FUTILITY!`;
    if (sport === 'nfl') unlockTrophy('sub1_nfl');
    if (sport === 'nhl') unlockTrophy('sub20_nhl');
    if (sport === 'wnba') unlockTrophy('sub4_wnba');
    if (sport === 'soccer') unlockTrophy('sub12_soccer');
    if (sport === 'wsoccer') unlockTrophy('sub10_wsoccer');
    if (sport === 'tennis') unlockTrophy('rubbers0_tennis');
    if (sport === 'wtennis') unlockTrophy('rubbers0_wtennis');
    if (sport === 'golf') unlockTrophy('hal_sutton_golf');
    if (sport === 'wgolf') unlockTrophy('colorado13_wgolf');
    if (sport === 'nba') unlockTrophy('sub10_nba');
    if (sport === 'mlb') unlockTrophy('sub30');
  } else if (simResult.wins <= (sport === 'nfl' ? 4 : (sport === 'wnba' ? 8 : (sport === 'soccer' ? 6 : (sport === 'wsoccer' ? 5 : (sport === 'tennis' || sport === 'wtennis' ? 7 : (sport === 'golf' || sport === 'wgolf' ? 12 : (sport === 'nba' ? 20 : (sport === 'nhl' ? 22 : 45))))))))) {
    verdictEl.className = 'verdict';
    verdictEl.textContent = `📉 Masterclass in tanking. Top lottery draft position secured with ease.`;
  } else {
    verdictEl.className = 'verdict';
    verdictEl.textContent = `❌ TANK FAILED: Too many accidental wins. Fans and front office are furious.`;
  }

  if (sport === 'nba' || sport === 'wnba') {
    boxEl.textContent = `Points Per Game: ${simResult.pointsFor} PPG · Opponent: ${simResult.pointsAgainst} PPG · Net Rating: ${simResult.netRating} · Team FG: ${simResult.teamFgPct}%`;
  } else if (sport === 'nfl') {
    boxEl.textContent = `Points Scored/G: ${simResult.ppg} PPG · Allowed/G: ${simResult.oppPpg} PPG · Turnover Margin: ${simResult.turnoverMargin} · EPA/Play: ${simResult.epaPlay}`;
  } else if (sport === 'nhl') {
    boxEl.textContent = `Goals/G: ${simResult.goalsPerGame} · Allowed/G: ${simResult.goalsAgainstPerGame} · Goal Diff: ${simResult.goalDiff} · Save %: .${Math.round(simResult.teamSvPct*1000)}`;
  } else if (sport === 'soccer' || sport === 'wsoccer') {
    boxEl.textContent = `Points: ${simResult.points || (simResult.wins*3 + (simResult.draws||0))} Pts · Goals/Match: ${simResult.goalsPerMatch || (simResult.goalsFor/38).toFixed(2)} · Conceded/Match: ${simResult.goalsAgainstPerMatch || (simResult.goalsAgainst/38).toFixed(2)} · Goal Diff: ${simResult.goalDiff}`;
  } else if (sport === 'tennis' || sport === 'wtennis') {
    boxEl.textContent = `Rubbers Won: ${simResult.wins} · Rubbers Lost: ${simResult.losses} · Unforced Errors/Match: ${simResult.unforcedErrorsPerMatch || 38} · Break Pt Conv: ${simResult.breakPointPct || 16}%`;
  } else if (sport === 'golf' || sport === 'wgolf') {
    boxEl.textContent = `Total Points: ${simResult.wins} / 28 · Water Hazards: ${simResult.totalWaterHazards || 24} · 3-Putts: ${simResult.totalThreePutts || 31} · Strokes Gained: ${simResult.strokesGainedTotal || '+18.4'}`;
  } else {
    boxEl.textContent = `Runs Scored/G: ${simResult.rsg} · Runs Allowed/G: ${simResult.rag} · Team OPS: .${Math.round(simResult.avgOps * 1000)} · ERA: ${simResult.compositeEra}`;
  }

  // Trophies check for modes
  if (draftState.cfg.mode === 'ironman') unlockTrophy('iron_tanker');
  if (draftState.cfg.mode === 'daily') unlockTrophy('daily_grind');
  if (draftState.cfg.mode === 'mendoza') unlockTrophy(sport === 'nba' ? 'bricklayer_champ' : 'mendoza_champ');

  // Render Month-by-Month Collapse
  renderTimelineMonthsUI(simResult.months);

  // Render Showdown Simulator Controls
  setupShowdownSectionUI();

  // Render Headlines Ticker
  renderDisastersTickerUI();

  // Render Scouting Wreckage & Accidental All-Star
  renderScoutingWreckageUI();

  // Render 3D Flip Cards
  renderRosterFlipCardsUI();

  // Bind Reveal Action Buttons
  bindRevealButtonsUI();
}

function animateRecordNumbers(finalW, finalL) {
  const wEl = document.getElementById('rW');
  const lEl = document.getElementById('rL');
  wEl.textContent = '0';
  lEl.textContent = '0';

  let curW = 0, curL = 0;
  const stepW = Math.max(1, Math.floor(finalW / 20));
  const stepL = Math.max(1, Math.floor(finalL / 20));

  const timer = setInterval(() => {
    curW = Math.min(finalW, curW + stepW);
    curL = Math.min(finalL, curL + stepL);
    wEl.textContent = curW;
    lEl.textContent = curL;
    if (curW >= finalW && curL >= finalL) {
      clearInterval(timer);
      wEl.textContent = finalW;
      lEl.textContent = finalL;
    }
  }, 35);
}

// Render Month-by-Month Chronicle UI
function renderTimelineMonthsUI(months) {
  const container = document.getElementById('rMonthsGrid');
  if (!container) return;
  container.innerHTML = '';
  if (!months || !Array.isArray(months)) return;
  const sport = draftState ? draftState.sport : currentSport;

  months.forEach((m, idx) => {
    const card = document.createElement('div');
    card.className = 'month-card';

    const nflEvents = [
      'Opening blowout; 5 turnovers and a missed chip-shot field goal.',
      'Quarterback benched after 4-interception afternoon.',
      'Locker room mutiny as defense blames offensive playcalling.',
      'Special teams catastrophe: blocked punt returned for game-winner.'
    ];

    const nhlEvents = [
      'Cold ice start; starting goalie pulled 8 minutes into 1st period.',
      '12-game winless skid; penalty kill operating at 62%.',
      'Blowout losses on consecutive road back-to-backs.',
      'Merciful season finale; fans throw paper bags onto ice.'
    ];

    const wnbaEvents = [
      'Opening night cold spell; scoreless for first 7 minutes.',
      '20-game losing skid matches historical Tulsa Shock pace.',
      'Midseason fatigue; 22 turnovers against full-court trap.',
      'Final buzzer sounds on historic lottery draft pursuit.'
    ];

    const soccerEvents = [
      'Opening fixture drubbing; defense completely discombobulated on set pieces.',
      'Striker touches the ball only 6 times over 90 minutes in 4–0 loss.',
      'Locker room rebellion as sporting director issues public apology to supporters.',
      'Relegation mathematically sealed with 7 fixtures left on the schedule.'
    ];

    const wsoccerEvents = [
      'Season opens with 360-minute scoreless drought across first 4 matches.',
      'Goalkeeper records 14 saves in brave but futile 3–1 defeat.',
      'Defensive communication breakdown leads to 2 stoppage-time concessions.',
      'Wooden spoon clinched in front of loyal, rain-soaked home fans.'
    ];

    const tennisEvents = [
      'Opening rubber disaster: lead singles ace commits 14 double faults.',
      'Doubles tandem collides at the net chasing a routine overhead smash.',
      'Reverse singles whitewash: team wins total of 8 games across two rubbers.',
      'Relegation playoff loss confirmed; captain thrown into empty stands.'
    ];

    const golfEvents = [
      'Friday morning four-balls: team hits 8 balls into water hazards on front nine.',
      'Friday afternoon foursomes: alternate shot partners leave 7 consecutive putts short.',
      'Saturday morning rout: team falls behind 2.5 to 9.5 as gallery falls silent.',
      'Sunday singles collapse: lead anchor carding quadruple bogey on 1st tee.'
    ];

    const nbaEvents = [
      'Opening night blowout followed by locker room dispute.',
      'Holiday slump; coach calls emergency team meeting.',
      'Sub-zero scoring freeze; 9-minute scoring drought.',
      'Trade deadline fire sale; starting center dealt for cash.',
      'Full tanking rotation activated for lottery ping-pong balls.',
      'Merciful season finale; fans chant for the draft.'
    ];

    const mlbEvents = [
      'Cold bats on Opening Day; bullpen blown saves start early.',
      'Offensive power shortage; shutout 7 times in 3 weeks.',
      'Mid-season tailspin; 14-game losing skid.',
      'Trade deadline fire sale; ace traded for minor league bats.',
      'Dog days of August; starting rotation completely exhausted.',
      'Final homestand; historic cellar finish confirmed.'
    ];

    const pool = sport === 'nfl' ? nflEvents :
                 sport === 'nhl' ? nhlEvents :
                 sport === 'wnba' ? wnbaEvents :
                 sport === 'soccer' ? soccerEvents :
                 sport === 'wsoccer' ? wsoccerEvents :
                 (sport === 'tennis' || sport === 'wtennis') ? tennisEvents :
                 (sport === 'golf' || sport === 'wgolf') ? golfEvents :
                 sport === 'nba' ? nbaEvents : mlbEvents;

    const eventText = pool[idx % pool.length];

    card.innerHTML = `
      <div>
        <div class="m-head">
          <span class="m-name">${m.name}</span>
          <span class="m-rec"><span class="w">${m.w}</span>–<span class="l">${m.l}</span></span>
        </div>
        <div class="m-event">${eventText}</div>
      </div>
      <div class="m-action">
        <button class="btn sm ghost view-month-sb-btn" data-month="${m.name}" style="font-size:.72rem;padding:3px 7px">📖 Game Scorebook</button>
      </div>
    `;

    card.querySelector('.view-month-sb-btn').onclick = () => {
      openGameScorebookModal(m.name);
    };

    container.appendChild(card);
  });
}

// Setup Showdown Controls
function setupShowdownSectionUI() {
  const select = document.getElementById('showdownOpponent');
  select.innerHTML = '';

  const sport = draftState.sport;
  const benchmarks = sport === 'nba' ? NBA_SHOWDOWN_BENCHMARKS :
                     sport === 'nfl' ? NFL_SHOWDOWN_BENCHMARKS :
                     sport === 'nhl' ? NHL_SHOWDOWN_BENCHMARKS :
                     sport === 'wnba' ? WNBA_SHOWDOWN_BENCHMARKS :
                     sport === 'soccer' ? SOCCER_SHOWDOWN_BENCHMARKS :
                     sport === 'wsoccer' ? WSOCCER_SHOWDOWN_BENCHMARKS :
                     sport === 'tennis' ? TENNIS_SHOWDOWN_BENCHMARKS :
                     sport === 'wtennis' ? WTENNIS_SHOWDOWN_BENCHMARKS :
                     sport === 'golf' ? GOLF_SHOWDOWN_BENCHMARKS :
                     sport === 'wgolf' ? WGOLF_SHOWDOWN_BENCHMARKS : MLB_SHOWDOWN_BENCHMARKS;

  Object.keys(benchmarks).forEach(key => {
    const b = benchmarks[key];
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${b.name} (${b.rec}) · ${b.desc}`;
    select.appendChild(opt);
  });

  document.getElementById('btnRunShowdown').onclick = () => {
    runShowdownSeriesSimulation();
  };
}

function runShowdownSeriesSimulation() {
  const sport = draftState.sport;
  const benchmarks = sport === 'nba' ? NBA_SHOWDOWN_BENCHMARKS :
                     sport === 'nfl' ? NFL_SHOWDOWN_BENCHMARKS :
                     sport === 'nhl' ? NHL_SHOWDOWN_BENCHMARKS :
                     sport === 'wnba' ? WNBA_SHOWDOWN_BENCHMARKS :
                     sport === 'soccer' ? SOCCER_SHOWDOWN_BENCHMARKS :
                     sport === 'wsoccer' ? WSOCCER_SHOWDOWN_BENCHMARKS :
                     sport === 'tennis' ? TENNIS_SHOWDOWN_BENCHMARKS :
                     sport === 'wtennis' ? WTENNIS_SHOWDOWN_BENCHMARKS :
                     sport === 'golf' ? GOLF_SHOWDOWN_BENCHMARKS :
                     sport === 'wgolf' ? WGOLF_SHOWDOWN_BENCHMARKS : MLB_SHOWDOWN_BENCHMARKS;
  const oppKey = document.getElementById('showdownOpponent').value;
  const opp = benchmarks[oppKey];

  const seriesBoard = document.getElementById('seriesBoard');
  seriesBoard.style.display = 'block';

  let myWins = 0, oppWins = 0;
  const gameLogs = [];
  const maxGames = (sport === 'nfl' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? ((sport === 'golf' || sport === 'wgolf') ? 28 : ((sport === 'tennis' || sport === 'wtennis') ? 5 : 1)) : (sport === 'wnba' ? 5 : (sport === 'soccer' || sport === 'wsoccer' ? 2 : 7));
  const reqWins = sport === 'nfl' ? 1 : ((sport === 'golf' || sport === 'wgolf') ? 15 : ((sport === 'tennis' || sport === 'wtennis') ? 3 : (sport === 'wnba' ? 3 : (sport === 'soccer' || sport === 'wsoccer' ? 2 : 4))));

  for (let g = 1; g <= maxGames; g++) {
    if (myWins === reqWins || oppWins === reqWins) break;
    const myWinProb = draftState.cfg.mode === 'rookie' ? 0.35 : 0.22;
    const isMyWin = Math.random() < myWinProb;

    let scoreStr = '';
    if (sport === 'nba' || sport === 'wnba') {
      const myPts = isMyWin ? Math.floor(Math.random() * 14) + 98 : Math.floor(Math.random() * 16) + 78;
      const oppPts = isMyWin ? myPts - (Math.floor(Math.random() * 6) + 1) : myPts + (Math.floor(Math.random() * 18) + 8);
      scoreStr = `${draftState.teamName} ${myPts}, ${opp.name} ${oppPts}`;
    } else if (sport === 'nfl') {
      const myPts = isMyWin ? Math.floor(Math.random() * 10) + 17 : Math.floor(Math.random() * 10) + 3;
      const oppPts = isMyWin ? myPts - (Math.floor(Math.random() * 4) + 1) : myPts + (Math.floor(Math.random() * 21) + 7);
      scoreStr = `${draftState.teamName} ${myPts}, ${opp.name} ${oppPts}`;
    } else if (sport === 'nhl') {
      const myG = isMyWin ? Math.floor(Math.random() * 3) + 3 : Math.floor(Math.random() * 2);
      const oppG = isMyWin ? myG - 1 : myG + (Math.floor(Math.random() * 4) + 2);
      scoreStr = `${draftState.teamName} ${myG}, ${opp.name} ${oppG}`;
    } else if (sport === 'soccer' || sport === 'wsoccer') {
      const myG = isMyWin ? Math.floor(Math.random() * 2) + 1 : 0;
      const oppG = isMyWin ? myG - 1 : myG + (Math.floor(Math.random() * 3) + 1);
      scoreStr = `${draftState.teamName} ${myG}, ${opp.name} ${oppG}`;
    } else if (sport === 'tennis' || sport === 'wtennis') {
      const mySets = isMyWin ? 2 : Math.floor(Math.random() * 2);
      const oppSets = isMyWin ? Math.floor(Math.random() * 2) : 2;
      scoreStr = `${draftState.teamName} ${mySets} Sets, ${opp.name} ${oppSets} Sets`;
    } else if (sport === 'golf' || sport === 'wgolf') {
      const margin = isMyWin ? (Math.random() < 0.5 ? '1 UP' : '2&1') : (Math.random() < 0.5 ? '3&2' : '4&3');
      scoreStr = `${isMyWin ? draftState.teamName : opp.name} wins (${margin})`;
    } else {
      const myR = isMyWin ? Math.floor(Math.random() * 4) + 4 : Math.floor(Math.random() * 3);
      const oppR = isMyWin ? myR - (Math.floor(Math.random() * 2) + 1) : myR + (Math.floor(Math.random() * 5) + 2);
      scoreStr = `${draftState.teamName} ${myR}, ${opp.name} ${oppR}`;
    }

    if (isMyWin) myWins++; else oppWins++;

    gameLogs.push({
      gameNum: g,
      winner: isMyWin ? draftState.teamName : opp.name,
      scoreStr,
      myWins,
      oppWins
    });
  }

  document.getElementById('seriesTitle').textContent = `${draftState.teamName} vs ${opp.name}`;
  document.getElementById('seriesScore').innerHTML = `<span style="color:var(--chalk)">${myWins}</span> – <span style="color:var(--red)">${oppWins}</span> (${oppWins >= reqWins ? `${opp.name} Wins` : `${draftState.teamName} Wins`})`;

  const logContainer = document.getElementById('gameLogs');
  logContainer.innerHTML = '';
  gameLogs.forEach(log => {
    const item = document.createElement('div');
    item.className = 'game-log-item';
    item.innerHTML = `
      <div>
        <div class="g-title">MATCH ${log.gameNum}: ${log.scoreStr}</div>
        <div style="font-size:.72rem;color:var(--chalk-dim)">Standing: ${log.myWins}–${log.oppWins}</div>
      </div>
      <div class="g-actions">
        <button class="btn sm ghost show-g-sb-btn" style="font-size:.68rem;padding:2px 6px">📖 Scorebook</button>
      </div>
    `;
    item.querySelector('.show-g-sb-btn').onclick = () => {
      openGameScorebookModal(`Match ${log.gameNum} vs ${opp.name}`);
    };
    logContainer.appendChild(item);
  });

  if (oppKey === 'bobcats') unlockTrophy('showdown_bobcats');
  if (oppKey === 'spiders') unlockTrophy('showdown_spiders');
}

// Render Disasters Ticker
function renderDisastersTickerUI() {
  const container = document.getElementById('rTickerItems');
  container.innerHTML = '';
  const sport = draftState.sport;

  const nflHeadlines = [
    { date: 'Oct 04', text: 'Offense commits 4 consecutive pre-snap false start penalties on 1st and Goal.' },
    { date: 'Nov 15', text: 'Starting quarterback sacked 9 times; coach says offensive line is learning on the job.' },
    { date: 'Dec 06', text: 'Safety scored on opening drive when backup running back fumbles in own end zone.' },
    { date: 'Jan 02', text: 'Franchise finishes 0–16; fans throw parade in sub-zero blizzard.' }
  ];

  const nhlHeadlines = [
    { date: 'Nov 09', text: 'Starting goaltender yields 4 goals on first 6 shots; backup unavailable due to misplaced skates.' },
    { date: 'Dec 18', text: 'Defense pairs record -18 collective plus/minus during 3-game road trip.' },
    { date: 'Feb 04', text: 'Team outshot 52 to 11 in home ice rout.' },
    { date: 'Apr 08', text: 'Franchise sets historical mark with minus-195 season goal differential.' }
  ];

  const wnbaHeadlines = [
    { date: 'Jun 12', text: 'Team endures 11-minute scoring drought across 2nd and 3rd quarters.' },
    { date: 'Jul 04', text: 'Starting backcourt shoots combined 3-for-29 from the field.' },
    { date: 'Aug 19', text: '20-game losing skid confirmed as opponents hit 14 three-pointers.' },
    { date: 'Sep 11', text: 'Season concludes with franchise-low 3 victories.' }
  ];

  const soccerHeadlines = [
    { date: 'Sep 22', text: 'Defender scores 35-yard own goal trying to clear routine backpass.' },
    { date: 'Nov 14', text: 'Sporting director mistakenly offers contract extension to injured kit manager.' },
    { date: 'Jan 08', text: 'Team sets Premier League record with 785 consecutive minutes without a goal.' },
    { date: 'May 04', text: 'Relegation ratified with historically low single-digit point total.' }
  ];

  const wsoccerHeadlines = [
    { date: 'May 19', text: 'Team outshot 34 to 1 in scoreless home opener.' },
    { date: 'Jul 12', text: 'Goalkeeper loses water bottle and boot during 4-goal second half.' },
    { date: 'Aug 28', text: 'Club endures 23-match winless skid spanning entire summer.' },
    { date: 'Oct 02', text: 'Fans award wooden spoon in heartwarming post-match ceremony.' }
  ];

  const tennisHeadlines = [
    { date: 'Feb 10', text: 'Captain sends out doubles team that has never practiced together; loses 6–0, 6–0.' },
    { date: 'Apr 06', text: 'Singles rubber lasts 5 hours with 84 combined unforced errors.' },
    { date: 'Jul 18', text: 'Lead player hits 26 double faults and breaks three racquets.' },
    { date: 'Sep 21', text: 'Nation swept 0–5 in World Group playoff rout.' }
  ];

  const golfHeadlines = [
    { date: 'Day 1', text: 'Star pairing loses both morning and afternoon matches by 4&3 margin.' },
    { date: 'Day 2', text: 'Captain pairs two players who famously refuse to speak off the course.' },
    { date: 'Day 3', text: 'Anchor carding an 8 on par-3 water hole in singles match.' },
    { date: 'Final', text: 'Opposing side celebrates record 19–9 victory on 15th green.' }
  ];

  const nbaHeadlines = [
    { date: 'Nov 12', text: 'Franchise sets arena record with 24 consecutive missed jump shots in the 2nd quarter.' },
    { date: 'Jan 04', text: 'Starting point guard mistakenly passes ball directly to opposing head coach on the sideline.' },
    { date: 'Feb 18', text: 'Team mascot accidentally injures starting power forward during halftime trampoline dunk routine.' },
    { date: 'Mar 26', text: 'Arena scoreboard shuts down for 20 minutes; fans politely cheer for game to end early.' }
  ];

  const mlbHeadlines = [
    { date: 'Apr 18', text: 'Starting right fielder loses routine fly ball in the sun; three runs score on Little League home run.' },
    { date: 'Jun 14', text: 'Bullpen issues 8 walks in a single inning before recording first out.' },
    { date: 'Aug 02', text: 'Manager ejected in 1st inning for arguing balls and strikes with his own bat boy.' },
    { date: 'Sep 29', text: 'Team finishes season with more errors than total victories.' }
  ];

  const pool = sport === 'nfl' ? nflHeadlines :
               sport === 'nhl' ? nhlHeadlines :
               sport === 'wnba' ? wnbaHeadlines :
               sport === 'soccer' ? soccerHeadlines :
               sport === 'wsoccer' ? wsoccerHeadlines :
               (sport === 'tennis' || sport === 'wtennis') ? tennisHeadlines :
               (sport === 'golf' || sport === 'wgolf') ? golfHeadlines :
               sport === 'nba' ? nbaHeadlines : mlbHeadlines;

  pool.forEach(h => {
    const item = document.createElement('div');
    item.className = 'ticker-item';
    item.innerHTML = `<span class="ticker-date">${h.date}:</span> ${h.text}`;
    container.appendChild(item);
  });
}

// Render Scouting Wreckage
function renderScoutingWreckageUI() {
  const container = document.getElementById('rScout');
  const sport = draftState.sport;

  const players = (sport === 'nba' || sport === 'wnba') ? draftState.lineup.B.map(s => s.player).filter(Boolean) :
                  sport === 'nfl' ? [...draftState.lineup.OFF, ...draftState.lineup.DEF].map(s => s.player).filter(Boolean) :
                  sport === 'nhl' ? [...draftState.lineup.FWD, ...draftState.lineup.DEF, ...draftState.lineup.G].map(s => s.player).filter(Boolean) :
                  (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? draftState.lineup.H.map(s => s.player).filter(Boolean) :
                  [...draftState.lineup.H, ...draftState.lineup.P].map(s => s.player).filter(Boolean);

  const worstP = players[0] || { name: 'Futility Legend', src: { y: 2000, t: 'Tankers' } };
  const bestP = players[players.length - 1] || { name: 'Accidental Contributor', src: { y: 2000, t: 'Tankers' } };

  container.innerHTML = `
    <h3>🔍 Scouting the Wreckage</h3>
    <p><b>👑 Anchor of Futility:</b> <span style="color:var(--red)">${worstP.name}</span> (${worstP.src ? `${worstP.src.y} ${worstP.src.t}` : ''}) proved to be the bedrock of this historic collapse.</p>
    <p><b>⭐ Accidental Competency:</b> <span style="color:var(--gold)">${bestP.name}</span> accidentally contributed positive value, threatening the purity of the tank.</p>
  `;
}

// Render 3D Flip Cards for Roster
function renderRosterFlipCardsUI() {
  const container = document.getElementById('flips');
  container.innerHTML = '';

  const sport = draftState.sport;
  const staffSlots = [
    draftState.lineup.GM[0],
    (sport === 'nba' || sport === 'wnba' || sport === 'nfl' || sport === 'nhl' || sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? draftState.lineup.COACH[0] : draftState.lineup.MGR[0]
  ];

  const playerSlots = (sport === 'nba' || sport === 'wnba') ? draftState.lineup.B :
                      sport === 'nfl' ? [...draftState.lineup.OFF, ...draftState.lineup.DEF] :
                      sport === 'nhl' ? [...draftState.lineup.FWD, ...draftState.lineup.DEF, ...draftState.lineup.G] :
                      (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? draftState.lineup.H :
                      [...draftState.lineup.H, ...draftState.lineup.P];

  const allSlots = [...staffSlots, ...playerSlots];

  allSlots.forEach(slot => {
    const p = slot.player;
    if (!p) return;

    const flip = document.createElement('div');
    flip.className = 'flip';

    let backStatLines = '';
    let stampText = 'TANK ANCHOR';
    let stampClass = '';

    if (slot.kind === 'GM') {
      backStatLines = `
        <div class="statline"><span>Role:</span> <b>${sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf' ? 'Captain' : (sport === 'soccer' ? 'Sporting Director' : 'General Manager')}</b></div>
        <div class="statline"><span>Legacy:</span> <b>${p.stat || 'Executive Blueprint'}</b></div>
      `;
      stampText = 'FRONT OFFICE';
    } else if (slot.kind === 'COACH' || slot.kind === 'MGR') {
      backStatLines = `
        <div class="statline"><span>Role:</span> <b>${sport === 'golf' || sport === 'wgolf' ? 'Vice Captain' : (slot.label === 'COACH' ? 'Head Coach' : 'Field Manager')}</b></div>
        <div class="statline"><span>Tactics:</span> <b>${p.stat || 'Tactical Blueprint'}</b></div>
      `;
      stampText = (sport === 'golf' || sport === 'wgolf') ? 'VICE CAPTAIN' : (slot.label === 'COACH' ? 'HEAD COACH' : 'MANAGER');
    } else if (sport === 'nba' || sport === 'wnba') {
      const ppg = (p.p[2] / 10).toFixed(1);
      const rpg = (p.p[3] / 10).toFixed(1);
      const apg = (p.p[4] / 10).toFixed(1);
      const fg = (p.p[5] / 10).toFixed(1) + '%';
      const ts = (p.p[11] / 10).toFixed(1) + '%';
      const tov = (p.p[8] / 10).toFixed(1);

      backStatLines = `
        <div class="statline"><span>PPG / RPG / APG:</span> <b>${ppg} / ${rpg} / ${apg}</b></div>
        <div class="statline"><span>FG% / TS%:</span> <b>${fg} / ${ts}</b></div>
        <div class="statline"><span>Turnovers/G:</span> <b>${tov} TOV</b></div>
      `;

      if (p.p[5] < 380) stampText = 'BRICK MACHINE';
      else if (p.p[5] > 480) { stampText = 'TOO GOOD'; stampClass = 'good'; }

    } else if (sport === 'nfl') {
      backStatLines = `
        <div class="statline"><span>Position:</span> <b>${p.pos || 'ATH'}</b></div>
        <div class="statline"><span>Key Stat:</span> <b>${p.raw ? p.raw[2] : 0} Yards / Action</b></div>
      `;
      stampText = 'GRIDIRON CELLAR';

    } else if (sport === 'nhl') {
      backStatLines = `
        <div class="statline"><span>Position:</span> <b>${p.pos || 'F'}</b></div>
        <div class="statline"><span>Performance:</span> <b>${p.raw ? `${p.raw[2]}G / ${p.raw[3]}A` : 'Frozen'}</b></div>
      `;
      stampText = 'ICE CELLAR';

    } else if (sport === 'soccer' || sport === 'wsoccer') {
      backStatLines = `
        <div class="statline"><span>Position:</span> <b>${p.pos || 'MID'}</b></div>
        <div class="statline"><span>Matches:</span> <b>${p.raw ? p.raw[2] : 0} Apps · ${p.raw ? p.raw[3] : 0} G</b></div>
      `;
      stampText = 'RELEGATION';

    } else if (sport === 'tennis' || sport === 'wtennis') {
      backStatLines = `
        <div class="statline"><span>Slot:</span> <b>${p.pos || 'S'}</b></div>
        <div class="statline"><span>Record:</span> <b>${p.raw ? p.raw[2] : 0}W – ${p.raw ? p.raw[3] : 0}L Rubbers</b></div>
      `;
      stampText = 'DOUBLE FAULT';

    } else if (sport === 'golf' || sport === 'wgolf') {
      backStatLines = `
        <div class="statline"><span>Slot:</span> <b>${p.pos || 'P'}</b></div>
        <div class="statline"><span>Points:</span> <b>${p.raw ? (p.raw[2]/10).toFixed(1) : 0}W – ${p.raw ? (p.raw[3]/10).toFixed(1) : 0}L</b></div>
      `;
      stampText = 'WATER HAZARD';

    } else {
      if (p.kind === 'H') {
        const ops = (p.p[1] / 1000).toFixed(3);
        const pa = p.p[2] || 350;
        backStatLines = `
          <div class="statline"><span>OPS:</span> <b>.${p.p[1]}</b></div>
          <div class="statline"><span>Plate App:</span> <b>${pa} PA</b></div>
        `;
        if (p.p[1] < 550) stampText = 'SUB-MENDOZA';
        else if (p.p[1] > 750) { stampText = 'ALL-STAR'; stampClass = 'good'; }
      } else {
        const era = (p.p[1] / 100).toFixed(2);
        const ip = p.p[2] || 100;
        backStatLines = `
          <div class="statline"><span>ERA:</span> <b>${era}</b></div>
          <div class="statline"><span>Innings Pitched:</span> <b>${ip} IP</b></div>
        `;
        if (p.p[1] > 550) stampText = 'RUN MACHINE';
        else if (p.p[1] < 350) { stampText = 'ACE'; stampClass = 'good'; }
      }
    }

    const srcStr = p.src ? `${p.src.y || ''} ${p.src.t || ''}`.trim() : 'Historical';

    flip.innerHTML = `
      <div class="flip-in">
        <div class="face front">
          <span class="pos ${slot.kind === 'GM' ? 'gm-pos' : (slot.kind === 'COACH' || slot.kind === 'MGR' ? 'coach-pos' : '')}">${slot.label}</span>
          <div class="nm">${p.name}</div>
          <div style="font-size:.7rem;color:var(--chalk-dim)">${srcStr}</div>
        </div>
        <div class="face back">
          <div class="nm">${p.name}</div>
          <div class="src">${srcStr} · ${slot.label}</div>
          ${backStatLines}
          <div class="stamp ${stampClass}">${stampText}</div>
        </div>
      </div>
    `;

    flip.onclick = () => {
      flip.classList.toggle('done');
    };

    container.appendChild(flip);
  });

  // Auto flip stagger
  setTimeout(() => {
    document.querySelectorAll('.flip').forEach((f, i) => {
      setTimeout(() => f.classList.add('done'), i * 80);
    });
  }, 400);
}

// Bind Reveal Buttons
function bindRevealButtonsUI() {
  document.getElementById('againBtn').onclick = () => {
    document.getElementById('screen-reveal').classList.add('hidden');
    document.getElementById('screen-start').classList.remove('hidden');
  };

  document.getElementById('btnQuickScorebook').onclick = () => {
    openGameScorebookModal('Opening Day');
  };

  document.getElementById('btnRevealWorstTeam').onclick = () => {
    openWorstPossibleTeamModal();
  };

  document.getElementById('btnOpenCardModal').onclick = () => {
    openVintageCardModal();
  };

  document.getElementById('submitScoreBtn').onclick = () => {
    if (!lastCompletedRecord) return;
    const sport = draftState.sport;
    const players = (sport === 'nba' || sport === 'wnba') ? draftState.lineup.B.map(s => s.player).filter(Boolean) :
                    sport === 'nfl' ? [...draftState.lineup.OFF, ...draftState.lineup.DEF].map(s => s.player).filter(Boolean) :
                    sport === 'nhl' ? [...draftState.lineup.FWD, ...draftState.lineup.DEF, ...draftState.lineup.G].map(s => s.player).filter(Boolean) :
                    (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? draftState.lineup.H.map(s => s.player).filter(Boolean) :
                    [...draftState.lineup.H, ...draftState.lineup.P].map(s => s.player).filter(Boolean);

    const worst = players[0] ? players[0].name : 'Unknown';
    const anchor = players[1] ? players[1].name : 'Unknown';

    saveToLeaderboard({
      sport,
      record: `${lastCompletedRecord.wins}–${lastCompletedRecord.losses}`,
      team: draftState.teamName,
      diff: DIFFICULTY_CONFIG[draftState.difficulty].name,
      worst,
      anchor
    });
  };

  document.getElementById('copyCardBtn').onclick = () => {
    if (!lastCompletedRecord) return;
    const text = `🏆 THE CELLAR (${draftState.sport.toUpperCase()})\nFranchise: ${draftState.teamName}\nRecord: ${lastCompletedRecord.wins}–${lastCompletedRecord.losses}\nMode: ${DIFFICULTY_CONFIG[draftState.difficulty].name}\nCan you draft a worse team? Play The Cellar!`;
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 Scorecard copied to clipboard!');
    });
  };

  document.getElementById('btnRevealLeaderboard').onclick = () => {
    openLeaderboardModal();
  };
}

// ================= MODALS & CONTROLLERS =================
function bindGlobalModalEvents() {
  document.getElementById('closeScorebook').onclick = () => {
    document.getElementById('scorebookModal').classList.add('hidden');
  };

  document.getElementById('closeCardModal').onclick = () => {
    document.getElementById('cardModal').classList.add('hidden');
  };

  document.getElementById('btnOpenLeaderboard').onclick = () => {
    openLeaderboardModal();
  };
  document.getElementById('closeLeaderboard').onclick = () => {
    document.getElementById('leaderboardModal').classList.add('hidden');
  };

  document.getElementById('btnOpenTrophies').onclick = () => {
    openTrophiesModal();
  };
  document.getElementById('closeTrophies').onclick = () => {
    document.getElementById('trophyModal').classList.add('hidden');
  };

  document.getElementById('closeWorstTeam').onclick = () => {
    document.getElementById('worstTeamModal').classList.add('hidden');
  };

  document.getElementById('btnDownloadCard').onclick = () => {
    const canvas = document.getElementById('cardCanvas');
    const a = document.createElement('a');
    a.download = `The_Cellar_${draftState ? draftState.teamName.replace(/\s+/g,'_') : 'Team'}_Card.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    showToast('📥 Souvenir card downloaded!');
  };

  document.getElementById('btnCopyCardImage').onclick = () => {
    const canvas = document.getElementById('cardCanvas');
    canvas.toBlob(blob => {
      if (blob && navigator.clipboard && navigator.clipboard.write) {
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => {
          showToast('📋 Card image copied to clipboard!');
        });
      } else {
        showToast('Image clipboard copy not supported in this browser.');
      }
    });
  };
}

function openGameScorebookModal(label) {
  const sport = currentSport;
  const teamName = draftState ? draftState.teamName : 'Cellar Dwellers';
  const oppName = sport === 'nba' ? 'Chicago Dynasty' :
                  sport === 'nfl' ? '1985 Chicago Defense' :
                  sport === 'nhl' ? 'Montreal Dynasty' :
                  sport === 'wnba' ? 'Houston Comets' :
                  sport === 'soccer' ? 'Manchester Invincibles' :
                  sport === 'wsoccer' ? 'Portland Thorns Dynasty' :
                  sport === 'tennis' ? 'Davis Cup World Champions' :
                  sport === 'wtennis' ? 'Billie Jean King Cup Champions' :
                  sport === 'golf' ? 'European Ryder Cup Squad' :
                  sport === 'wgolf' ? 'European Solheim Cup Squad' : '1927 Yankees';

  const container = document.getElementById('sbDynamicContainer');
  document.getElementById('sbModalHeaderTitle').textContent = `📖 Official Game Ledger — ${label}`;

  if (sport === 'nba' || sport === 'wnba') {
    const playersA = draftState ? draftState.lineup.B.map(s => s.player).filter(Boolean) : [{ name:'Tank Guard', pos:'PG' }];
    const playersB = [{ name:'Opponent Guard', pos:'PG' }, { name:'Opponent Wing', pos:'SG' }, { name:'Opponent Forward', pos:'SF' }, { name:'Opponent Big', pos:'PF' }, { name:'Opponent Center', pos:'C' }];
    const data = generateBasketballGameData(teamName, oppName, playersA, playersB, sport === 'wnba');
    container.innerHTML = renderBasketballScorebookHTML(data);
  } else if (sport === 'nfl') {
    const playersA = draftState ? [...draftState.lineup.OFF, ...draftState.lineup.DEF].map(s => s.player).filter(Boolean) : [{ name:'Tank QB', pos:'QB' }];
    const playersB = [{ name:'Opponent QB', pos:'QB' }];
    const data = generateFootballGameData(teamName, oppName, playersA, playersB);
    container.innerHTML = renderFootballScorebookHTML(data);
  } else if (sport === 'nhl') {
    const playersA = draftState ? [...draftState.lineup.FWD, ...draftState.lineup.DEF, ...draftState.lineup.G].map(s => s.player).filter(Boolean) : [{ name:'Tank Center', pos:'C' }];
    const playersB = [{ name:'Opponent Forward', pos:'C' }];
    const data = generateHockeyGameData(teamName, oppName, playersA, playersB);
    container.innerHTML = renderHockeyScorebookHTML(data);
  } else if (sport === 'soccer' || sport === 'wsoccer') {
    const playersA = draftState ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [{ name:'Tank Striker', pos:'FWD' }];
    const playersB = [{ name:'Opponent Ace', pos:'FWD' }];
    const data = (sport === 'soccer' ? generateSoccerGameData : generateWSoccerGameData)(teamName, oppName, playersA, playersB);
    container.innerHTML = (sport === 'soccer' ? renderSoccerScorebookHTML : renderWSoccerScorebookHTML)(data);
  } else if (sport === 'tennis' || sport === 'wtennis') {
    const playersA = draftState ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [{ name:'Tank Ace', pos:'S1' }];
    const playersB = [{ name:'Opponent Ace', pos:'S1' }];
    const data = generateTennisGameData(teamName, oppName, playersA, playersB);
    container.innerHTML = renderTennisScorebookHTML(data);
  } else if (sport === 'golf' || sport === 'wgolf') {
    const playersA = draftState ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [{ name:'Tank Captain', pos:'P1' }];
    const playersB = [{ name:'Opponent Captain', pos:'P1' }];
    const data = generateGolfGameData(teamName, oppName, playersA, playersB);
    container.innerHTML = renderGolfScorebookHTML(data);
  } else {
    const playersA = draftState ? draftState.lineup.H.map(s => s.player).filter(Boolean) : [{ name:'Tank Batter', pos:'C' }];
    const playersB = [{ name:'Opponent Hitter 1', pos:'C' }, { name:'Opponent Hitter 2', pos:'1B' }];
    const data = generateBaseballGameData(teamName, oppName, playersA, playersB);
    container.innerHTML = renderBaseballScorebookHTML(data);
  }

  document.getElementById('scorebookModal').classList.remove('hidden');
}

function openVintageCardModal() {
  if (!draftState || !lastCompletedRecord) return;
  const canvas = document.getElementById('cardCanvas');
  const sport = draftState.sport;
  const players = (sport === 'nba' || sport === 'wnba') ? draftState.lineup.B.map(s => s.player).filter(Boolean) :
                  sport === 'nfl' ? [...draftState.lineup.OFF, ...draftState.lineup.DEF].map(s => s.player).filter(Boolean) :
                  sport === 'nhl' ? [...draftState.lineup.FWD, ...draftState.lineup.DEF, ...draftState.lineup.G].map(s => s.player).filter(Boolean) :
                  (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? draftState.lineup.H.map(s => s.player).filter(Boolean) :
                  [...draftState.lineup.H, ...draftState.lineup.P].map(s => s.player).filter(Boolean);

  drawVintageSouvenirCard(
    canvas,
    sport,
    draftState.teamName,
    `${lastCompletedRecord.wins}–${lastCompletedRecord.losses}`,
    players,
    'Futility Rating: A+'
  );

  document.getElementById('cardModal').classList.remove('hidden');
}

function openLeaderboardModal() {
  const tbody = document.getElementById('lbTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const entries = getLocalLeaderboard('all');

  const sportIcons = {
    mlb: '⚾ MLB',
    nba: '🏀 NBA',
    nfl: '🏈 NFL',
    nhl: '🏒 NHL',
    wnba: '🏀 WNBA',
    soccer: '⚽ Soccer (M)',
    wsoccer: '⚽ Soccer (W)',
    tennis: '🎾 Tennis (M)',
    wtennis: '🎾 Tennis (W)',
    golf: '⛳ Golf (M)',
    wgolf: '⛳ Golf (W)'
  };

  (entries || []).forEach((e, idx) => {
    const tr = document.createElement('tr');
    const badgeClass = e.diff && e.diff.includes('Rookie') ? 'easy' : 'hard';
    const recParts = (e.record || '0–0').split('–');
    tr.innerHTML = `
      <td class="lb-rank">#${idx + 1}</td>
      <td class="lb-record"><span class="w">${recParts[0] || '0'}</span>–<span class="l">${recParts[1] || '0'}</span></td>
      <td><b>${e.team || 'Team'}</b> <span class="lb-badge ${badgeClass}">${e.diff || 'Standard'}</span></td>
      <td>${sportIcons[e.sport] || '🏆 Sport'}</td>
      <td style="color:var(--red)">${e.worst || '—'}</td>
      <td style="color:var(--gold)">${e.anchor || '—'}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('leaderboardModal').classList.remove('hidden');
}

function openTrophiesModal() {
  const grid = document.getElementById('trophyGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const unlocked = getUnlockedTrophies();

  (TROPHIES || []).forEach(t => {
    const isUnlocked = Array.isArray(unlocked) && unlocked.includes(t.id);
    const card = document.createElement('div');
    card.className = 'trophy-card' + (isUnlocked ? ' unlocked' : '');
    card.innerHTML = `
      <div class="t-icon">${t.icon}</div>
      <div class="t-title">${t.title}</div>
      <div class="t-desc">${t.desc}</div>
      <div class="t-status">${isUnlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}</div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('trophyModal').classList.remove('hidden');
}

function openWorstPossibleTeamModal() {
  if (!draftState || !lastCompletedRecord) return;
  const sport = draftState.sport;

  document.getElementById('wcActualRec').textContent = `${lastCompletedRecord.wins}–${lastCompletedRecord.losses}`;
  document.getElementById('wcActualStats').textContent = `Your Drafted Performance`;

  const optimalWins = Math.max(0, Math.round(lastCompletedRecord.wins * 0.3));
  const optimalLosses = (lastCompletedRecord.wins + lastCompletedRecord.losses) - optimalWins;

  document.getElementById('wcOptimalRec').textContent = `${optimalWins}–${optimalLosses}`;
  document.getElementById('wcOptimalStats').textContent = `Theoretical Lowest Win Ceiling`;

  const grid = document.getElementById('worstTeamGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const slots = (sport === 'nba' || sport === 'wnba') ? (draftState.lineup.B || []) :
                sport === 'nfl' ? [...(draftState.lineup.OFF || []), ...(draftState.lineup.DEF || [])] :
                sport === 'nhl' ? [...(draftState.lineup.FWD || []), ...(draftState.lineup.DEF || []), ...(draftState.lineup.G || [])] :
                (sport === 'soccer' || sport === 'wsoccer' || sport === 'tennis' || sport === 'wtennis' || sport === 'golf' || sport === 'wgolf') ? (draftState.lineup.H || []) :
                [...(draftState.lineup.H || []), ...(draftState.lineup.P || [])];

  (slots || []).forEach(s => {
    const p = s.player;
    if (!p) return;
    const card = document.createElement('div');
    card.className = 'worst-player-card';

    let statText = '';
    if (sport === 'nba' || sport === 'wnba') {
      statText = `PPG: ${(p.p[2]/10).toFixed(1)} · <b>FG: ${(p.p[5]/10).toFixed(1)}%</b> · TS: ${(p.p[11]/10).toFixed(1)}%`;
    } else if (sport === 'nfl') {
      statText = `Position: ${s.label} · Snaps: 450+`;
    } else if (sport === 'nhl') {
      statText = `Position: ${s.label} · Season TOI: 900+`;
    } else if (sport === 'soccer' || sport === 'wsoccer') {
      statText = `Apps: ${p.raw ? p.raw[2] : 0} · <b>GA: ${p.raw ? p.raw[4] : 0}</b> · Rating: ${(p.raw && p.raw[6]) ? (p.raw[6]/10).toFixed(1) : '4.5'}`;
    } else if (sport === 'tennis' || sport === 'wtennis') {
      statText = `Rubbers: ${p.raw ? p.raw[2] : 0}W–${p.raw ? p.raw[3] : 0}L · <b>DFs: ${p.raw ? p.raw[4] : 0}</b> · UEs: ${p.raw ? p.raw[5] : 0}`;
    } else if (sport === 'golf' || sport === 'wgolf') {
      statText = `Points: ${(p.raw && p.raw[2]) ? (p.raw[2]/10).toFixed(1) : '0.0'} · <b>Water: ${p.raw ? p.raw[4] : 0}</b> · 3-Putts: ${p.raw ? p.raw[5] : 0}`;
    } else {
      if (p.kind === 'H') statText = `<b>OPS: .${p.p[1]}</b> · PA: ${p.p[2] || 300}`;
      else statText = `<b>ERA: ${(p.p[1]/100).toFixed(2)}</b> · IP: ${p.p[2] || 100}`;
    }

    const srcStr = p.src ? `${p.src.y || ''} ${p.src.t || ''}`.trim() : 'Historical';
    card.innerHTML = `
      <div class="w-pos">${s.label}</div>
      <div class="w-name">${p.name}</div>
      <div class="w-team">${srcStr}</div>
      <div class="w-stat">${statText}</div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('worstTeamModal').classList.remove('hidden');
}

// Global bootstrap on window load
window.addEventListener('DOMContentLoaded', () => {
  initSportPlatform();
});
