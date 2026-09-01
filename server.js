import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Leaderboard data directory
const DATA_DIR = path.join(__dirname, 'data');
const LEADERBOARD_FILE = path.join(DATA_DIR, 'leaderboard.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed leaderboard records if none exist
if (!fs.existsSync(LEADERBOARD_FILE)) {
  const initialLeaderboard = [
    {
      id: 'spider-001',
      team: 'Cleveland Spiders Tribute',
      wins: 20,
      losses: 134,
      difficulty: 'Veteran',
      era: 'All-Time',
      worstHitter: 'Lou Sylvester (.147 AVG)',
      worstPitcher: 'Jim Hughey (4-30, 5.41 ERA)',
      date: '1899 Historical Benchmark',
      isBenchmark: true
    },
    {
      id: 'mets-002',
      team: 'Lovable Chumpies',
      wins: 40,
      losses: 120,
      difficulty: 'Veteran',
      era: '1960s',
      worstHitter: 'Choo-Choo Coleman (.195 AVG)',
      worstPitcher: 'Craig Anderson (3-17, 4.45 ERA)',
      date: '1962 Historical Benchmark',
      isBenchmark: true
    }
  ];
  fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(initialLeaderboard, null, 2));
}

// API: Get Leaderboard
app.get('/api/leaderboard', (req, res) => {
  try {
    const raw = fs.readFileSync(LEADERBOARD_FILE, 'utf8');
    const data = JSON.parse(raw);
    // Sort by wins ascending (fewest wins is best tank job), then losses descending
    data.sort((a, b) => a.wins - b.wins || b.losses - a.losses);
    res.json(data.slice(0, 100));
  } catch (err) {
    console.error('Error reading leaderboard:', err);
    res.status(500).json({ error: 'Failed to read leaderboard' });
  }
});

// API: Submit Leaderboard Entry
app.post('/api/leaderboard', (req, res) => {
  try {
    const { team, teamName, wins, losses, difficulty, era, worstHitter, worstBatter, worstPitcher } = req.body;
    const finalTeam = team || teamName;
    if (typeof wins !== 'number' || typeof losses !== 'number' || !finalTeam) {
      return res.status(400).json({ error: 'Invalid entry payload' });
    }

    const sanitizedTeam = String(finalTeam).trim().slice(0, 40) || 'The Cellar Dwellers';
    const entry = {
      id: 'cellar-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      team: sanitizedTeam,
      teamName: sanitizedTeam,
      wins: Math.max(0, Math.min(162, Math.round(wins))),
      losses: Math.max(0, Math.min(162, Math.round(losses))),
      difficulty: String(difficulty || 'Veteran').slice(0, 20),
      era: String(era || 'All-Time').slice(0, 40),
      worstHitter: String(worstHitter || worstBatter || '—').slice(0, 80),
      worstBatter: String(worstHitter || worstBatter || '—').slice(0, 80),
      worstPitcher: String(worstPitcher || '—').slice(0, 80),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    let list = [];
    try {
      list = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, 'utf8'));
    } catch {
      list = [];
    }

    list.push(entry);
    list.sort((a, b) => a.wins - b.wins || b.losses - a.losses);
    // Keep top 200
    if (list.length > 200) list = list.slice(0, 200);

    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(list, null, 2));

    const rank = list.findIndex(item => item.id === entry.id) + 1;
    res.json({ success: true, entry, rank, total: list.length });
  } catch (err) {
    console.error('Error saving leaderboard entry:', err);
    res.status(500).json({ error: 'Failed to submit score' });
  }
});

// Serve static files from root directory
app.use(express.static(__dirname));

// Fallback to index.html for SPA/client routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
