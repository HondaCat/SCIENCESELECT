const fs = require('fs');
const path = require('path');

const CSV_PATH = path.resolve(__dirname, 'quiz_biology_highschool.csv');
const SHOW_ANSWERS = process.argv.includes('--answers') || process.argv.includes('-a');
const COUNT = 15;

function parseCSV(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length <= 1) return [];
  const header = lines.shift(); // not used but kept for clarity
  const records = lines.map(line => {
    // Simple CSV split (this file uses plain commas without quoted commas)
    const cols = line.split(',');
    const question = cols[0];
    const choices = cols.slice(1, 5);
    const answerIndex = Number(cols[5]) - 1; // convert to 0-based
    return { question, choices, answerIndex };
  });
  return records;
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

try {
  const raw = fs.readFileSync(CSV_PATH, 'utf8');
  const items = parseCSV(raw);
  if (items.length === 0) {
    console.error('CSVに問題データが見つかりませんでした。');
    process.exit(1);
  }

  // shuffle and pick up to COUNT
  shuffle(items);
  const selected = items.slice(0, Math.min(COUNT, items.length));

  selected.forEach((it, idx) => {
    console.log(`問${idx + 1}: ${it.question}`);
    const labels = ['A', 'B', 'C', 'D'];
    it.choices.forEach((c, i) => {
      console.log(`  ${labels[i]}: ${c}`);
    });
    console.log('');
  });

  if (SHOW_ANSWERS) {
    console.log('--- 解答 ---');
    selected.forEach((it, idx) => {
      const labels = ['A', 'B', 'C', 'D'];
      const ansLabel = labels[it.answerIndex] || '?';
      console.log(`問${idx + 1}: ${ansLabel}`);
    });
  } else {
    console.log('※解答を見るには: node quiz.js --answers');
  }
} catch (err) {
  console.error('エラー:', err.message);
  process.exit(1);
}
