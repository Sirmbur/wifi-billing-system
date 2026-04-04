import React, { useState } from 'react';
import { Card } from './Layout';
import { useAuth } from '../services/auth';

export const Auth = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    let result;
    if (isLogin) {
      result = await login(email, password);
    } else {
      result = await register(
        email,
        password,
        formData.get('name'),
        formData.get('phone'),
        formData.get('address')
      );
    }

    setLoading(false);

    if (result.success) {
      onLoginSuccess(result.user);
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <Card className="auth-card" title={isLogin ? 'Login' : 'Register'}>
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
          {!isLogin && (
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" required />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" required />
          </div>
          {!isLogin && (
            <>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea name="address"></textarea>
              </div>
            </>
          )}
          {error && <p style={{ color: '#e74c3c', marginBottom: '1rem' }}>{error}</p>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'none', border: 'none', color: '#3498db', cursor: 'pointer', textDecoration: 'underline' }}
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </Card>
    </div>
  );
};
