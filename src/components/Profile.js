import React, { useState, useEffect } from 'react';
import { Card, LoadingSpinner } from './Layout';
import { userService } from '../services/api';

export const Profile = ({ user, onUpdate }) => {
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userService.getProfile();
      setProfile(response.data);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load profile' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(e.target);
      const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        address: formData.get('address'),
      };
      await userService.updateProfile(data);
      setProfile({ ...profile, ...data });
      setMessage({ type: 'success', text: 'Profile updated successfully' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>My Profile</h1>
      {message && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}
      
      <Card title="Profile Information">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={profile.email} disabled />
          </div>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" defaultValue={profile.name} required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" name="phone" defaultValue={profile.phone || ''} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea name="address" defaultValue={profile.address || ''}></textarea>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </Card>

      <Card title="Account Information">
        <ul className="list">
          <li className="list-item"><strong>Role:</strong> {profile.role}</li>
          <li className="list-item"><strong>Status:</strong> {profile.status}</li>
          <li className="list-item"><strong>Account Balance:</strong> ${profile.account_balance?.toFixed(2) || '0.00'}</li>
          <li className="list-item"><strong>Member Since:</strong> {new Date(profile.created_at).toLocaleDateString()}</li>
        </ul>
      </Card>
    </div>
  );
};
