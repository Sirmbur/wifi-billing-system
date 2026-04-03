import React, { useState, useEffect } from 'react';
import { Card, LoadingSpinner } from './Layout';
import { usageService } from '../services/api';

export const Usage = () => {
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const response = await usageService.getUsage();
        setUsage(response.data);
      } catch (err) {
        setError('Failed to load usage data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsage();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <Card><p>{error}</p></Card>;

  const stats = usage.stats;

  return (
    <div>
      <h1>Usage Statistics</h1>
      
      <div className="dashboard-grid">
        <Card className="stat-card">
          <span className="stat-label">Total Data Used</span>
          <div className="stat-value">
            {(stats.total_data || 0 / 1024 / 1024).toFixed(2)} GB
          </div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Avg Download Speed</span>
          <div className="stat-value">
            {(stats.avg_download || 0).toFixed(1)} Mbps
          </div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Avg Upload Speed</span>
          <div className="stat-value">
            {(stats.avg_upload || 0).toFixed(1)} Mbps
          </div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Sessions</span>
          <div className="stat-value">{stats.session_count || 0}</div>
        </Card>
      </div>

      <Card title="Recent Sessions">
        <table className="table">
          <thead>
            <tr>
              <th>Start Time</th>
              <th>Data Used</th>
              <th>Download Speed</th>
              <th>Upload Speed</th>
            </tr>
          </thead>
          <tbody>
            {usage.usage && usage.usage.length > 0 ? (
              usage.usage.map((session) => (
                <tr key={session.id}>
                  <td>{new Date(session.session_start).toLocaleString()}</td>
                  <td>{(session.data_used / 1024 / 1024).toFixed(2)} MB</td>
                  <td>{(session.download_speed || 0).toFixed(1)} Mbps</td>
                  <td>{(session.upload_speed || 0).toFixed(1)} Mbps</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="4">No usage data</td></tr>
            )}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
