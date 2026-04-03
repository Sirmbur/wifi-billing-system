import React, { useState } from 'react';
import { Card } from './Layout';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div>
      <h1>Admin Dashboard</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button 
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={`btn ${activeTab === 'billing' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('billing')}
        >
          Billing
        </button>
        <button 
          className={`btn ${activeTab === 'payments' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('payments')}
        >
          Payments
        </button>
        <button 
          className={`btn ${activeTab === 'usage' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('usage')}
        >
          Usage
        </button>
      </div>

      <Card>
        <p>Admin features for user management, billing oversight, and system statistics.</p>
        <p>Currently viewing: <strong>{activeTab}</strong></p>
      </Card>
    </div>
  );
};
