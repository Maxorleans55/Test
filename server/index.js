const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const giftCards = new Map();

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 16; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
    if (i === 3 || i === 7 || i === 11) code += '-';
  }
  return code;
}

app.post('/api/gift-cards/buy', (req, res) => {
  const { amount, email, message } = req.body;

  if (!amount || amount < 5 || amount > 500) {
    return res.status(400).json({ error: 'Amount must be between $5 and $500' });
  }

  const code = generateCode();
  const giftCard = {
    id: uuidv4(),
    code,
    amount,
    balance: amount,
    email: email || null,
    message: message || null,
    status: 'active',
    createdAt: new Date().toISOString(),
    redeemedAt: null
  };

  giftCards.set(code, giftCard);
  res.status(201).json({ giftCard });
});

app.post('/api/gift-cards/redeem', (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Gift card code is required' });
  }

  const giftCard = giftCards.get(code.toUpperCase());

  if (!giftCard) {
    return res.status(404).json({ error: 'Invalid gift card code' });
  }

  if (giftCard.status !== 'active') {
    return res.status(400).json({ error: 'Gift card has already been redeemed' });
  }

  giftCard.status = 'redeemed';
  giftCard.balance = 0;
  giftCard.redeemedAt = new Date().toISOString();

  res.json({ giftCard });
});

app.get('/api/gift-cards', (req, res) => {
  const { email } = req.query;
  let cards = Array.from(giftCards.values());

  if (email) {
    cards = cards.filter(card => card.email === email);
  }

  res.json({ giftCards: cards });
});

app.get('/api/gift-cards/:code', (req, res) => {
  const giftCard = giftCards.get(req.params.code.toUpperCase());

  if (!giftCard) {
    return res.status(404).json({ error: 'Gift card not found' });
  }

  res.json({ giftCard });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});