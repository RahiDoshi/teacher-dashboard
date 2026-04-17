import React, { createContext, useContext, useState, useEffect } from 'react';
import { getConfig } from '../api/client';

const ConfigContext = createContext(null);

/**
 * Provides school configuration to the entire app.
 * Config is fetched once at startup and shared via context,
 * avoiding redundant API calls from individual components.
 */
export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getConfig()
      .then(setConfig)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <ConfigContext.Provider value={{ config, loading }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (context === null) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
