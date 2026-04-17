import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { useConfig } from '../context/ConfigContext';
import './Settings.css';

const Settings = () => {
  const { config, loading } = useConfig();

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
      </div>

      <div className="glass-panel settings-panel">
        <div className="panel-header">
          <SettingsIcon size={24} className="panel-icon" />
          <h2>School Configuration</h2>
        </div>
        
        {loading ? (
          <p>Loading config...</p>
        ) : (
          <div className="config-grid">
            {Object.entries(config || {}).map(([key, value]) => (
              <div className="config-item" key={key}>
                <div className="config-label">{key.replace(/_/g, ' ').toUpperCase()}</div>
                <div className="config-value">{value}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
