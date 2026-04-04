import React from 'react';
import '../styles/styles.css';

export const Header = ({ user, onLogout }) => (
  <header className="header">
    <div className="header-container">
      <h1>WiFi Billing System</h1>
      <div className="header-right">
        {user && (
          <>
            <span>Welcome, {user.name}!</span>
            <button onClick={onLogout} className="btn-logout">Logout</button>
          </>
        )}
      </div>
    </div>
  </header>
);

export const Sidebar = ({ isAdmin, currentPage, onNavigate }) => (
  <aside className="sidebar">
    <nav>
      <button 
        className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
        onClick={() => onNavigate('dashboard')}
      >
        Dashboard
      </button>
      <button 
        className={`nav-item ${currentPage === 'plans' ? 'active' : ''}`}
        onClick={() => onNavigate('plans')}
      >
        Plans
      </button>
      <button 
        className={`nav-item ${currentPage === 'billing' ? 'active' : ''}`}
        onClick={() => onNavigate('billing')}
      >
        Billing
      </button>
      <button 
        className={`nav-item ${currentPage === 'payments' ? 'active' : ''}`}
        onClick={() => onNavigate('payments')}
      >
        Payments
      </button>
      <button 
        className={`nav-item ${currentPage === 'usage' ? 'active' : ''}`}
        onClick={() => onNavigate('usage')}
      >
        Usage
      </button>
      <button 
        className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
        onClick={() => onNavigate('profile')}
      >
        Profile
      </button>
      {isAdmin && (
        <button 
          className={`nav-item ${currentPage === 'admin' ? 'active' : ''}`}
          onClick={() => onNavigate('admin')}
        >
          Admin
        </button>
      )}
    </nav>
  </aside>
);

export const Card = ({ title, children, className = '' }) => (
  <div className={`card ${className}`}>
    {title && <h2 className="card-title">{title}</h2>}
    <div className="card-content">{children}</div>
  </div>
);

export const LoadingSpinner = () => (
  <div className="spinner">Loading...</div>
);
