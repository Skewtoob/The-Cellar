"use strict";

const DATA = JSON.parse(document.getElementById('gamedata').textContent);
const NAMES = DATA.names, TYS = DATA.ty;
document.getElementById('yrspan').textContent = DATA.meta.minYear + "–" + DATA.meta.maxYear;

// Authentic baseball positional slots without DH
const POS_LABEL = {0:'C',1:'1B',2:'2B',3:'3B',4:'SS',5:'OF'};
const HIT_SLOTS = [
  {kind:'H',code:0,label:'C'},
  {kind:'H',code:1,label:'1B'},
  {kind:'H',code:2,label:'2B'},
  {kind:'H',code:3,label:'3B'},
  {kind:'H',code:4,label:'SS'},
  {kind:'H',code:5,label:'LF'},
  {kind:'H',code:5,label:'CF'},
  {kind:'H',code:5,label:'RF'},
];
const PIT_SLOTS = [
  {kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},
  {kind:'P',code:'SP',label:'SP'},{kind:'P',code:'SP',label:'SP'},
  {kind:'P',code:'RP',label:'RP'},{kind:'P',code:'RP',label:'RP'},
  {kind:'P',code:'CL',label:'CL'},
];
const ROLE_TAG = {0:'SP',1:'RP',2:'CL'};

// Difficulty configurations
const DIFFICULTY_CONFIG = {
  rookie: { name:'Rookie Tanker', peeks:20, rerolls:4, mulligans:1, showRecordClue:true, mode:'standard' },
  veteran: { name:'Veteran Tanker', peeks:12, rerolls:2, mulligans:0, showRecordClue:true, mode:'standard' },
  hardcore: { name:'Hardcore Futility', peeks:5, rerolls:0, mulligans:0, showRecordClue:false, mode:'standard' },
  daily: { name:'Daily Cellar', peeks:10, rerolls:2, mulligans:0, showRecordClue:true, mode:'daily' },
  mendoza: { name:'Mendoza Challenge', peeks:15, rerolls:3, mulligans:1, showRecordClue:true, mode:'mendoza' },
  ironman: { name:'Iron Man', peeks:0, rerolls:0, mulligans:0, showRecordClue:false, mode:'ironman' }
};

// Decades list
const ALL_DECADES = [
  { label:'1870s', start:1870, end:1879 },
  { label:'1880s', start:1880, end:1889 },
  { label:'1890s', start:1890, end:1899 },
  { label:'1900s', start:1900, end:1909 },
  { label:'1910s', start:1910, end:1919 },
  { label:'1920s', start:1920, end:1929 },
  { label:'1930s', start:1930, end:1939 },
  { label:'1940s', start:1940, end:1949 },
  { label:'1950s', start:1950, end:1959 },
  { label:'1960s', start:1960, end:1969 },
  { label:'1970s', start:1970, end:1979 },
  { label:'1980s', start:1980, end:1989 },
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const ERA_PRESETS = {
  all: ALL_DECADES.map(d=>d.label),
  modern: ['1980s','1990s','2000s','2010s','2020s'],
  liveball: ['1920s','1930s','1940s','1950s','1960s','1970s'],
  deadball: ['1870s','1880s','1890s','1900s','1910s'],
  '90s2000s': ['1990s','2000s'],
  '2010s2020s': ['2010s','2020s']
};

const FUTILITY_LORE = [
  "In 1899, the Cleveland Spiders lost 101 road games and had to pay visiting teams just to show up.",
  "Casey Stengel on the 1962 Mets: 'Can\\'t anybody here play this game?'",
  "Bob Uecker once remarked: 'I knew when my career was over. In 1965 my baseball card came out with no picture.'",
  "Mario Mendoza batted .198 in 1979, cementing the '.200 Mendoza Line' as baseball's benchmark of futility.",
  "In 2024, the Chicago White Sox set the modern AL record with 121 losses, including a 21-game skid.",
  "Bill Bergen played 11 MLB seasons as a catcher (1901–1911) with a career .170 batting average.",
  "John Gochnaur committed 98 errors at shortstop for the 1903 Cleveland Naps while batting .185.",
  "Anthony Young lost 27 consecutive pitching decisions for the Mets between 1992 and 1993.",
  "Marv Throneberry once hit a triple for the 1962 Mets, but was called out for missing both 1st and 2nd base.",
  "In 2019, Chris Davis endured an 0-for-54 hitless streak, the longest cold snap for a position player in MLB history.",
  "The 1916 Philadelphia Athletics finished 36–117, 40 games out of 7th place.",
  "Bob Buhl went 0-for-70 at the plate in 1962, setting the all-time mark for pitcher batting futility.",
  "The 1899 Spiders' owners transferred their best players (including Cy Young) to their other team in St. Louis.",
  "Casey Stengel on Marvelous Marv: 'Look at him, he\\'s 20 years old and in 10 years he has a chance to be 30.'",
  "The 1935 Boston Braves went 38–115 despite having a 40-year-old Babe Ruth on the roster for 28 games."
];

// 7-Game Showdown Opponent Benchmarks
const SHOWDOWN_BENCHMARKS = {
  spiders: {
    name: '1899 Cleveland Spiders',
    year: 1899,
    rec: '20–134',
    rsg: 3.4,
    rag: 8.1,
    desc: 'The gold standard of baseball catastrophe. Dropped 101 road games.',
    lineup: [
      { name:'Sport McAllister', pos:'C', stat:'.239 AVG, 14 E' },
      { name:'Tommy Tucker', pos:'1B', stat:'.249 AVG, 1 HR' },
      { name:'Joe Quinn', pos:'2B', stat:'.286 AVG, 53 E' },
      { name:'Suter Sullivan', pos:'3B', stat:'.192 AVG, 39 E' },
      { name:'Harry Lochhead', pos:'SS', stat:'.238 AVG, 72 E' },
      { name:'Dick Harley', pos:'LF', stat:'.251 AVG, 21 SB' },
      { name:'Tommy Dowd', pos:'CF', stat:'.278 AVG, 82 R' },
      { name:'Lave Cross', pos:'RF', stat:'.235 AVG, 12 2B' }
    ],
    pitcher: { name:'Jim Hughey', pos:'SP', stat:'4–30, 5.41 ERA' }
  },
  mets: {
    name: '1962 New York Mets',
    year: 1962,
    rec: '40–120',
    rsg: 3.8,
    rag: 6.0,
    desc: "Casey Stengel's inaugural lovable losers. 120 losses and 210 errors.",
    lineup: [
      { name:'Choo-Choo Coleman', pos:'C', stat:'.250 AVG, 6 HR' },
      { name:'Marv Throneberry', pos:'1B', stat:'.244 AVG, 16 HR, 17 E' },
      { name:'Charlie Neal', pos:'2B', stat:'.260 AVG, 11 HR' },
      { name:'Felix Mantilla', pos:'3B', stat:'.275 AVG, 11 HR' },
      { name:'Elio Chacon', pos:'SS', stat:'.236 AVG, 19 E' },
      { name:'Frank Thomas', pos:'LF', stat:'.266 AVG, 34 HR' },
      { name:'Richie Ashburn', pos:'CF', stat:'.306 AVG, 7 HR' },
      { name:'Jim Hickman', pos:'RF', stat:'.197 AVG, 13 HR' }
    ],
    pitcher: { name:'Roger Craig', pos:'SP', stat:'10–24, 4.51 ERA' }
  },
  tigers: {
    name: '2003 Detroit Tigers',
    year: 2003,
    rec: '43–119',
    rsg: 3.6,
    rag: 5.9,
    desc: "Alan Trammell's rebuilding year. Escaped 120 losses on the final day.",
    lineup: [
      { name:'Brandon Inge', pos:'C', stat:'.203 AVG, 8 HR' },
      { name:'Carlos Pena', pos:'1B', stat:'.248 AVG, 18 HR' },
      { name:'Warren Morris', pos:'2B', stat:'.272 AVG, 6 HR' },
      { name:'Dean Palmer', pos:'3B', stat:'.140 AVG, 0 HR' },
      { name:'Ramon Santiago', pos:'SS', stat:'.225 AVG, 2 HR' },
      { name:'Craig Monroe', pos:'LF', stat:'.240 AVG, 23 HR' },
      { name:'Alex Sanchez', pos:'CF', stat:'.289 AVG, 44 SB' },
      { name:'Bobby Higginson', pos:'RF', stat:'.235 AVG, 14 HR' }
    ],
    pitcher: { name:'Mike Maroth', pos:'SP', stat:'9–21, 5.73 ERA' }
  },
  whitesox: {
    name: '2024 Chicago White Sox',
    year: 2024,
    rec: '41–121',
    rsg: 3.1,
    rag: 5.1,
    desc: 'The modern futility record. 21-game losing skid and 121 losses.',
    lineup: [
      { name:'Korey Lee', pos:'C', stat:'.211 AVG, 12 HR' },
      { name:'Andrew Vaughn', pos:'1B', stat:'.246 AVG, 19 HR' },
      { name:'Nicky Lopez', pos:'2B', stat:'.241 AVG, 1 HR' },
      { name:'Lenyn Sosa', pos:'3B', stat:'.254 AVG, 8 HR' },
      { name:'Paul DeJong', pos:'SS', stat:'.228 AVG, 18 HR' },
      { name:'Andrew Benintendi', pos:'LF', stat:'.229 AVG, 20 HR' },
      { name:'Luis Robert Jr.', pos:'CF', stat:'.224 AVG, 14 HR' },
      { name:'Gavin Sheets', pos:'RF', stat:'.233 AVG, 10 HR' }
    ],
    pitcher: { name:'Chris Flexen', pos:'SP', stat:'3–15, 4.95 ERA' }
  },
  yankees: {
    name: '1927 NY Yankees',
    year: 1927,
    rec: '110–44',
    rsg: 6.3,
    rag: 3.2,
    desc: "Murderers' Row. Ruth (60 HR) and Gehrig (47 HR). Lethal mismatch!",
    lineup: [
      { name:'Pat Collins', pos:'C', stat:'.275 AVG, 7 HR' },
      { name:'Lou Gehrig', pos:'1B', stat:'.373 AVG, 47 HR, 173 RBI' },
      { name:'Tony Lazzeri', pos:'2B', stat:'.309 AVG, 18 HR, 102 RBI' },
      { name:'Joe Dugan', pos:'3B', stat:'.269 AVG, 2 HR' },
      { name:'Mark Koenig', pos:'SS', stat:'.285 AVG, 3 HR' },
      { name:'Babe Ruth', pos:'LF', stat:'.356 AVG, 60 HR, 165 RBI' },
      { name:'Earle Combs', pos:'CF', stat:'.356 AVG, 231 H, 137 R' },
      { name:'Bob Meusel', pos:'RF', stat:'.337 AVG, 8 HR, 103 RBI' }
    ],
    pitcher: { name:'Waite Hoyt', pos:'SP', stat:'22–7, 2.63 ERA' }
  }
};

// Global App State
let selectedDifficulty = 'rookie';
let selectedDecades = new Set(ALL_DECADES.map(d=>d.label));
let lastCompletedRecord = null;
let lastSimulatedShowdown = null;
let currentScorebookData = null;
let activeSbTeam = 'A';
let S = null;

// PRNG for Daily Seed
function getDailySeed() {
  const d = new Date();
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}

function createPRNG(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function() {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------- UI Initialization ----------
function initStartUI() {
  const todayStr = new Date().toLocaleDateString('en-US', { month:'short', day:'numeric' });
  const dBadge = document.getElementById('dailyDateBadge');
  if (dBadge) dBadge.textContent = todayStr;

  const grid = document.getElementById('decadesGrid');
  grid.innerHTML = '';
  ALL_DECADES.forEach(dec => {
    const chip = document.createElement('div');
    chip.className = 'decade-chip selected';
    chip.dataset.label = dec.label;
    chip.textContent = dec.label;
    chip.addEventListener('click', () => toggleDecade(dec.label));
    grid.appendChild(chip);
  });

  document.querySelectorAll('.diff-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.diff-card').forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      selectedDifficulty = card.dataset.diff;
    });
  });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.preset-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const presetKey = btn.dataset.preset;
      applyPreset(presetKey);
    });
  });

  document.getElementById('btnSelectAllDecades').addEventListener('click', () => {
    selectedDecades = new Set(ALL_DECADES.map(d=>d.label));
    updateDecadeChipsUI();
    document.querySelectorAll('.preset-btn').forEach(b=>b.classList.remove('active'));
    document.querySelector('.preset-btn[data-preset="all"]').classList.add('active');
  });

  document.getElementById('btnClearDecades').addEventListener('click', () => {
    selectedDecades = new Set(['2010s','2020s']);
    updateDecadeChipsUI();
    document.querySelectorAll('.preset-btn').forEach(b=>b.classList.remove('active'));
  });

  // Scorebook tabs
  document.getElementById('tabSbTeamA').addEventListener('click', () => switchScorebookTab('A'));
  document.getElementById('tabSbTeamB').addEventListener('click', () => switchScorebookTab('B'));
  document.getElementById('closeScorebook').addEventListener('click', () => {
    document.getElementById('scorebookModal').classList.add('hidden');
  });

  // Quick Scorebook button
  document.getElementById('btnQuickScorebook').addEventListener('click', () => {
    if (!lastCompletedRecord) return;
    const opp = SHOWDOWN_BENCHMARKS.spiders;
    const sbData = generateGameScorebook(lastCompletedRecord, opp, 1, { title:'Opening Day Collapse' });
    openScorebookModal(sbData);
  });

  updateTeamsCountBadge();
  showStartBest();
}

function applyPreset(presetKey) {
  const decs = ERA_PRESETS[presetKey];
  if (decs) {
    selectedDecades = new Set(decs);
    updateDecadeChipsUI();
  }
}

function toggleDecade(label) {
  if (selectedDecades.has(label)) {
    if (selectedDecades.size > 1) {
      selectedDecades.delete(label);
    } else {
      showToast('You must keep at least 1 decade selected!');
      return;
    }
  } else {
    selectedDecades.add(label);
  }
  document.querySelectorAll('.preset-btn').forEach(b=>b.classList.remove('active'));
  updateDecadeChipsUI();
}

function updateDecadeChipsUI() {
  document.querySelectorAll('.decade-chip').forEach(chip => {
    const label = chip.dataset.label;
    chip.classList.toggle('selected', selectedDecades.has(label));
  });
  const summary = document.getElementById('selectedDecadesSummary');
  if (selectedDecades.size === ALL_DECADES.length) {
    summary.textContent = 'All ' + ALL_DECADES.length + ' decades selected';
  } else {
    summary.textContent = selectedDecades.size + ' decade' + (selectedDecades.size===1?'':'s') + ' selected';
  }
  updateTeamsCountBadge();
}

function getFilteredTeams() {
  const ranges = ALL_DECADES.filter(d => selectedDecades.has(d.label));
  return TYS.filter(ty => {
    return ranges.some(r => ty.y >= r.start && ty.y <= r.end);
  });
}

function updateTeamsCountBadge() {
  const count = getFilteredTeams().length;
  document.getElementById('availTeamsCount').textContent = count.toLocaleString() + ' Teams Available';
  const startBtn = document.getElementById('startBtn');
  if (count === 0) {
    startBtn.disabled = true;
    startBtn.textContent = 'Select a decade with teams';
  } else {
    startBtn.disabled = false;
    startBtn.textContent = 'Begin the tank job ▸';
  }
}

// ---------- Game Lifecycle ----------
function newGame(teamName) {
  const diff = DIFFICULTY_CONFIG[selectedDifficulty] || DIFFICULTY_CONFIG.veteran;
  const filteredTeams = getFilteredTeams();
  if (!filteredTeams.length) {
    showToast('No teams in selected decades. Please select decades.');
    return;
  }

  let eraLabel = 'All-Time';
  if (selectedDecades.size !== ALL_DECADES.length) {
    eraLabel = Array.from(selectedDecades).sort().join(', ');
  }
  if (diff.mode === 'daily') {
    eraLabel = 'Daily Seed (' + new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }) + ')';
  }

  let prng = Math.random;
  if (diff.mode === 'daily') {
    const seed = getDailySeed();
    const rng = createPRNG(seed);
    prng = () => rng();
  }

  S = {
    team: teamName,
    difficulty: selectedDifficulty,
    diffConfig: diff,
    eraLabel: eraLabel,
    availableTeams: filteredTeams,
    prng: prng,
    slots: [...HIT_SLOTS, ...PIT_SLOTS].map((s,i)=>({...s, id:i, fill:null})),
    peeks: diff.peeks,
    rerolls: diff.rerolls,
    mulligans: diff.mulligans,
    peeked: new Set(),
    cur: null,
    totalRerollsUsed: 0,
    totalPeeksUsed: 0,
    chosenTeams: [], // Array of { ty, round, slotCode, kind } for each accepted draft step
  };

  rollTeam();
  show('screen-draft');
  document.getElementById('dTeam').textContent = teamName;
  document.getElementById('dSettings').textContent = diff.name + ' · ' + eraLabel;

  const mBanner = document.getElementById('mendozaBanner');
  if (diff.mode === 'mendoza') {
    mBanner.classList.remove('hidden');
    updateMendozaProgress();
  } else {
    mBanner.classList.add('hidden');
  }

  cycleLore();
  renderDraft();
}

function cycleLore() {
  const loreBox = document.getElementById('loreText');
  if (loreBox) {
    const item = FUTILITY_LORE[Math.floor(Math.random() * FUTILITY_LORE.length)];
    loreBox.textContent = item;
  }
}

function updateMendozaProgress() {
  const mProg = document.getElementById('mendozaProgress');
  if (!mProg) return;
  const hitters = S.slots.filter(s=>s.kind==='H'&&s.fill);
  const sub200 = hitters.filter(h => h.fill.avg < 0.200).length;
  mProg.textContent = sub200 + ' / 8 Sub-.200 Hitters Drafted';
}

function openHitSlotFor(posCode){ 
  return S.slots.find(s=>s.kind==='H' && !s.fill && s.code===posCode); 
}

function anyOpenPitSlot(){ 
  return S.slots.some(s=>s.kind==='P' && !s.fill); 
}

function isPlayerDrafted(name){
  if(!name) return false;
  const target = name.trim().toLowerCase();
  return S.slots.some(s => s.fill && s.fill.name && s.fill.name.trim().toLowerCase() === target);
}

function teamHasEligible(ty){
  const draftedNames = new Set(S.slots.filter(s=>s.fill && s.fill.name).map(s=>s.fill.name.trim().toLowerCase()));
  const openCodes = new Set(S.slots.filter(s=>s.kind==='H'&&!s.fill).map(s=>s.code));
  
  const canDraftHitter = ty.H.some(h => openCodes.has(h[1]) && !draftedNames.has((NAMES[h[0]]||'').trim().toLowerCase()));
  if (canDraftHitter) return true;
  
  if (anyOpenPitSlot()) {
    const canDraftPitcher = ty.P.some(p => !draftedNames.has((NAMES[p[0]]||'').trim().toLowerCase()));
    if (canDraftPitcher) return true;
  }
  return false;
}

function rollTeam(){
  let ty, guard=0;
  const pool = S.availableTeams;
  const rng = S.prng || Math.random;
  do {
    ty = pool[(rng()*pool.length)|0];
    guard++;
  } while(!teamHasEligible(ty) && guard < 600);
  S.cur = ty;
  S.peeked = new Set();
}

function rerollCurrentTeam() {
  if (S.rerolls <= 0) {
    showToast('No team passes remaining!');
    return;
  }
  S.rerolls--;
  S.totalRerollsUsed++;
  rollTeam();
  cycleLore();
  renderDraft();
  showToast('Passed to a new historical franchise!');
}

function placeHitter(p){
  const slot = openHitSlotFor(p.posCode);
  if (!slot) return false;
  slot.fill = p;
  return true;
}

function placePitcher(p){
  let slot = S.slots.find(s=>s.kind==='P' && !s.fill && s.code===p.role);
  if (!slot) slot = S.slots.find(s=>s.kind==='P' && !s.fill);
  if (!slot) return false;
  slot.fill = p;
  return true;
}

function parseHitter(h, ty) {
  const name = NAMES[h[0]];
  const posCode = h[1];
  const ab = h[2] || 0;
  const avg = (h[3] || 0) / 1000;
  const obp = (h[4] || 0) / 1000;
  const slg = (h[5] || 0) / 1000;
  const ops = ((h[4] || 0) + (h[5] || 0)) / 1000;
  const hr = h[6] || 0;
  const e = Math.round(6 + (ab / 450) * 12);
  return {
    kind: 'H',
    name: name,
    posCode: posCode,
    pos: POS_LABEL[posCode],
    ab: ab,
    avg: avg,
    obp: obp,
    slg: slg,
    ops: ops,
    hr: hr,
    e: e,
    t: ty ? ty.t : '',
    yr: ty ? ty.y : '',
    _sourceTeam: ty
  };
}

function parsePitcher(pt, ty) {
  const name = NAMES[pt[0]];
  const role = ROLE_TAG[pt[1]] || 'RP';
  const era = (pt[2] || 0) / 100;
  const whip = (pt[3] || 0) / 100;
  const w = pt[4] || 0;
  const l = pt[5] || 0;
  const sv = pt[6] || 0;
  const ip = pt[7] || 0;
  return {
    kind: 'P',
    name: name,
    role: role,
    era: era,
    whip: whip,
    w: w,
    l: l,
    sv: sv,
    ip: ip,
    t: ty ? ty.t : '',
    yr: ty ? ty.y : '',
    _sourceTeam: ty
  };
}

function draft(idx, kind){
  const ty = S.cur;
  if(kind==='H'){
    const h = ty.H[idx];
    const name = NAMES[h[0]];
    if (isPlayerDrafted(name)) {
      showToast(name + ' is already on your roster!');
      return;
    }
    const p = parseHitter(h, ty);
    if(!placeHitter(p)){
      showToast("No open " + p.pos + " slot available!");
      return;
    }
    S.chosenTeams.push({ ty, kind: 'H', player: p });
  } else {
    const pt = ty.P[idx];
    const name = NAMES[pt[0]];
    if (isPlayerDrafted(name)) {
      showToast(name + ' is already on your roster!');
      return;
    }
    const p = parsePitcher(pt, ty);
    if(!placePitcher(p)){
      showToast("Pitching staff is full!");
      return;
    }
    S.chosenTeams.push({ ty, kind: 'P', player: p });
  }

  if (S.diffConfig.mode === 'mendoza') {
    updateMendozaProgress();
  }

  const filled = S.slots.filter(s=>s.fill).length;
  if(filled === S.slots.length){
    reveal();
    return;
  }
  rollTeam();
  cycleLore();
  renderDraft();
}

function dfaSlot(slotId) {
  if (S.mulligans <= 0) {
    showToast('No DFA Mulligans remaining!');
    return;
  }
  const slot = S.slots.find(s => s.id === slotId);
  if (!slot || !slot.fill) return;

  const releasedName = slot.fill.name;
  slot.fill = null;
  S.mulligans--;

  if (S.diffConfig.mode === 'mendoza') {
    updateMendozaProgress();
  }

  renderDraft();
  showToast('Designated ' + releasedName + ' for Assignment. Slot reopened!');
}

function peek(idx, kind, ev){
  ev.stopPropagation();
  if(S.peeks <= 0){
    showToast("Out of scouting peeks!");
    return;
  }
  const k = kind + ':' + idx;
  if(S.peeked.has(k)) return;
  S.peeks--;
  S.totalPeeksUsed++;
  S.peeked.add(k);
  renderDraft();
}

function peekLine(kind, item){
  if(kind==='H'){
    const avg = (item[3] || 0) / 1000;
    const ops = ((item[4] || 0) + (item[5] || 0)) / 1000;
    const hr = item[6] || 0;
    const ab = item[2] || 0;
    return fmt3(avg) + ' AVG · ' + hr + ' HR · ' + fmt3(ops) + ' OPS (' + ab + ' AB)';
  } else {
    const era = (item[2] || 0) / 100;
    const whip = (item[3] || 0) / 100;
    const w = item[4] || 0;
    const l = item[5] || 0;
    const ip = item[7] || 0;
    return era.toFixed(2) + ' ERA · ' + whip.toFixed(2) + ' WHIP · ' + w + '–' + l + ' (' + ip + ' IP)';
  }
}

function show(id){
  ['screen-start','screen-draft','screen-reveal'].forEach(s => {
    document.getElementById(s).classList.toggle('hidden', s !== id);
  });
  window.scrollTo({top:0, behavior:'smooth'});
}

function renderDraft(){
  const filled = S.slots.filter(s=>s.fill).length;
  document.getElementById('dFilled').textContent = filled;
  document.getElementById('peekCount').textContent = S.peeks;
  document.getElementById('rerollCount').textContent = S.rerolls;

  const rerollBtn = document.getElementById('rerollBtn');
  rerollBtn.disabled = (S.rerolls <= 0);

  const lEl = document.getElementById('lineup');
  const hitSlots = S.slots.filter(s=>s.kind==='H');
  const spSlots = S.slots.filter(s=>s.kind==='P' && s.code==='SP');
  const rpSlots = S.slots.filter(s=>s.kind==='P' && (s.code==='RP'||s.code==='CL'));

  const mLeft = S.mulligans;
  const dfaNote = mLeft > 0 ? ` <span style="font-size:.7rem;color:var(--red);font-weight:normal">(${mLeft} DFA Available)</span>` : '';

  let html = '<h3><span>LINEUP CARD</span>' + dfaNote + '</h3>';
  html += hitSlots.map(s => slotRow(s)).join('');
  html += '<div class="divlabel">ROTATION</div>';
  html += spSlots.map(s => slotRow(s)).join('');
  html += '<div class="divlabel">BULLPEN</div>';
  html += rpSlots.map(s => slotRow(s)).join('');
  lEl.innerHTML = html;

  // Bind DFA buttons
  lEl.querySelectorAll('.dfa-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dfaSlot(parseInt(btn.dataset.slotId, 10));
    });
  });

  const ty = S.cur;
  document.getElementById('poolSrc').innerHTML = ty.t + ' <span class="yr">' + ty.y + '</span>';

  // Team Record Clue based on difficulty
  const clueContainer = document.getElementById('teamClueContainer');
  if (S.diffConfig.showRecordClue && ty.tw !== undefined && ty.tl !== undefined) {
    const isBad = ty.tl > ty.tw;
    const isGood = ty.tw > 90;
    const badgeClass = isBad ? 'bad-team' : (isGood ? 'good-team' : 'avg-team');
    clueContainer.innerHTML = `<span class="team-badge ${badgeClass}">Historic Record: ${ty.tw}–${ty.tl}</span>`;
  } else {
    clueContainer.innerHTML = `<span class="team-badge avg-team">Historic Record: ???–???</span>`;
  }

  const pEl = document.getElementById('pool');
  const openCodes = new Set(S.slots.filter(s=>s.kind==='H'&&!s.fill).map(s=>s.code));
  const openPit = anyOpenPitSlot();
  const draftedNames = new Set(S.slots.filter(s=>s.fill && s.fill.name).map(s=>s.fill.name.trim().toLowerCase()));

  let poolHtml = '<div class="poolgrp"><h4>Position Players</h4><div class="cards">';
  ty.H.forEach((h, idx) => {
    const name = NAMES[h[0]];
    const posCode = h[1];
    const alreadyDrafted = draftedNames.has(name.trim().toLowerCase());
    const isEligible = openCodes.has(posCode) && !alreadyDrafted;
    poolHtml += pcard('H', idx, h, name, isEligible, alreadyDrafted);
  });
  poolHtml += '</div></div>';

  poolHtml += '<div class="poolgrp"><h4>Pitching Staff</h4><div class="cards">';
  ty.P.forEach((p, idx) => {
    const name = NAMES[p[0]];
    const alreadyDrafted = draftedNames.has(name.trim().toLowerCase());
    const isEligible = openPit && !alreadyDrafted;
    poolHtml += pcard('P', idx, p, name, isEligible, alreadyDrafted);
  });
  poolHtml += '</div></div>';

  pEl.innerHTML = poolHtml;

  // Bind clicks
  pEl.querySelectorAll('.pcard').forEach(el => {
    const idx = parseInt(el.dataset.idx, 10);
    const kind = el.dataset.kind;
    const eligible = el.dataset.eligible === 'true';

    el.addEventListener('click', () => {
      if(eligible) draft(idx, kind);
    });

    const pBtn = el.querySelector('.peekbtn');
    if(pBtn){
      pBtn.addEventListener('click', (ev) => peek(idx, kind, ev));
    }
  });
}

function slotRow(s){
  const hasPlayer = !!s.fill;
  const showDfa = hasPlayer && (S.mulligans > 0);
  return `
    <div class="slot ${hasPlayer?'on':''}">
      <div class="slot-main">
        <span class="pos">${s.label}</span>
        <span class="nm ${hasPlayer?'':'open'}">${hasPlayer ? esc(s.fill.name) : '— open —'}</span>
      </div>
      ${showDfa ? `<button class="dfa-btn" data-slot-id="${s.id}" title="Designate for Assignment">DFA</button>` : ''}
    </div>
  `;
}

function pcard(kind, idx, raw, name, eligible, alreadyDrafted){
  const k = kind + ':' + idx;
  const peeked = S.peeked.has(k);
  const tag = kind==='H' ? POS_LABEL[raw[1]] : ROLE_TAG[raw[1]];
  const tagClass = (kind==='P' ? tag.toLowerCase() : '');
  const dead = !eligible;

  let deadReason = '';
  if (alreadyDrafted) deadReason = ' · Already Drafted';
  else if (dead && kind === 'H') deadReason = ' · Slot Filled';
  else if (dead && kind === 'P') deadReason = ' · Staff Full';

  return `
    <div class="pcard ${dead?'dead':''} ${peeked?'peeked':''}" data-kind="${kind}" data-idx="${idx}" data-eligible="${eligible}">
      <span class="tag ${tagClass}">${tag}</span>
      <div class="nm">${esc(name)}</div>
      <div class="meta">${kind==='H'?POS_LABEL[raw[1]]+' · '+raw[2]+' AB'+deadReason : ROLE_TAG[raw[1]]+' · '+raw[7]+' IP'+deadReason}</div>
      ${peeked ? `<div class="peekline">${peekLine(kind, raw)}</div>` : ''}
      ${!peeked && !dead && S.peeks > 0 ? `<button class="peekbtn" type="button">👁 peek</button>` : ''}
      ${!peeked && !dead && S.peeks === 0 ? `<div class="qmark">?</div>` : ''}
    </div>
  `;
}

// ---------- Season Simulation Engine ----------
function computeRecord(slots){
  const hitters = slots.filter(s=>s.kind==='H').map(s=>s.fill);
  const pitchers = slots.filter(s=>s.kind==='P').map(s=>s.fill);

  const LINEUP_WEIGHTS = [1.25, 1.20, 1.30, 1.25, 1.05, 0.95, 0.85, 0.75];
  let sumOps = 0, sumWeight = 0;
  let totalHitterAB = 0, totalErrors = 0;

  hitters.forEach((h, i) => {
    const w = LINEUP_WEIGHTS[i] || 1.0;
    const ops = h.ops || 0.650;
    const ab = h.ab || 300;
    sumOps += ops * w;
    sumWeight += w;
    totalHitterAB += ab;
    totalErrors += (h.e || 10);
  });

  const avgOps = sumOps / sumWeight;
  let rawRsg = ((avgOps - 0.700) * 11) + 4.3;
  const sub200Penalty = hitters.filter(h => (h.avg || 0) < 0.200).length * 0.16;
  const errorPenalty = Math.max(0, (totalErrors - 90) * 0.008);
  const rsg = Math.max(1.1, Math.min(8.5, rawRsg - sub200Penalty - errorPenalty));

  const sps = pitchers.filter(p=>p.role==='SP');
  const rels = pitchers.filter(p=>p.role!=='SP');

  let spEraSum = 0, spIpSum = 0;
  sps.forEach(p => {
    const ip = Math.max(15, p.ip || 100);
    spEraSum += (p.era || 4.50) * ip;
    spIpSum += ip;
  });
  const spAvgEra = spIpSum > 0 ? (spEraSum / spIpSum) : 4.80;

  let rpEraSum = 0, rpIpSum = 0;
  rels.forEach(p => {
    const ip = Math.max(10, p.ip || 40);
    rpEraSum += (p.era || 4.50) * ip;
    rpIpSum += ip;
  });
  const rpAvgEra = rpIpSum > 0 ? (rpEraSum / rpIpSum) : 4.80;

  const teamEra = (spAvgEra * 0.68) + (rpAvgEra * 0.32);
  const defensiveUnearnedRuns = (totalErrors / 162) * 0.6;
  const rag = Math.max(1.8, Math.min(11.5, teamEra + defensiveUnearnedRuns));

  const exp = 1.83;
  const rsgP = Math.pow(rsg, exp);
  const ragP = Math.pow(rag, exp);
  const winPct = rsgP / (rsgP + ragP);
  const wins = Math.max(0, Math.min(162, Math.round(winPct * 162)));
  const losses = 162 - wins;

  let worstBatter = hitters[0];
  let lowestOps = 999;
  hitters.forEach(h => {
    if(h.ops < lowestOps){ lowestOps = h.ops; worstBatter = h; }
  });

  let worstPitcher = pitchers[0];
  let highestEra = -1;
  pitchers.forEach(p => {
    if(p.era > highestEra){ highestEra = p.era; worstPitcher = p; }
  });

  let bestBatter = hitters[0];
  let highestOps = -1;
  hitters.forEach(h => {
    if(h.ops > highestOps){ highestOps = h.ops; bestBatter = h; }
  });

  return {
    wins, losses, rsg, rag, avgOps, teamEra,
    worstBatter, worstPitcher, bestBatter,
    hitters, pitchers, totalErrors
  };
}

function generateMonthlyTimeline(R) {
  const months = [
    { name:'April', g:26, desc:'Cold bats & chilly bullpen arms lead to an early division burial.' },
    { name:'May', g:28, desc:'The rotation yields batting practice fastballs; fans start wearing paper bags.' },
    { name:'June', g:27, desc:'A midsummer 14-game losing skid cements last place in the standings.' },
    { name:'July', g:26, desc:'The trade deadline passes with zero contenders wanting your outfielders.' },
    { name:'August', g:28, desc:'Dog days of summer: bullpen blows 9 leads in the 8th and 9th innings.' },
    { name:'Sep/Oct', g:27, desc:'Playing out the string in empty stadiums on the way to historic futility.' }
  ];

  let remainingWins = R.wins;
  let remainingLosses = R.losses;

  return months.map((m, i) => {
    const isLast = (i === months.length - 1);
    let mW = 0;
    if (isLast) {
      mW = remainingWins;
    } else {
      const share = m.g / 162;
      const expected = Math.round(R.wins * share);
      mW = Math.max(0, Math.min(remainingWins, expected + Math.floor((Math.random() - 0.5) * 2)));
    }
    const mL = m.g - mW;
    remainingWins -= mW;
    remainingLosses -= mL;

    const mRsg = Math.max(1.0, (R.rsg + (Math.random() - 0.5) * 0.6)).toFixed(1);
    const mRag = Math.max(2.0, (R.rag + (Math.random() - 0.5) * 0.8)).toFixed(1);

    return {
      month: m.name,
      wins: mW,
      losses: mL,
      rsg: mRsg,
      rag: mRag,
      desc: m.desc
    };
  });
}

function verdictFor(w){
  if(w === 0) return "PERFECTION: 0–162. Absolute cosmological oblivion. You have built the most disastrous squad ever known to baseball.";
  if(w <= 20) return "IMMORTAL CELLAR: Worse than the 1899 Cleveland Spiders (20–134). A historic masterpiece of unadulterated futility.";
  if(w <= 40) return "HISTORIC DISASTER: Worse than the 1962 NY Mets (40–120) and 2024 White Sox (41–121). Casey Stengel is weeping tears of joy.";
  if(w <= 50) return "PROFOUND CELLAR: 110+ losses. Relegation would be too kind. The bleachers are populated solely by pigeons.";
  if(w <= 62) return "STANDARD 100-LOSS TANK: Good enough for the #1 overall pick, but lacking the historic stench of true cellar legends.";
  if(w <= 75) return "DISAPPOINTING MEDIOCRITY: You accidentally drafted some competent ballplayers. A lukewarm, forgettable tank.";
  return "TANK JOB RUINED: Over 75 wins?! You drafted accidental All-Stars. The owner has fired you for incompetence.";
}

function generateHeadlines(R){
  const wb = R.worstBatter, wp = R.worstPitcher, bb = R.bestBatter;
  const items = [
    `April 14: ${wb.name} goes 0-for-5 with 4 strikeouts and drops a routine pop-up as the Cellar falls to 0–12.`,
    `June 22: Manager accidentally leaves pitcher ${wp.name} on the mound for 144 pitches in a 19–2 drubbing.`,
    `August 3: Front office announces "Ten-Cent Beer Night" in desperate bid to draw fans; brawl clears both dugouts.`,
    `September 18: ${bb.name} hits a grand slam, but bullpen gives up 7 runs in the bottom of the 9th to secure the loss.`
  ];
  return items;
}

// ---------- Season Reveal ----------
function reveal(){
  const R = computeRecord(S.slots);
  R.team = S.team;
  R.difficulty = S.difficulty;
  R.eraLabel = S.eraLabel;
  lastCompletedRecord = R;

  show('screen-reveal');
  document.getElementById('rTeam').textContent = S.team + ' — Final 162-Game Campaign (' + S.diffConfig.name + ')';

  const wEl = document.getElementById('rW');
  const lEl = document.getElementById('rL');
  let curW = 0, curL = 0;
  const targetW = R.wins, targetL = R.losses;
  const dur = 1200;
  const t0 = performance.now();

  function tick(now){
    const p = Math.min(1, (now - t0) / dur);
    curW = Math.round(p * targetW);
    curL = Math.round(p * targetL);
    wEl.textContent = curW;
    lEl.textContent = curL;
    if(p < 1) requestAnimationFrame(tick);
    else finishReveal(R);
  }
  requestAnimationFrame(tick);
}

function statRow(label, val){
  return `<div class="statline"><span>${label}</span><b>${val}</b></div>`;
}

function finishReveal(R){
  const isHistoric = R.wins <= 20;
  const vEl = document.getElementById('rVerdict');
  vEl.textContent = verdictFor(R.wins);
  vEl.className = 'verdict ' + (isHistoric ? 'bad' : '');

  document.getElementById('rBox').textContent =
    'Runs/G: ' + R.rsg.toFixed(2) + ' · Runs Allowed/G: ' + R.rag.toFixed(2) +
    ' · Team OPS: ' + fmt3(R.avgOps) + ' · Team ERA: ' + R.teamEra.toFixed(2) +
    ' · Total Errors: ' + R.totalErrors;

  // Render Month-by-Month Collapse Timeline
  const months = generateMonthlyTimeline(R);
  const mGrid = document.getElementById('rMonthsGrid');
  mGrid.innerHTML = months.map((m, idx) => `
    <div class="month-card">
      <div>
        <div class="m-head">
          <span class="m-name">${m.month}</span>
          <span class="m-rec"><span class="w">${m.wins}</span>–<span class="l">${m.losses}</span></span>
        </div>
        <div class="m-stats">RS/G: ${m.rsg} · RA/G: ${m.rag}</div>
        <div class="m-event">${m.desc}</div>
      </div>
      <div class="m-action">
        <button class="btn sm ghost btn-month-sb" data-month-idx="${idx}" style="font-size:.68rem;padding:.25em .5em">📖 Scorebook</button>
      </div>
    </div>
  `).join('');

  // Bind Month Scorebook buttons
  mGrid.querySelectorAll('.btn-month-sb').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.monthIdx, 10);
      const m = months[idx];
      const opp = SHOWDOWN_BENCHMARKS.mets;
      const sbData = generateGameScorebook(R, opp, idx + 1, { title: m.month + ' Feature Game' });
      openScorebookModal(sbData);
    });
  });

  // Render Season Headlines
  const headlines = generateHeadlines(R);
  document.getElementById('rTickerItems').innerHTML = headlines.map(h => {
    const parts = h.split(': ');
    return `<div class="ticker-item"><span class="ticker-date">${parts[0]}:</span> ${parts[1]}</div>`;
  }).join('');

  // Scouting Summary
  const wb = R.worstBatter, wp = R.worstPitcher, bb = R.bestBatter;
  const isMendozaPassed = R.hitters.every(h => h.avg < 0.200);
  const mendozaNote = (S.diffConfig.mode === 'mendoza') 
    ? (isMendozaPassed ? '<p style="color:var(--emerald);font-weight:700">✅ MENDOZA CHALLENGE ACHIEVED: All 8 hitters batted strictly below .200!</p>'
                       : '<p style="color:var(--red);font-weight:700">❌ MENDOZA CHALLENGE FAILED: At least one hitter exceeded .200.</p>')
    : '';

  document.getElementById('rScout').innerHTML = `
    <h3>Scouting the Wreckage</h3>
    ${mendozaNote}
    <p><b>LVP Batter (The Black Hole):</b> ${wb.name} (${wb.t} ${wb.yr}) — ${fmt3(wb.avg)} AVG, ${wb.hr} HR, ${wb.rbi} RBI, ${fmt3(wb.ops)} OPS.</p>
    <p><b>LVP Pitcher (The Arsonist):</b> ${wp.name} (${wp.t} ${wp.yr}) — ${wp.w}–${wp.l}, ${wp.era.toFixed(2)} ERA, ${wp.whip.toFixed(2)} WHIP in ${wp.ip.toFixed(0)} IP.</p>
    <p><b>Accidental All-Star (Tank Ruiner):</b> ${bb.name} (${bb.t} ${bb.yr}) — ${fmt3(bb.avg)} AVG, ${bb.hr} HR, ${fmt3(bb.ops)} OPS. <i>"Why did we sign this guy?!"</i></p>
  `;

  // Render Roster Flip Cards
  const flips = document.getElementById('flips');
  flips.innerHTML = S.slots.map(s => {
    const p = s.fill;
    const isPit = s.kind==='P';
    let stamp = 'CELLAR';
    let stampClass = '';
    if(!isPit){
      if(p.ops < 0.580) { stamp = 'DISASTER'; stampClass = ''; }
      else if(p.ops > 0.800) { stamp = 'RINGER'; stampClass = 'good'; }
      else { stamp = 'MEDIOCRE'; stampClass = 'neutral'; }
    } else {
      if(p.era > 5.50) { stamp = 'ARSONIST'; stampClass = ''; }
      else if(p.era < 3.50) { stamp = 'ACE?!'; stampClass = 'good'; }
      else { stamp = 'MEH'; stampClass = 'neutral'; }
    }

    return `
      <div class="flip">
        <div class="flip-in">
          <div class="face front">
            <span class="pos">${s.label}</span>
            <div class="nm">${esc(p.name)}</div>
            <span class="pos">${p.t} ${p.yr}</span>
          </div>
          <div class="face back">
            <div class="nm">${esc(p.name)}</div>
            <div class="src">${p.t} ${p.yr} · ${s.label}</div>
            ${!isPit ? `
              ${statRow('AVG', fmt3(p.avg))}
              ${statRow('HR / RBI', p.hr + ' / ' + p.rbi)}
              ${statRow('OBP / SLG', fmt3(p.obp) + ' / ' + fmt3(p.slg))}
              ${statRow('OPS', fmt3(p.ops))}
              ${statRow('Errors', p.e || 0)}
            ` : `
              ${statRow('W–L', p.w + '–' + p.l)}
              ${statRow('ERA', p.era.toFixed(2))}
              ${statRow('IP / SO', p.ip.toFixed(0) + ' / ' + p.so)}
              ${statRow('WHIP', p.whip.toFixed(2))}
              ${statRow('SV / HR', p.sv + ' / ' + p.hr)}
            `}
            <div class="stamp ${stampClass}">${stamp}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  setTimeout(() => {
    flips.querySelectorAll('.flip').forEach((f, i) => {
      setTimeout(() => f.classList.add('done'), i * 65);
    });
  }, 350);

  evaluateTrophies(R);
  updateLocalBest(R.wins);
}

// ---------- 7-Game Showdown Simulator ----------
function run7GameShowdown() {
  if (!lastCompletedRecord) return;
  const oppKey = document.getElementById('showdownOpponent').value;
  const opp = SHOWDOWN_BENCHMARKS[oppKey] || SHOWDOWN_BENCHMARKS.spiders;
  
  const R = lastCompletedRecord;
  const myRsg = R.rsg;
  const myRag = R.rag;

  let myWins = 0;
  let oppWins = 0;
  const gameResults = [];
  const scorebooks = [];

  for (let g = 1; g <= 7; g++) {
    if (myWins === 4 || oppWins === 4) break;

    const sbData = generateGameScorebook(R, opp, g, {
      title: 'Game ' + g + ' — ' + (R.team || 'Your Team') + ' vs ' + opp.name
    });
    scorebooks.push(sbData);

    const myScore = sbData.teamARuns;
    const oppScore = sbData.teamBRuns;
    const won = myScore > oppScore;

    if (won) myWins++;
    else oppWins++;

    let extraNote = '';
    if (sbData.inningsCount > 9) extraNote = ` (${sbData.inningsCount} Innings)`;

    gameResults.push({
      game: g,
      myScore,
      oppScore,
      won,
      note: extraNote,
      sbIndex: g - 1
    });
  }

  lastSimulatedShowdown = {
    opp,
    myWins,
    oppWins,
    gameResults,
    scorebooks
  };

  const sBoard = document.getElementById('seriesBoard');
  sBoard.style.display = 'block';

  const myTeamName = R.team || 'Your Team';
  let seriesOutcome = '';
  if (myWins > oppWins) {
    seriesOutcome = '🏆 ' + myTeamName + ' WINS SERIES ' + myWins + '–' + oppWins + '!';
  } else {
    seriesOutcome = '💀 ' + opp.name + ' WINS SERIES ' + oppWins + '–' + myWins + '!';
  }

  document.getElementById('seriesTitle').textContent = seriesOutcome;
  document.getElementById('seriesScore').textContent = myTeamName + ' (' + myWins + ') vs ' + opp.name + ' (' + oppWins + ')';

  const gLogs = document.getElementById('gameLogs');
  gLogs.innerHTML = gameResults.map(g => `
    <div class="game-log-item" style="border-left: 3px solid ${g.won ? 'var(--emerald)' : 'var(--red)'}">
      <div>
        <div class="g-title">Game ${g.game}${g.note}</div>
        <div style="font-size:.82rem;font-weight:700;margin:2px 0">
          ${myTeamName} <span style="color:${g.won?'var(--emerald)':'var(--red)'}">${g.myScore}</span> — 
          ${opp.name} <span style="color:${!g.won?'var(--emerald)':'var(--red)'}">${g.oppScore}</span>
        </div>
      </div>
      <div class="g-actions">
        <button class="btn sm ghost btn-showdown-sb" data-sb-idx="${g.sbIndex}" style="font-size:.65rem;padding:.2em .5em">📖 Scorebook</button>
      </div>
    </div>
  `).join('');

  // Bind scorebook click listeners
  gLogs.querySelectorAll('.btn-showdown-sb').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.sbIdx, 10);
      const sbData = lastSimulatedShowdown.scorebooks[idx];
      if (sbData) openScorebookModal(sbData);
    });
  });

  showToast('Simulated 7-Game Showdown series!');
}

// ================= AUTHENTIC BASEBALL SCOREBOOK ENGINE =================
function generateGameScorebook(teamA, teamB, gameNum, options) {
  options = options || {};
  const teamAName = teamA.team || 'Your Franchise';
  const teamBName = teamB.name || 'Opponent';

  const lineupA = teamA.hitters || [
    { name:'Catcher', pos:'C', avg:0.210, ops:0.580, hr:2 },
    { name:'First Base', pos:'1B', avg:0.220, ops:0.610, hr:5 },
    { name:'Second Base', pos:'2B', avg:0.230, ops:0.620, hr:3 },
    { name:'Third Base', pos:'3B', avg:0.200, ops:0.550, hr:4 },
    { name:'Shortstop', pos:'SS', avg:0.190, ops:0.510, hr:1 },
    { name:'Left Field', pos:'LF', avg:0.240, ops:0.650, hr:7 },
    { name:'Center Field', pos:'CF', avg:0.225, ops:0.600, hr:4 },
    { name:'Right Field', pos:'RF', avg:0.215, ops:0.590, hr:3 }
  ];

  const lineupB = teamB.lineup || [
    { name:'Opponent C', pos:'C', stat:'.230 AVG' },
    { name:'Opponent 1B', pos:'1B', stat:'.240 AVG' },
    { name:'Opponent 2B', pos:'2B', stat:'.250 AVG' },
    { name:'Opponent 3B', pos:'3B', stat:'.220 AVG' },
    { name:'Opponent SS', pos:'SS', stat:'.210 AVG' },
    { name:'Opponent LF', pos:'LF', stat:'.260 AVG' },
    { name:'Opponent CF', pos:'CF', stat:'.270 AVG' },
    { name:'Opponent RF', pos:'RF', stat:'.230 AVG' }
  ];

  let numInnings = 9;
  if (Math.random() < 0.15) numInnings = 10;

  // Outcome generator per at-bat
  function generateAtBat(batter, isTeamA) {
    const avg = batter.avg || (isTeamA ? 0.220 : 0.250);
    const rnd = Math.random();

    if (rnd < 0.28) {
      const isLooking = Math.random() < 0.35;
      return { type:'K', text: isLooking ? 'ꓘ' : 'K', category:'strikeout', bases:0, isOut:true, outNotation:'SO' };
    } else if (rnd < 0.38) {
      const walkType = Math.random() < 0.15 ? 'HBP' : 'BB';
      return { type:'BB', text: walkType, category:'walk', bases:1, isOut:false };
    } else if (rnd < 0.38 + avg) {
      const hitRnd = Math.random();
      if (hitRnd < 0.65) {
        const field = ['7','8','9','4','6','5'][Math.floor(Math.random()*6)];
        return { type:'1B', text:'1B ' + field, category:'hit', bases:1, isOut:false, spray:field };
      } else if (hitRnd < 0.88) {
        const field = ['7','8','9'][Math.floor(Math.random()*3)];
        return { type:'2B', text:'2B ' + field, category:'hit', bases:2, isOut:false, spray:field };
      } else if (hitRnd < 0.94) {
        return { type:'3B', text:'3B (GAP)', category:'hit', bases:3, isOut:false, spray:'8' };
      } else {
        return { type:'HR', text:'HR 💥', category:'hit', bases:4, isOut:false, spray:'8' };
      }
    } else if (rnd < 0.44 + avg) {
      const errPos = ['E-6', 'E-4', 'E-5', 'E-1', 'E-3', 'E-2'][Math.floor(Math.random()*6)];
      return { type:'E', text: errPos, category:'error', bases:1, isOut:false };
    } else {
      const outOptions = [
        { text:'6-3', spray:'6' }, { text:'4-3', spray:'4' }, { text:'5-3', spray:'5' },
        { text:'F-8', spray:'8' }, { text:'F-7', spray:'7' }, { text:'F-9', spray:'9' },
        { text:'L-6', spray:'6' }, { text:'L-4', spray:'4' }, { text:'P-2', spray:'2' },
        { text:'6-4-3 DP', spray:'6', isDP:true }
      ];
      const chosen = outOptions[Math.floor(Math.random()*outOptions.length)];
      return { type:'OUT', text: chosen.text, category:'out', bases:0, isOut:true, isDP: chosen.isDP, spray: chosen.spray };
    }
  }

  // Simulate complete scorebook sheet for a team
  function simulateTeamSheet(lineup, isTeamA) {
    const sheet = [];
    lineup.forEach(p => {
      sheet.push({
        player: p,
        innings: Array.from({length: numInnings}, () => []),
        ab: 0, r: 0, h: 0, rbi: 0
      });
    });

    const inningSummaries = [];
    let currentBatterIdx = 0;

    for (let inn = 0; inn < numInnings; inn++) {
      let outs = 0;
      let runs = 0;
      let hits = 0;
      let errors = 0;
      let bases = [null, null, null];

      let plateAppearancesInInning = 0;

      while (outs < 3 && plateAppearancesInInning < 12) {
        plateAppearancesInInning++;
        const batterRow = sheet[currentBatterIdx];
        const ab = generateAtBat(batterRow.player, isTeamA);

        let outNum = 0;
        let scored = false;

        if (ab.isOut) {
          outs++;
          outNum = outs;
          if (ab.isDP && outs < 3) {
            outs++;
          }
          if (ab.type !== 'BB') batterRow.ab++;
        } else {
          if (ab.type !== 'BB') {
            batterRow.ab++;
            if (ab.category === 'hit') {
              hits++;
              batterRow.h++;
            }
          }
          if (ab.category === 'error') errors++;

          // Simplified run advance logic
          if (ab.bases === 4) {
            runs++;
            batterRow.r++;
            batterRow.rbi++;
            scored = true;
            // Clear other bases
            bases.forEach(b => { if(b) { runs++; batterRow.rbi++; } });
            bases = [null, null, null];
          } else if (ab.bases >= 1) {
            if (bases[2]) { runs++; batterRow.rbi++; }
            bases[2] = bases[1];
            bases[1] = bases[0];
            bases[0] = true;
            if (Math.random() < 0.3) {
              scored = true;
              batterRow.r++;
              runs++;
            }
          }
        }

        batterRow.innings[inn].push({
          ...ab,
          outNumber: outNum,
          scored: scored
        });

        currentBatterIdx = (currentBatterIdx + 1) % lineup.length;
      }

      inningSummaries.push({
        runs, hits, errors, lob: Math.max(0, hits - runs)
      });
    }

    return { sheet, inningSummaries };
  }

  const teamASheet = simulateTeamSheet(lineupA, true);
  const teamBSheet = simulateTeamSheet(lineupB, false);

  const teamARuns = teamASheet.inningSummaries.reduce((a,c)=>a+c.runs, 0);
  const teamBRuns = teamBSheet.inningSummaries.reduce((a,c)=>a+c.runs, 0);
  const teamAHits = teamASheet.inningSummaries.reduce((a,c)=>a+c.hits, 0);
  const teamBHits = teamBSheet.inningSummaries.reduce((a,c)=>a+c.hits, 0);
  const teamAErrors = teamASheet.inningSummaries.reduce((a,c)=>a+c.errors, 0);
  const teamBErrors = teamBSheet.inningSummaries.reduce((a,c)=>a+c.errors, 0);

  // Pitchers
  const pitcherA = (teamA.pitchers && teamA.pitchers[0]) || { name:'Starting Pitcher', ip:6, h:teamBHits, er:teamBRuns, bb:3, so:4, hr:1 };
  const pitcherB = teamB.pitcher || { name:'Opponent Ace', ip:7, h:teamAHits, er:teamARuns, bb:2, so:7, hr:0 };

  return {
    title: options.title || ('Scorebook — Game ' + gameNum),
    gameNum,
    inningsCount: numInnings,
    teamAName,
    teamBName,
    teamASheet,
    teamBSheet,
    teamARuns, teamBRuns,
    teamAHits, teamBHits,
    teamAErrors, teamBErrors,
    pitcherA, pitcherB
  };
}

function openScorebookModal(sbData) {
  currentScorebookData = sbData;
  document.getElementById('sbGameTitle').textContent = sbData.title;
  document.getElementById('sbGameMeta').textContent = `${sbData.teamAName} vs ${sbData.teamBName} · ${sbData.inningsCount} Innings`;

  document.getElementById('tabSbTeamA').textContent = sbData.teamAName + ' (Batting)';
  document.getElementById('tabSbTeamB').textContent = sbData.teamBName + ' (Batting)';

  renderScorebookLineScore(sbData);
  switchScorebookTab('A');

  document.getElementById('scorebookModal').classList.remove('hidden');
}

function renderScorebookLineScore(sbData) {
  const headRow = document.getElementById('sbLineScoreHead');
  let headHtml = '<th style="text-align:left;padding-left:10px">Team</th>';
  for (let i = 1; i <= sbData.inningsCount; i++) {
    headHtml += `<th>${i}</th>`;
  }
  headHtml += '<th class="tot">R</th><th class="tot">H</th><th class="tot">E</th>';
  headRow.innerHTML = headHtml;

  const body = document.getElementById('sbLineScoreBody');
  const aInns = sbData.teamASheet.inningSummaries;
  const bInns = sbData.teamBSheet.inningSummaries;

  let rowA = `<tr><td class="t-name">${esc(sbData.teamAName)}</td>`;
  aInns.forEach(inn => { rowA += `<td>${inn.runs}</td>`; });
  rowA += `<td class="tot"><b>${sbData.teamARuns}</b></td><td class="tot">${sbData.teamAHits}</td><td class="tot">${sbData.teamAErrors}</td></tr>`;

  let rowB = `<tr><td class="t-name">${esc(sbData.teamBName)}</td>`;
  bInns.forEach(inn => { rowB += `<td>${inn.runs}</td>`; });
  rowB += `<td class="tot"><b>${sbData.teamBRuns}</b></td><td class="tot">${sbData.teamBHits}</td><td class="tot">${sbData.teamBErrors}</td></tr>`;

  body.innerHTML = rowA + rowB;
}

function switchScorebookTab(team) {
  activeSbTeam = team;
  document.getElementById('tabSbTeamA').classList.toggle('active', team === 'A');
  document.getElementById('tabSbTeamB').classList.toggle('active', team === 'B');

  if (!currentScorebookData) return;
  const sbData = currentScorebookData;
  const sheetObj = (team === 'A') ? sbData.teamASheet : sbData.teamBSheet;

  // Render Grid Header
  const gHead = document.getElementById('sbGridHead');
  let gHeadHtml = '<th style="width:160px;text-align:left;padding-left:8px">Batting Order</th>';
  for (let i = 1; i <= sbData.inningsCount; i++) {
    gHeadHtml += `<th style="width:58px">${i}</th>`;
  }
  gHeadHtml += '<th style="width:36px">AB</th><th style="width:36px">R</th><th style="width:36px">H</th><th style="width:36px">RBI</th>';
  gHead.innerHTML = gHeadHtml;

  // Render Rows
  const gBody = document.getElementById('sbGridBody');
  gBody.innerHTML = sheetObj.sheet.map((row, pIdx) => {
    const p = row.player;
    const pPos = p.pos || (p.stat ? p.stat.split(' ')[0] : 'OF');
    const pStat = p.avg ? (fmt3(p.avg) + ' AVG · ' + (p.hr||0) + ' HR') : (p.stat || '');

    let cells = `
      <td class="sb-player-col">
        <div class="sb-p-name">${pIdx + 1}. ${esc(p.name)}</div>
        <div class="sb-p-pos">${pPos}</div>
        <div class="sb-p-stat">${pStat}</div>
      </td>
    `;

    for (let inn = 0; inn < sbData.inningsCount; inn++) {
      const atBats = row.innings[inn];
      if (!atBats || atBats.length === 0) {
        cells += `<td><div class="sb-atbat"></div></td>`;
      } else {
        cells += `<td>`;
        atBats.forEach(ab => {
          cells += renderAtBatCell(ab);
        });
        cells += `</td>`;
      }
    }

    cells += `
      <td style="text-align:center;font-weight:700">${row.ab}</td>
      <td style="text-align:center;font-weight:700">${row.r}</td>
      <td style="text-align:center;font-weight:700">${row.h}</td>
      <td style="text-align:center;font-weight:700">${row.rbi}</td>
    `;

    return `<tr>${cells}</tr>`;
  }).join('');

  // Render Footer Inning Summaries
  const gFoot = document.getElementById('sbGridFoot');
  let fRuns = `<tr class="sb-summary-row"><td class="label">RUNS:</td>`;
  let fHits = `<tr class="sb-summary-row"><td class="label">HITS:</td>`;
  let fErrors = `<tr class="sb-summary-row"><td class="label">ERRORS:</td>`;
  let fLob = `<tr class="sb-summary-row"><td class="label">L.O.B.:</td>`;

  sheetObj.inningSummaries.forEach(inn => {
    fRuns += `<td>${inn.runs}</td>`;
    fHits += `<td>${inn.hits}</td>`;
    fErrors += `<td>${inn.errors}</td>`;
    fLob += `<td>${inn.lob}</td>`;
  });

  fRuns += `<td colspan="4"></td></tr>`;
  fHits += `<td colspan="4"></td></tr>`;
  fErrors += `<td colspan="4"></td></tr>`;
  fLob += `<td colspan="4"></td></tr>`;

  gFoot.innerHTML = fRuns + fHits + fErrors + fLob;

  // Render Pitching Box Score
  const pBody = document.getElementById('sbPitchBody');
  const pitcher = (team === 'A') ? sbData.pitcherB : sbData.pitcherA;
  const oppPitcher = (team === 'A') ? sbData.pitcherA : sbData.pitcherB;

  pBody.innerHTML = `
    <tr>
      <td class="p-nm">${esc(pitcher.name)}</td>
      <td>${pitcher.ip || 6.0}</td>
      <td>${pitcher.h || (team==='A'?sbData.teamAHits:sbData.teamBHits)}</td>
      <td>${pitcher.er || (team==='A'?sbData.teamARuns:sbData.teamBRuns)}</td>
      <td>${pitcher.er || (team==='A'?sbData.teamARuns:sbData.teamBRuns)}</td>
      <td>${pitcher.bb || 3}</td>
      <td>${pitcher.so || 5}</td>
      <td>${pitcher.hr || 1}</td>
      <td style="color:#666">Starting Pitcher</td>
    </tr>
  `;
}

function renderAtBatCell(ab) {
  const scored = ab.scored || (ab.type === 'HR');
  const pathColor = scored ? '#1e6b3a' : (ab.bases > 0 ? '#1e3d59' : '#c5bca8');
  const fillColor = scored ? 'rgba(30,107,58,0.25)' : 'none';

  // SVG Diamond
  const diamondSvg = `
    <svg class="sb-diamond-svg" viewBox="0 0 40 40">
      <polygon points="20,4 36,20 20,36 4,20" fill="${fillColor}" stroke="${pathColor}" stroke-width="${ab.bases > 0 ? '1.8' : '1'}" />
      ${ab.bases >= 1 ? `<line x1="20" y1="36" x2="36" y2="20" stroke="#1e3d59" stroke-width="2.2" />` : ''}
      ${ab.bases >= 2 ? `<line x1="36" y1="20" x2="20" y2="4" stroke="#1e3d59" stroke-width="2.2" />` : ''}
      ${ab.bases >= 3 ? `<line x1="20" y1="4" x2="4" y2="20" stroke="#1e3d59" stroke-width="2.2" />` : ''}
      ${ab.bases >= 4 ? `<line x1="4" y1="20" x2="20" y2="36" stroke="#1e3d59" stroke-width="2.2" />` : ''}
      ${ab.spray ? getSprayDotSvg(ab.spray) : ''}
    </svg>
  `;

  let outBadge = '';
  if (ab.outNumber) {
    const circles = { 1:'①', 2:'②', 3:'③' };
    outBadge = `<span class="sb-out-badge">${circles[ab.outNumber] || ab.outNumber}</span>`;
  }

  return `
    <div class="sb-atbat">
      ${diamondSvg}
      <div class="sb-notation ${ab.category}">${ab.text}</div>
      ${outBadge}
    </div>
  `;
}

function getSprayDotSvg(spray) {
  // Position spray dot on SVG
  const coords = {
    '7': { cx:10, cy:12 }, // Left Field
    '8': { cx:20, cy:8 },  // Center Field
    '9': { cx:30, cy:12 }, // Right Field
    '6': { cx:14, cy:22 }, // Shortstop
    '4': { cx:26, cy:22 }, // Second Base
    '5': { cx:10, cy:26 }, // Third Base
    '3': { cx:30, cy:26 }, // First Base
    '2': { cx:20, cy:34 }, // Catcher
    '1': { cx:20, cy:24 }, // Pitcher
  };
  const c = coords[spray] || { cx:20, cy:20 };
  return `<circle cx="${c.cx}" cy="${c.cy}" r="2" fill="#b83b3b" />`;
}

// ---------- Vintage 1980s Retro Baseball Card Generator ----------
function generateRetroBaseballCard(R) {
  const canvas = document.getElementById('cardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const w = canvas.width;
  const h = canvas.height;

  // 1. Vintage Card Base & Border
  ctx.fillStyle = '#f6f0db';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#dcb45a';
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  ctx.strokeStyle = '#22332b';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // 2. Card Header Banner
  ctx.fillStyle = '#22332b';
  ctx.fillRect(24, 24, w - 48, 88);

  ctx.fillStyle = '#dcb45a';
  ctx.font = 'bold 38px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText((R.team || 'THE CELLAR DWELLERS').toUpperCase(), w / 2, 70);

  ctx.fillStyle = '#efe9d6';
  ctx.font = '16px "Courier Prime", monospace';
  ctx.fillText('OFFICIAL COMMEMORATIVE CELLAR CARD · ' + (R.difficulty || 'ROOKIE').toUpperCase(), w / 2, 96);

  // 3. Middle Photo Box (Vintage Green Diamond)
  ctx.fillStyle = '#1a271f';
  ctx.fillRect(36, 126, w - 72, 330);
  ctx.strokeStyle = '#e26a55';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 126, w - 72, 330);

  // Big 0-162 record in photo box
  ctx.fillStyle = '#efe9d6';
  ctx.font = 'bold 74px Impact, sans-serif';
  ctx.fillText(R.wins + ' – ' + R.losses, w / 2, 240);

  ctx.fillStyle = '#e26a55';
  ctx.font = 'bold 24px "Oswald", sans-serif';
  ctx.fillText('162-GAME FUTILITY BENCHMARK', w / 2, 285);

  ctx.fillStyle = '#9fb09f';
  ctx.font = '16px "Courier Prime", monospace';
  ctx.fillText('RUNS: ' + R.rsg.toFixed(1) + ' / G  ·  RUNS ALLOWED: ' + R.rag.toFixed(1) + ' / G', w / 2, 330);
  ctx.fillText('TEAM OPS: ' + fmt3(R.avgOps) + '  ·  TEAM ERA: ' + R.teamEra.toFixed(2), w / 2, 360);

  // Red Cellar Stamp
  ctx.save();
  ctx.translate(w / 2 + 130, 200);
  ctx.rotate(-0.18);
  ctx.strokeStyle = '#e26a55';
  ctx.lineWidth = 4;
  ctx.strokeRect(-65, -24, 130, 48);
  ctx.fillStyle = '#e26a55';
  ctx.font = 'bold 20px Impact, sans-serif';
  ctx.fillText('CERTIFIED', 0, -2);
  ctx.fillText('TANK JOB', 0, 16);
  ctx.restore();

  // 4. Lower Statistics & Disasters Grid
  const wb = R.worstBatter, wp = R.worstPitcher;

  ctx.fillStyle = '#22332b';
  ctx.fillRect(36, 474, w - 72, 310);
  ctx.strokeStyle = '#dcb45a';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 474, w - 72, 310);

  ctx.fillStyle = '#dcb45a';
  ctx.font = 'bold 20px "Oswald", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('★ SQUAD DISASTER REPORT ★', 54, 508);

  ctx.fillStyle = '#efe9d6';
  ctx.font = '15px "Courier Prime", monospace';
  ctx.fillText('LVP BATTER: ' + wb.name + ' (' + wb.t + ' ' + wb.yr + ')', 54, 545);
  ctx.fillText('  STATS: ' + fmt3(wb.avg) + ' AVG  ·  ' + wb.hr + ' HR  ·  ' + fmt3(wb.ops) + ' OPS', 54, 570);

  ctx.fillText('LVP PITCHER: ' + wp.name + ' (' + wp.t + ' ' + wp.yr + ')', 54, 615);
  ctx.fillText('  STATS: ' + wp.w + '–' + wp.l + '  ·  ' + wp.era.toFixed(2) + ' ERA  ·  ' + wp.ip.toFixed(0) + ' IP', 54, 640);

  ctx.fillText('DEFENSE: ' + R.totalErrors + ' Team Errors  ·  ' + (R.totalErrors > 130 ? 'Total sieve' : 'Leaky leather'), 54, 685);

  // Footer copyright
  ctx.fillStyle = '#6b6450';
  ctx.font = '12px "Courier Prime", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('THE CELLAR BASEBALL CARD © ' + new Date().getFullYear() + ' · LAHMAN DATABASE 1877–2025', w / 2, 815);
}

function downloadBaseballCardPNG() {
  const canvas = document.getElementById('cardCanvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = (lastCompletedRecord ? (lastCompletedRecord.team.replace(/\\s+/g, '_') + '_Card.png') : 'Cellar_Card.png');
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('Downloaded vintage baseball card!');
}

async function copyBaseballCardImage() {
  const canvas = document.getElementById('cardCanvas');
  if (!canvas) return;
  try {
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      showToast('Copied baseball card image to clipboard!');
    });
  } catch (err) {
    showToast('Download PNG instead (clipboard image not supported in this browser)');
  }
}

// ---------- Trophies & Achievements Engine ----------
const TROPHIES = [
  { id:'first_tank', icon:'🥉', title:'First Plunge', desc:'Complete your first full 162-game draft campaign.' },
  { id:'beat_spiders', icon:'🕷️', title:'Worse Than the Spiders', desc:'Finish with 20 wins or fewer (eclipsing the 1899 Cleveland Spiders).' },
  { id:'perfection_zero', icon:'💀', title:'Absolute Zero (0–162)', desc:'Achieve the holy grail: a flawless 0–162 winless season.' },
  { id:'mendoza_master', icon:'🪵', title:'Mendoza Disciple', desc:'Complete the Mendoza Challenge with all position players batting strictly under .200.' },
  { id:'daily_grind', icon:'📅', title:'Daily Dwellers', desc:'Complete a Daily Cellar run using the global seeded franchise pool.' },
  { id:'iron_will', icon:'🕶️', title:'Iron Blindfold', desc:'Complete an Iron Man run with 0 peeks, 0 rerolls, and 0 mulligans.' },
  { id:'arsonist_special', icon:'🔥', title:'The 7.00+ ERA Staff', desc:'Finish with a team pitching ERA over 7.00.' },
  { id:'sieve_defense', icon:'🧤', title:'Butterfingers Union', desc:'Roster commits over 140 errors during the 162-game campaign.' }
];

function getUnlockedTrophies() {
  try {
    return JSON.parse(localStorage.getItem('cellar_trophies') || '[]');
  } catch(e) {
    return [];
  }
}

function saveUnlockedTrophy(id) {
  const list = getUnlockedTrophies();
  if (!list.includes(id)) {
    list.push(id);
    localStorage.setItem('cellar_trophies', JSON.stringify(list));
    const t = TROPHIES.find(x => x.id === id);
    if (t) showToast('🏆 Trophy Unlocked: ' + t.title + '!');
  }
}

function evaluateTrophies(R) {
  saveUnlockedTrophy('first_tank');
  if (R.wins <= 20) saveUnlockedTrophy('beat_spiders');
  if (R.wins === 0) saveUnlockedTrophy('perfection_zero');
  if (S.diffConfig.mode === 'mendoza' && R.hitters.every(h => h.avg < 0.200)) saveUnlockedTrophy('mendoza_master');
  if (S.diffConfig.mode === 'daily') saveUnlockedTrophy('daily_grind');
  if (S.diffConfig.mode === 'ironman') saveUnlockedTrophy('iron_will');
  if (R.teamEra >= 7.00) saveUnlockedTrophy('arsonist_special');
  if (R.totalErrors >= 140) saveUnlockedTrophy('sieve_defense');
}

// ---------- Worst Possible Team Simulator & Analyzer ----------
function computeWorstPossibleTeam() {
  if (!S || !S.slots) return null;

  // Gather unique teams drafted from by player roster
  const draftedTeams = [];
  const seenTeams = new Set();

  S.slots.forEach(slot => {
    if (slot.fill && slot.fill._sourceTeam) {
      const tKey = slot.fill._sourceTeam.t + '_' + slot.fill._sourceTeam.y;
      if (!seenTeams.has(tKey)) {
        seenTeams.add(tKey);
        draftedTeams.push(slot.fill._sourceTeam);
      }
    }
  });

  // If no source team recorded (e.g. edge case), fallback to cur or available pool
  if (draftedTeams.length === 0) {
    if (S.cur) draftedTeams.push(S.cur);
    else if (S.availableTeams && S.availableTeams.length > 0) draftedTeams.push(S.availableTeams[0]);
  }

  // Build candidate pools for each position and pitching role across the teams chosen
  const candidateHittersByPos = { 0:[], 1:[], 2:[], 3:[], 4:[], 5:[] };
  const candidatePitchersByRole = { 'SP':[], 'RP':[], 'CL':[] };

  draftedTeams.forEach(ty => {
    // Process Hitters
    ty.H.forEach(h => {
      const p = parseHitter(h, ty);
      if (candidateHittersByPos[p.posCode]) {
        candidateHittersByPos[p.posCode].push(p);
      }
    });

    // Process Pitchers
    ty.P.forEach(pt => {
      const p = parsePitcher(pt, ty);
      if (candidatePitchersByRole[p.role]) {
        candidatePitchersByRole[p.role].push(p);
      } else {
        candidatePitchersByRole['RP'].push(p);
      }
    });
  });

  // Sort candidate hitters by lowest OPS, then lowest AVG
  Object.keys(candidateHittersByPos).forEach(code => {
    candidateHittersByPos[code].sort((a, b) => (a.ops - b.ops) || (a.avg - b.avg));
  });

  // Sort candidate pitchers by highest ERA, then highest WHIP
  Object.keys(candidatePitchersByRole).forEach(role => {
    candidatePitchersByRole[role].sort((a, b) => (b.era - a.era) || (b.whip - a.whip));
  });

  // Assemble the 16 slots with strictly worst unique players
  const worstSlots = [...HIT_SLOTS, ...PIT_SLOTS].map((s, i) => ({ ...s, id: i, fill: null }));
  const chosenNames = new Set();

  // 1. Fill 8 Hitters (C, 1B, 2B, 3B, SS, LF, CF, RF)
  worstSlots.filter(s => s.kind === 'H').forEach(s => {
    const pool = candidateHittersByPos[s.code] || [];
    const bestDisaster = pool.find(p => !chosenNames.has(p.name));
    if (bestDisaster) {
      chosenNames.add(bestDisaster.name);
      s.fill = bestDisaster;
    } else {
      // Fallback to any hitter from the drafted teams if specific position exhausted
      for (let c = 0; c <= 5; c++) {
        const alt = (candidateHittersByPos[c] || []).find(p => !chosenNames.has(p.name));
        if (alt) {
          chosenNames.add(alt.name);
          s.fill = { ...alt, pos: s.label, posCode: s.code };
          break;
        }
      }
    }
  });

  // 2. Fill 5 Starting Pitchers (SP)
  worstSlots.filter(s => s.kind === 'P' && s.code === 'SP').forEach(s => {
    const pool = candidatePitchersByRole['SP'] || [];
    const worstSp = pool.find(p => !chosenNames.has(p.name));
    if (worstSp) {
      chosenNames.add(worstSp.name);
      s.fill = worstSp;
    } else {
      // Fallback to RP/CL with highest ERA
      const alt = [...(candidatePitchersByRole['RP'] || []), ...(candidatePitchersByRole['CL'] || [])]
        .filter(p => !chosenNames.has(p.name))
        .sort((a, b) => b.era - a.era)[0];
      if (alt) {
        chosenNames.add(alt.name);
        s.fill = { ...alt, role: 'SP' };
      }
    }
  });

  // 3. Fill 2 Relievers (RP) and 1 Closer (CL)
  worstSlots.filter(s => s.kind === 'P' && s.code !== 'SP').forEach(s => {
    const rolePool = candidatePitchersByRole[s.code] || [];
    let worstRp = rolePool.find(p => !chosenNames.has(p.name));
    if (!worstRp) {
      // Fallback across all pitchers
      worstRp = [...(candidatePitchersByRole['RP'] || []), ...(candidatePitchersByRole['CL'] || []), ...(candidatePitchersByRole['SP'] || [])]
        .filter(p => !chosenNames.has(p.name))
        .sort((a, b) => b.era - a.era)[0];
    }
    if (worstRp) {
      chosenNames.add(worstRp.name);
      s.fill = { ...worstRp, role: s.code };
    }
  });

  // Calculate simulation record for this worst possible team
  const simRecord = computeRecord(worstSlots);
  simRecord.slots = worstSlots;
  simRecord.teamCount = draftedTeams.length;

  return {
    worstSlots,
    simRecord,
    draftedTeams
  };
}

function openWorstTeamModal() {
  if (!lastCompletedRecord) {
    showToast('Complete a draft first!');
    return;
  }

  const analysis = computeWorstPossibleTeam();
  if (!analysis) {
    showToast('Could not calculate worst team.');
    return;
  }

  const R = lastCompletedRecord;
  const opt = analysis.simRecord;

  // Update comparison banner
  document.getElementById('wcActualRec').textContent = R.wins + '–' + R.losses;
  document.getElementById('wcActualStats').textContent = 'RS/G: ' + R.rsg.toFixed(2) + ' · RA/G: ' + R.rag.toFixed(2) + ' · OPS: ' + fmt3(R.avgOps) + ' · ERA: ' + R.teamEra.toFixed(2);

  document.getElementById('wcOptimalRec').textContent = opt.wins + '–' + opt.losses;
  document.getElementById('wcOptimalStats').textContent = 'RS/G: ' + opt.rsg.toFixed(2) + ' · RA/G: ' + opt.rag.toFixed(2) + ' · OPS: ' + fmt3(opt.avgOps) + ' · ERA: ' + opt.teamEra.toFixed(2);

  const teamCount = analysis.draftedTeams.length;
  document.getElementById('worstTeamExplanation').innerHTML = `
    By analyzing the <b>${teamCount} historical franchises</b> you selected during your draft, here is the absolute worst roster you could have assembled by cherry-picking each team's lowest OPS hitters and highest ERA pitchers:
  `;

  // Render cards
  const grid = document.getElementById('worstTeamGrid');
  grid.innerHTML = analysis.worstSlots.map(s => {
    const p = s.fill;
    if (!p) return '';
    const isPit = s.kind === 'P';

    return `
      <div class="worst-player-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="w-pos">${s.label}</span>
          <span style="font-size:.65rem;color:var(--chalk-dim);font-family:'Courier Prime'">${p.t} ${p.yr}</span>
        </div>
        <div class="w-name">${esc(p.name)}</div>
        <div class="w-team">${p.t} (${p.yr})</div>
        <div class="w-stat">
          ${!isPit ? `
            AVG: <b>${fmt3(p.avg)}</b> · OPS: <b>${fmt3(p.ops)}</b> · HR: ${p.hr} · ${p.ab} AB
          ` : `
            ERA: <b>${p.era.toFixed(2)}</b> · WHIP: <b>${p.whip.toFixed(2)}</b> · ${p.w}–${p.l} (${p.ip} IP)
          `}
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('worstTeamModal').classList.remove('hidden');
}

function renderTrophiesModal() {
  const unlocked = new Set(getUnlockedTrophies());
  const grid = document.getElementById('trophyGrid');
  grid.innerHTML = TROPHIES.map(t => {
    const isU = unlocked.has(t.id);
    return `
      <div class="trophy-card ${isU?'unlocked':''}">
        <div class="t-icon">${t.icon}</div>
        <div class="t-title">${t.title}</div>
        <div class="t-desc">${t.desc}</div>
        <div class="t-status">${isU ? '★ UNLOCKED' : '🔒 LOCKED'}</div>
      </div>
    `;
  }).join('');
}

// ---------- Leaderboard & Local Best ----------
function updateLocalBest(w){
  try{
    const k = 'cellar_best_record';
    const cur = localStorage.getItem(k);
    const n = cur===null ? 999 : parseInt(cur,10);
    if(w < n) localStorage.setItem(k, w);
  }catch(e){}
}

function showStartBest(){
  try{
    const cur = localStorage.getItem('cellar_best_record');
    const el = document.getElementById('pbStart');
    if(cur !== null){
      el.textContent = 'Your Personal Worst Record: ' + cur + '–' + (162 - parseInt(cur,10));
    }
  }catch(e){}
}

async function loadLeaderboard() {
  const tbody = document.getElementById('lbTableBody');
  tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--chalk-dim)">Loading records...</td></tr>';

  try {
    const res = await fetch('/api/leaderboard');
    if (!res.ok) throw new Error('Network response was not ok');
    const records = await res.json();

    if (!records.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--chalk-dim)">No entries in Hall of Shame yet. Submit yours!</td></tr>';
      return;
    }

    records.sort((a,b) => a.wins - b.wins);

    tbody.innerHTML = records.map((r, i) => `
      <tr>
        <td class="lb-rank">#${i + 1}</td>
        <td class="lb-record"><span class="w">${r.wins}</span>–<span class="l">${r.losses}</span></td>
        <td><b>${esc(r.teamName || 'The Cellar Dwellers')}</b></td>
        <td><span class="lb-badge ${r.difficulty==='rookie'?'easy':'hard'}">${r.difficulty || 'standard'}</span></td>
        <td style="font-size:.76rem;color:var(--chalk-dim)">${esc(r.worstBatter || '—')}</td>
        <td style="font-size:.76rem;color:var(--chalk-dim)">${esc(r.worstPitcher || '—')}</td>
      </tr>
    `).join('');
  } catch (err) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--red)">Failed to load global leaderboard.</td></tr>';
  }
}

async function submitCurrentScore() {
  if (!lastCompletedRecord) return;
  const R = lastCompletedRecord;
  const submitBtn = document.getElementById('submitScoreBtn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';

  try {
    const res = await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        teamName: R.team,
        wins: R.wins,
        losses: R.losses,
        difficulty: R.difficulty,
        era: R.eraLabel,
        worstBatter: R.worstBatter.name + ' (' + fmt3(R.worstBatter.avg) + ')',
        worstPitcher: R.worstPitcher.name + ' (' + R.worstPitcher.era.toFixed(2) + ' ERA)',
        timestamp: new Date().toISOString()
      })
    });

    if (res.ok) {
      showToast('🏆 Submitted to Global Hall of Shame!');
      submitBtn.textContent = '✓ Submitted to Hall of Shame';
    } else {
      throw new Error('Server error');
    }
  } catch (err) {
    showToast('Failed to submit score to leaderboard');
    submitBtn.disabled = false;
    submitBtn.textContent = '🏆 Submit to Hall of Shame';
  }
}

function copyScorecard(){
  if(!lastCompletedRecord) return;
  const R = lastCompletedRecord;
  const wb = R.worstBatter, wp = R.worstPitcher;
  const txt =
    "⚾ THE CELLAR — BLIND DRAFT ⚾\\n" +
    R.team + " finished " + R.wins + "–" + R.losses + " (" + S.diffConfig.name + " · " + S.eraLabel + ")\\n" +
    "RS/G: " + R.rsg.toFixed(2) + " · RA/G: " + R.rag.toFixed(2) + " · OPS: " + fmt3(R.avgOps) + "\\n" +
    "LVP Batter: " + wb.name + " (" + fmt3(wb.avg) + " AVG, " + wb.hr + " HR)\\n" +
    "LVP Pitcher: " + wp.name + " (" + wp.era.toFixed(2) + " ERA in " + wp.ip.toFixed(0) + " IP)\\n" +
    "Can you draft a worse team? Play The Cellar!";

  navigator.clipboard.writeText(txt).then(()=>{
    showToast("Scorecard copied to clipboard!");
  }).catch(()=>{
    showToast("Copy failed.");
  });
}

function showToast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(()=> el.classList.add('hidden'), 2600);
}

function esc(s){
  if(s==null) return '';
  return String(s).replace(/[&<>"']/g, c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);
}

function fmt3(n){
  if(n==null || isNaN(n)) return '.000';
  const s = n.toFixed(3);
  return s.startsWith('0.') ? s.slice(1) : s;
}

const RANDOM_NAMES = [
  "The Cellar Dwellers", "The 0–162 Dreamers", "The Mendoza Line All-Stars",
  "The Toledo Mud Turkeys", "The Paper Bag Brigade", "The Three-Error Thrillers",
  "The Past-Their-Prime All-Stars", "The Wild Pitch Warriors", "The Sub-.200 Syndicate",
  "The Battered Bullpens", "The Strikeout Kings", "The Blown Lead Bandits"
];

function rollRandomName() {
  const chosen = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
  document.getElementById('teamname').value = chosen;
}

// ---------- Event Listeners Setup ----------
document.addEventListener('DOMContentLoaded', () => {
  initStartUI();

  document.getElementById('btnRandomName').addEventListener('click', rollRandomName);

  document.getElementById('startBtn').addEventListener('click', () => {
    const raw = document.getElementById('teamname').value.trim();
    newGame(raw || 'The Cellar Dwellers');
  });

  document.getElementById('rerollBtn').addEventListener('click', rerollCurrentTeam);
  document.getElementById('againBtn').addEventListener('click', () => {
    show('screen-start');
    showStartBest();
  });

  document.getElementById('copyCardBtn').addEventListener('click', copyScorecard);
  document.getElementById('submitScoreBtn').addEventListener('click', submitCurrentScore);
  document.getElementById('btnRunShowdown').addEventListener('click', run7GameShowdown);

  // Retro Card Modal
  document.getElementById('btnOpenCardModal').addEventListener('click', () => {
    if (!lastCompletedRecord) return;
    generateRetroBaseballCard(lastCompletedRecord);
    document.getElementById('cardModal').classList.remove('hidden');
  });
  document.getElementById('closeCardModal').addEventListener('click', () => {
    document.getElementById('cardModal').classList.add('hidden');
  });
  document.getElementById('btnDownloadCard').addEventListener('click', downloadBaseballCardPNG);
  document.getElementById('btnCopyCardImage').addEventListener('click', copyBaseballCardImage);

  // Leaderboard Modal
  document.getElementById('btnOpenLeaderboard').addEventListener('click', () => {
    loadLeaderboard();
    document.getElementById('leaderboardModal').classList.remove('hidden');
  });
  document.getElementById('btnRevealLeaderboard').addEventListener('click', () => {
    loadLeaderboard();
    document.getElementById('leaderboardModal').classList.remove('hidden');
  });
  document.getElementById('closeLeaderboard').addEventListener('click', () => {
    document.getElementById('leaderboardModal').classList.add('hidden');
  });

  // Trophy Room Modal
  document.getElementById('btnOpenTrophies').addEventListener('click', () => {
    renderTrophiesModal();
    document.getElementById('trophyModal').classList.remove('hidden');
  });
  document.getElementById('closeTrophies').addEventListener('click', () => {
    document.getElementById('trophyModal').classList.add('hidden');
  });

  // Worst Possible Team Modal
  document.getElementById('btnRevealWorstTeam').addEventListener('click', openWorstTeamModal);
  document.getElementById('closeWorstTeam').addEventListener('click', () => {
    document.getElementById('worstTeamModal').classList.add('hidden');
  });

  // Close modals on overlay backdrop click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });
});
