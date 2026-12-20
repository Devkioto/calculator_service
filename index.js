const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Calculator API is running',
    endpoints: [
      'GET /add/:a/:b',
      'GET /subtract/:a/:b',
      'GET /multiply/:a/:b',
      'GET /divide/:a/:b',
      'GET /modulo/:a/:b'
    ]
  });
});

function parseNumbers(req, res) {
  const a = Number(req.params.a);
  const b = Number(req.params.b);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    res.status(400).json({ error: 'Invalid numbers' });
    return null;
  }
  return { a, b };
}

app.get('/add/:a/:b', (req, res) => {
  const nums = parseNumbers(req, res);
  if (!nums) return;
  res.status(200).json({ result: nums.a + nums.b });
});

app.get('/subtract/:a/:b', (req, res) => {
  const nums = parseNumbers(req, res);
  if (!nums) return;
  res.status(200).json({ result: nums.a - nums.b });
});

app.get('/multiply/:a/:b', (req, res) => {
  const nums = parseNumbers(req, res);
  if (!nums) return;
  res.status(200).json({ result: nums.a * nums.b });
});

app.get('/divide/:a/:b', (req, res) => {
  const nums = parseNumbers(req, res);
  if (!nums) return;
  if (nums.b === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }
  res.status(200).json({ result: nums.a / nums.b });
});

app.get('/modulo/:a/:b', (req, res) => {
  const nums = parseNumbers(req, res);
  if (!nums) return;
  res.status(200).json({ result: nums.a % nums.b });
});

module.exports = app;
