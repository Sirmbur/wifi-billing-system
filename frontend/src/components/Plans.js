import React, { useState, useEffect } from 'react';
import { Card, LoadingSpinner } from './Layout';
import { planService } from '../services/api';

export const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await planService.getAll();
        setPlans(response.data);
      } catch (err) {
        setError('Failed to load plans');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    try {
      await planService.subscribe(planId);
      alert('Successfully subscribed to plan!');
    } catch (err) {
      alert('Subscription failed: ' + err.response?.data?.error);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <Card><p>{error}</p></Card>;

  return (
    <div>
      <h1>WiFi Plans</h1>
      <div className="grid">
        {plans.map((plan) => (
          <Card key={plan.id} title={plan.name}>
            <p>{plan.description}</p>
            <div style={{ margin: '1rem 0' }}>
              <div className="stat-value">${plan.price}/month</div>
              <ul className="list">
                <li className="list-item">Speed: {plan.speed_limit} Mbps</li>
                <li className="list-item">Bandwidth: {plan.bandwidth_limit} GB</li>
                <li className="list-item">Billing: {plan.billing_cycle}</li>
              </ul>
            </div>
            <button className="btn btn-primary" onClick={() => handleSubscribe(plan.id)}>
              Subscribe
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};
