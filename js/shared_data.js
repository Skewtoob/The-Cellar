"use strict";

// Multi-Sport Platform Global State
let currentSport = 'mlb'; // 'mlb' | 'nba' | 'nfl' | 'nhl' | 'wnba'

const MLB_DATA = JSON.parse(document.getElementById('mlb_gamedata').textContent);
const NBA_DATA = JSON.parse(document.getElementById('nba_gamedata').textContent);
const NFL_DATA = JSON.parse(document.getElementById('nfl_gamedata') ? document.getElementById('nfl_gamedata').textContent : '{}');
const NHL_DATA = JSON.parse(document.getElementById('nhl_gamedata') ? document.getElementById('nhl_gamedata').textContent : '{}');
const WNBA_DATA = JSON.parse(document.getElementById('wnba_gamedata') ? document.getElementById('wnba_gamedata').textContent : '{}');
const SOCCER_DATA = JSON.parse(document.getElementById('soccer_gamedata') ? document.getElementById('soccer_gamedata').textContent : '{}');
const WSOCCER_DATA = JSON.parse(document.getElementById('wsoccer_gamedata') ? document.getElementById('wsoccer_gamedata').textContent : '{}');
const TENNIS_DATA = JSON.parse(document.getElementById('tennis_gamedata') ? document.getElementById('tennis_gamedata').textContent : '{}');
const WTENNIS_DATA = JSON.parse(document.getElementById('wtennis_gamedata') ? document.getElementById('wtennis_gamedata').textContent : '{}');
const GOLF_DATA = JSON.parse(document.getElementById('golf_gamedata') ? document.getElementById('golf_gamedata').textContent : '{}');
const WGOLF_DATA = JSON.parse(document.getElementById('wgolf_gamedata') ? document.getElementById('wgolf_gamedata').textContent : '{}');

// Difficulty configurations
const DIFFICULTY_CONFIG = {
  rookie: { name:'Rookie Tanker', peeks:20, rerolls:4, mulligans:1, showRecordClue:true, mode:'standard' },
  veteran: { name:'Veteran Tanker', peeks:12, rerolls:2, mulligans:0, showRecordClue:true, mode:'standard' },
  hardcore: { name:'Hardcore Futility', peeks:5, rerolls:0, mulligans:0, showRecordClue:false, mode:'standard' },
  daily: { name:'Daily Cellar', peeks:10, rerolls:2, mulligans:0, showRecordClue:true, mode:'daily' },
  mendoza: { name:'Mendoza / Bricklayer', peeks:15, rerolls:3, mulligans:1, showRecordClue:true, mode:'mendoza' },
  ironman: { name:'Iron Tank', peeks:0, rerolls:0, mulligans:0, showRecordClue:false, mode:'ironman' }
};

// Decades lists
const MLB_DECADES = [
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

const NBA_DECADES = [
  { label:'1950s', start:1950, end:1959 },
  { label:'1960s', start:1960, end:1969 },
  { label:'1970s', start:1970, end:1979 },
  { label:'1980s', start:1980, end:1989 },
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const NFL_DECADES = [
  { label:'1970s', start:1970, end:1979 },
  { label:'1980s', start:1980, end:1989 },
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const NHL_DECADES = [
  { label:'1970s', start:1970, end:1979 },
  { label:'1980s', start:1980, end:1989 },
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const WNBA_DECADES = [
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const SOCCER_DECADES = [
  { label:'1960s', start:1960, end:1969 },
  { label:'1970s', start:1970, end:1979 },
  { label:'1980s', start:1980, end:1989 },
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const WSOCCER_DECADES = [
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const TENNIS_DECADES = [
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const WTENNIS_DECADES = [
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const GOLF_DECADES = [
  { label:'1990s', start:1990, end:1999 },
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const WGOLF_DECADES = [
  { label:'2000s', start:2000, end:2009 },
  { label:'2010s', start:2010, end:2019 },
  { label:'2020s', start:2020, end:2029 }
];

const MLB_ERA_PRESETS = {
  all: MLB_DECADES.map(d=>d.label),
  modern: ['1980s','1990s','2000s','2010s','2020s'],
  classic: ['1920s','1930s','1940s','1950s','1960s','1970s'],
  vintage: ['1870s','1880s','1890s','1900s','1910s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const NBA_ERA_PRESETS = {
  all: NBA_DECADES.map(d=>d.label),
  modern: ['1990s','2000s','2010s','2020s'],
  classic: ['1970s','1980s'],
  vintage: ['1950s','1960s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const NFL_ERA_PRESETS = {
  all: NFL_DECADES.map(d=>d.label),
  modern: ['2000s','2010s','2020s'],
  classic: ['1970s','1980s','1990s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const NHL_ERA_PRESETS = {
  all: NHL_DECADES.map(d=>d.label),
  modern: ['2000s','2010s','2020s'],
  classic: ['1970s','1980s','1990s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const WNBA_ERA_PRESETS = {
  all: WNBA_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['1990s','2000s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const SOCCER_ERA_PRESETS = {
  all: SOCCER_DECADES.map(d=>d.label),
  modern: ['2000s','2010s','2020s'],
  classic: ['1960s','1970s','1980s','1990s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const WSOCCER_ERA_PRESETS = {
  all: WSOCCER_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['2010s'],
  '90s2000s': ['2010s'],
  recent: ['2020s']
};

const TENNIS_ERA_PRESETS = {
  all: TENNIS_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['1990s','2000s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const WTENNIS_ERA_PRESETS = {
  all: WTENNIS_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['1990s','2000s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const GOLF_ERA_PRESETS = {
  all: GOLF_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['1990s','2000s'],
  '90s2000s': ['1990s','2000s'],
  recent: ['2010s','2020s']
};

const WGOLF_ERA_PRESETS = {
  all: WGOLF_DECADES.map(d=>d.label),
  modern: ['2010s','2020s'],
  classic: ['2000s'],
  '90s2000s': ['2000s'],
  recent: ['2010s','2020s']
};

// Futility Trophies across sports
const TROPHIES = [
  { id:'sub30', sport:'mlb', title:'The 1899 Spiders Award', desc:'Finish with under 25 wins in a 162-game MLB season.', icon:'🕷️' },
  { id:'pure0_162', sport:'mlb', title:'The Golden Cellar (0-162)', desc:'Achieve the impossible: 0 wins and 162 losses.', icon:'🏆' },
  { id:'sub10_nba', sport:'nba', title:'The 2012 Bobcats Trophy', desc:'Finish with 7 or fewer wins in an 82-game NBA season.', icon:'🐱' },
  { id:'pure0_82', sport:'nba', title:'The 0–82 Hardwood Holy Grail', desc:'Go completely winless in an 82-game NBA campaign.', icon:'🧱' },
  { id:'sub1_nfl', sport:'nfl', title:'The 2008 Lions 0–16 Trophy', desc:'Finish 0–16 or 1–15 in a 16-game NFL campaign.', icon:'🦁' },
  { id:'sub20_nhl', sport:'nhl', title:'The 1975 Capitals Trophy', desc:'Finish with 10 or fewer wins in an 82-game NHL season.', icon:'🏒' },
  { id:'sub4_wnba', sport:'wnba', title:'The 2011 Tulsa Shock Trophy', desc:'Finish with 3 or fewer wins in a 34-game WNBA season.', icon:'⚡' },
  { id:'sub12_soccer', sport:'soccer', title:'The 2008 Derby County Trophy', desc:'Finish with 11 or fewer points in a 38-game campaign.', icon:'🐏' },
  { id:'sub10_wsoccer', sport:'wsoccer', title:'The 2018 Sky Blue FC Trophy', desc:'Finish with 9 or fewer points in a 24-game NWSL campaign.', icon:'☁️' },
  { id:'rubbers0_tennis', sport:'tennis', title:'The 0–5 Whitewash Shield', desc:'Concede a complete 0–5 tie sweep in Davis Cup play.', icon:'🎾' },
  { id:'rubbers0_wtennis', sport:'wtennis', title:'The BJK Cup Wooden Racket', desc:'Drop all decisive rubbers in a World Group campaign.', icon:'🎾' },
  { id:'hal_sutton_golf', sport:'golf', title:'The Hal Sutton Pairing Cup', desc:'Score 9.5 or fewer total points in a 28-match Ryder Cup campaign.', icon:'⛳' },
  { id:'colorado13_wgolf', sport:'wgolf', title:'The Solheim Fescue Salver', desc:'Surrender 18 or more match points in a Solheim Cup defeat.', icon:'⛳' },
  { id:'mendoza_champ', sport:'mlb', title:'Mario Mendoza Disciple', desc:'Successfully complete a full season in Mendoza Challenge mode.', icon:'🪵' },
  { id:'bricklayer_champ', sport:'nba', title:'Master Bricklayer', desc:'Successfully draft a full squad under 40.0% FG in Bricklayer mode.', icon:'🧱' },
  { id:'iron_tanker', sport:'any', title:'Blind Faith Tanker', desc:'Complete a season in Iron Tank mode without peeking or passing.', icon:'🕶️' },
  { id:'daily_grind', sport:'any', title:'Daily Futility Participant', desc:'Complete a round in the Daily Cellar challenge.', icon:'📅' },
  { id:'showdown_spiders', sport:'mlb', title:'Shattered the Spiders', desc:'Sweep or battle through a 7-Game Showdown against 1899 Cleveland.', icon:'⚔️' },
  { id:'showdown_bobcats', sport:'nba', title:'Bobcat Brawl Survivor', desc:'Simulate a 7-game series against the 2012 Charlotte Bobcats.', icon:'🥊' }
];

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

// Toast Feedback Utility
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

// Web Audio Sound FX Synthesizer
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playSoundEffect(type) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'clank') {
      // Metallic rim clank
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.15);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'whistle') {
      // Referee whistle chirp
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2200, now);
      osc.frequency.setValueAtTime(2800, now + 0.05);
      osc.frequency.setValueAtTime(2200, now + 0.1);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'draft') {
      // Card draft / slot placement
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.08);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.09);
    }
  } catch (e) {
    // Audio optional / silenced
  }
}

// Local Trophy Storage
function unlockTrophy(trophyId) {
  try {
    let unlocked = JSON.parse(localStorage.getItem('the_cellar_trophies') || '[]');
    if (!unlocked.includes(trophyId)) {
      unlocked.push(trophyId);
      localStorage.setItem('the_cellar_trophies', JSON.stringify(unlocked));
      const t = TROPHIES.find(x => x.id === trophyId);
      if (t) showToast(`🏆 Trophy Unlocked: ${t.title}`);
    }
  } catch (e) {}
}

function getUnlockedTrophies() {
  try {
    return JSON.parse(localStorage.getItem('the_cellar_trophies') || '[]');
  } catch (e) {
    return [];
  }
}

// Local Leaderboard Manager
function getLocalLeaderboard(sport = 'all') {
  try {
    let items = JSON.parse(localStorage.getItem('the_cellar_leaderboard_v2') || '[]');
    if (items.length === 0) {
      // Seed default hall of shame
      items = [
        { rank:1, sport:'mlb', record:'12–150', team:'Cleveland Calamity', diff:'Veteran Tanker', worst:'Bill Bergen (.170)', anchor:'Jim Hughey (4–30)' },
        { rank:2, sport:'nba', record:'4–78', team:'Charlotte Bricks', diff:'Veteran Tanker', worst:'Desmond Mason (.372 FG)', anchor:'DeSagana Diop (1.3 PPG)' },
        { rank:3, sport:'mlb', record:'18–144', team:'Mets of Misery', diff:'Rookie Tanker', worst:'Marv Throneberry (.244)', anchor:'Anthony Young (1–16)' },
        { rank:4, sport:'nba', record:'7–75', team:'Philly Processors', diff:'Hardcore Futility', worst:'Hollis Thompson (.390 FG)', anchor:'Henry Sims (2.1 TOV)' },
        { rank:5, sport:'mlb', record:'23–139', team:'Southside Skid', diff:'Mendoza Challenge', worst:'Mario Mendoza (.198)', anchor:'Mike Maroth (9–21)' }
      ];
      localStorage.setItem('the_cellar_leaderboard_v2', JSON.stringify(items));
    }
    if (sport !== 'all') {
      return items.filter(x => x.sport === sport);
    }
    return items;
  } catch (e) {
    return [];
  }
}

function saveToLeaderboard(entry) {
  try {
    let items = getLocalLeaderboard('all');
    items.push(entry);
    items.sort((a, b) => {
      const winsA = parseInt(a.record.split('–')[0], 10) || 999;
      const winsB = parseInt(b.record.split('–')[0], 10) || 999;
      return winsA - winsB;
    });
    localStorage.setItem('the_cellar_leaderboard_v2', JSON.stringify(items.slice(0, 50)));
    showToast('🏆 Submitted to Global Hall of Shame!');
  } catch (e) {}
}
