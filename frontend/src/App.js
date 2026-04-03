import React, { useState, useEffect } from 'react';
import { Header, Sidebar } from './components/Layout';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Plans } from './components/Plans';
import { Billing } from './components/Billing';
import { Usage } from './components/Usage';
import { Profile } from './components/Profile';
import { AdminDashboard } from './components/AdminDashboard';
import './styles/styles.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'plans':
        return <Plans />;
      case 'billing':
        return <Billing />;
      case 'usage':
        return <Usage />;
      case 'payments':
        return <Billing />;
      case 'profile':
        return <Profile user={user} />;
      case 'admin':
        return user.role === 'admin' ? <AdminDashboard /> : <Dashboard user={user} />;
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <div>
      <Header user={user} onLogout={handleLogout} />
      <div style={{ display: 'flex' }}>
        <Sidebar 
          isAdmin={user.role === 'admin'}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />
        <main className="main-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
