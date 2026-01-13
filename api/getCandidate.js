import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const { reg } = req.query;
  const filePath = path.join(process.cwd(), 'api', 'candidates.json');

  let data = {};
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {}

  if (data[reg]) {
    res.status(200).json(data[reg]);
  } else {
    res.status(404).json({ error: 'Candidate not found' });
  }
}
