import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1 style={{ textTransform: 'capitalize' }}>Hello, {user?.name}</h1>
      <p style={{ color: 'var(--text-secondary)' }}>Welcome to your {user?.role} dashboard.</p>

      <div className="dashboard-grid">
        <div className="glass metric-card">
          <div className="metric-title">Your Role</div>
          <div className="metric-value">
            <span className={`badge badge-${user?.role}`}>{user?.role}</span>
          </div>
        </div>
        <div className="glass metric-card">
          <div className="metric-title">Account Status</div>
          <div className="metric-value" style={{ color: user?.status === 'Active' ? 'var(--success)' : 'var(--danger)' }}>
            {user?.status}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
