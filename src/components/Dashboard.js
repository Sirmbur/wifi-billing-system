import React, { useState, useEffect } from 'react';
import { Card, LoadingSpinner } from './Layout';
import { userService, billingService, paymentService, usageService } from '../services/api';

export const Dashboard = ({ user }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [billing, payments, usage] = await Promise.all([
          billingService.getUserBilling(),
          paymentService.getPayments(),
          usageService.getUsage(),
        ]);

        const totalBilled = billing.data.reduce((sum, b) => sum + (b.amount || 0), 0);
        const totalPaid = payments.data.reduce((sum, p) => sum + (p.amount || 0), 0);
        const totalDataUsed = usage.data.stats?.total_data || 0;

        setStats({
          totalBilled,
          totalPaid,
          totalDataUsed,
          unpaidBills: billing.data.filter(b => b.status !== 'paid').length,
          recentTransactions: payments.data.slice(0, 5),
        });
      } catch (err) {
        setError('Failed to load dashboard');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <Card><p>{error}</p></Card>;

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="dashboard-grid">
        <Card className="stat-card">
          <span className="stat-label">Total Billed</span>
          <div className="stat-value">${stats.totalBilled.toFixed(2)}</div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Total Paid</span>
          <div className="stat-value" style={{ color: '#27ae60' }}>
            ${stats.totalPaid.toFixed(2)}
          </div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Data Used</span>
          <div className="stat-value">{(stats.totalDataUsed / 1024 / 1024).toFixed(2)} GB</div>
        </Card>
        <Card className="stat-card">
          <span className="stat-label">Unpaid Bills</span>
          <div className="stat-value" style={{ color: '#e74c3c' }}>
            {stats.unpaidBills}
          </div>
        </Card>
      </div>

      <Card title="Recent Transactions">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentTransactions.map((tx) => (
              <tr key={tx.id}>
                <td>{new Date(tx.payment_date).toLocaleDateString()}</td>
                <td>${tx.amount.toFixed(2)}</td>
                <td>{tx.payment_method}</td>
                <td>{tx.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
