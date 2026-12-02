import { useState } from 'react';
import { api } from '../services/api';

export default function BuyGiftCard() {
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    setLoading(true);

    try {
      const { giftCard } = await api.buyGiftCard(
        parseFloat(amount),
        email || undefined,
        message || undefined
      );
      setSuccess(giftCard);
      setAmount('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Buy a Gift Card</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            min="5"
            max="500"
            step="5"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="50"
            required
            className={error ? 'error' : ''}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Recipient Email (optional)</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="friend@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Personal Message (optional)</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Happy Birthday! Enjoy your gift!"
            rows="3"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Processing...' : 'Purchase Gift Card'}
        </button>
      </form>

      {success && (
        <div className="gift-card-display">
          <div className="gift-card-amount">${success.amount}</div>
          <div>Gift Card Created!</div>
          <div className="gift-card-code">{success.code}</div>
          <div className="gift-card-info">
            <div>Status: <span className="status-badge status-active">Active</span></div>
            <div>Created: {new Date(success.createdAt).toLocaleDateString()}</div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem', opacity: 0.8 }}>
            Share the code above with the recipient. They can redeem it on the Redeem page.
          </p>
        </div>
      )}
    </div>
  );
}