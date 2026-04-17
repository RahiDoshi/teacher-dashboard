import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon: Icon, trend }) => {
  return (
    <div className="stat-card glass-panel">
      <div className="stat-header">
        <h4 className="stat-title">{title}</h4>
        {Icon && <div className="stat-icon-wrapper"><Icon size={20} /></div>}
      </div>
      <div className="stat-value">{value}</div>
      {trend && (
        <div className={`stat-trend ${trend.isPositive ? 'positive' : 'negative'}`}>
          {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
        </div>
      )}
    </div>
  );
};

export default StatCard;
