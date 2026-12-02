import { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function ManageGiftCards() {
  const [email, setEmail] = useState('');
  const [giftCards, setGiftCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const fetchCards = async () => {
    setLoading(true);
    setError('');
    try {
      const { giftCards: cards } = await api.getGiftCards(email || undefined);
      setGiftCards(cards);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, [email]);

  const filteredCards = giftCards.filter(card => {
    if (filter === 'active') return card.status === 'active';
    if (filter === 'redeemed') return card.status === 'redeemed';
    return true;
  });

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  return (
    <div className="card">
      <h2>My Gift Cards</h2>
      
      <div className="form-group" style={{ marginBottom: '1.5rem' }}>
        <label htmlFor="email">Filter by Email (optional)</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email to filter"
            style={{ flex: 1 }}
          />
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={fetchCards}
            disabled={loading}
            style={{ width: 'auto', whiteSpace: 'nowrap' }}
          >
            {loading ? 'Loading...' : 'Load Cards'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['all', 'active', 'redeemed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`btn ${filter === f ? 'btn-primary' : ''}`}
            style={{
              background: filter === f ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
              color: filter === f ? 'white' : '#333',
              width: 'auto',
              flex: 1
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {error && <div className="error-message">{error}</div>}

      {filteredCards.length === 0 ? (
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <p>No gift cards found</p>
          <p style={{ fontSize: '0.875rem' }}>
            {email ? 'Try removing the email filter' : 'Purchase or redeem a gift card to see it here'}
          </p>
        </div>
      ) : (
        <div className="gift-card-list">
          {filteredCards.map(card => (
            <div key={card.id} className={`gift-card-item ${card.status === 'redeemed' ? 'redeemed' : ''}`}>
              <div className="gift-card-item-info">
                <h3>{card.code}</h3>
                <p>
                  {card.email ? `Sent to: ${card.email}` : 'No recipient email'}
                  {card.message && ` • "${card.message}"`}
                </p>
                <p style={{ marginTop: '0.25rem', fontSize: '0.75rem', color: '#999' }}>
                  Created: {formatDate(card.createdAt)}
                  {card.redeemedAt && ` • Redeemed: ${formatDate(card.redeemedAt)}`}
                </p>
              </div>
              <div>
                <div className={`gift-card-item-amount ${card.status === 'redeemed' ? 'redeemed' : ''}`}>
                  ${card.balance}
                </div>
                <span className={`status-badge ${card.status === 'active' ? 'status-active' : 'status-redeemed'}`}>
                  {card.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}