import React, { useState, useEffect } from 'react';
import { Card, LoadingSpinner } from './Layout';
import { billingService, paymentService } from '../services/api';

export const Billing = () => {
  const [billings, setBillings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [selectedBilling, setSelectedBilling] = useState(null);

  useEffect(() => {
    fetchBillings();
  }, []);

  const fetchBillings = async () => {
    try {
      const response = await billingService.getUserBilling();
      setBillings(response.data);
    } catch (err) {
      setError('Failed to load billing records');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    try {
      await paymentService.makePayment({
        billing_id: selectedBilling.id,
        amount: formData.get('amount'),
        payment_method: formData.get('method'),
      });
      alert('Payment recorded successfully!');
      setShowPaymentForm(false);
      fetchBillings();
    } catch (err) {
      alert('Payment failed: ' + err.response?.data?.error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1>Billing History</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <Card>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {billings.map((bill) => (
              <tr key={bill.id}>
                <td>{new Date(bill.billing_date).toLocaleDateString()}</td>
                <td>${bill.amount.toFixed(2)}</td>
                <td>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    background: bill.status === 'paid' ? '#d4edda' : '#f8d7da',
                    color: bill.status === 'paid' ? '#155724' : '#721c24',
                  }}>
                    {bill.status}
                  </span>
                </td>
                <td>{new Date(bill.due_date).toLocaleDateString()}</td>
                <td>
                  {bill.status !== 'paid' && (
                    <button 
                      className="btn btn-sm btn-primary"
                      onClick={() => {
                        setSelectedBilling(bill);
                        setShowPaymentForm(true);
                      }}
                    >
                      Pay
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showPaymentForm && selectedBilling && (
        <Card title="Make Payment">
          <form onSubmit={handlePayment}>
            <div className="form-group">
              <label>Amount: ${selectedBilling.amount.toFixed(2)}</label>
              <input type="hidden" name="amount" value={selectedBilling.amount} />
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select name="method" required>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Bank Transfer</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success">Process Payment</button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => setShowPaymentForm(false)}
            >
              Cancel
            </button>
          </form>
        </Card>
      )}
    </div>
  );
};
