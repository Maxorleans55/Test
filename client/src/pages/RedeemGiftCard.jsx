import { useState } from 'react';
import { api } from '../services/api';

export default function RedeemGiftCard() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);
    setLoading(true);

    try {
      const { giftCard } = await api.redeemGiftCard(code);
      setSuccess(giftCard);
      setCode('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Redeem a Gift Card</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="code">Gift Card Code</label>
          <input
            type="text"
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="ABCD-EFGH-IJKL-MNOP"
            required
            className={error ? 'error' : ''}
            style={{ textTransform: 'uppercase' }}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Redeeming...' : 'Redeem Gift Card'}
        </button>
      </form>

      {success && (
        <div className="gift-card-display">
          <div className="gift-card-amount">${success.amount}</div>
          <div>Gift Card Redeemed Successfully!</div>
          <div className="gift-card-code">{success.code}</div>
          <div className="gift-card-info">
            <div>Status: <span className="status-badge status-redeemed">Redeemed</span></div>
            <div>Redeemed: {new Date(success.redeemedAt).toLocaleDateString()}</div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem', opacity: 0.8 }}>
            The gift card balance has been applied. Thank you!
          </p>
        </div>
      )}
    </div>
  );
}