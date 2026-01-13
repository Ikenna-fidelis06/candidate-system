import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { reg, name, center, date, time, photo } = req.body;
  const filePath = path.join(process.cwd(), 'api', 'candidates.json');

  let data = {};
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {}

  data[reg] = { name, center, date, time, photo };
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.status(200).json({ message: 'Candidate added!' });
}
