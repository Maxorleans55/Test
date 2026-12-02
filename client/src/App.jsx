import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import BuyGiftCard from './pages/BuyGiftCard';
import RedeemGiftCard from './pages/RedeemGiftCard';
import ManageGiftCards from './pages/ManageGiftCards';

const pages = [
  { path: '/buy', label: 'Buy', component: BuyGiftCard },
  { path: '/redeem', label: 'Redeem', component: RedeemGiftCard },
  { path: '/manage', label: 'Manage', component: ManageGiftCards },
];

function Nav() {
  const location = useLocation();
  
  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      {pages.map(page => (
        <Link key={page.path} to={page.path}>
          <button
            className={location.pathname === page.path ? 'active' : ''}
            style={{ all: 'unset', cursor: 'pointer', width: '100%', textAlign: 'center' }}
          >
            {page.label}
          </button>
        </Link>
      ))}
    </nav>
  );
}

function App() {
  return (
    <div className="container">
      <header>
        <h1>🎁 Gift Card App</h1>
        <p className="subtitle">Buy, redeem, and manage gift cards</p>
      </header>
      <Nav />
      <main>
        <Routes>
          {pages.map(page => (
            <Route key={page.path} path={page.path} element={<page.component />} />
          ))}
          <Route path="/" element={<Navigate to="/buy" replace />} />
        </Routes>
      </main>
    </div>
  );
}

import { Navigate } from 'react-router-dom';

export default App;