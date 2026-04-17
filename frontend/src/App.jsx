import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ConfigProvider, useConfig } from './context/ConfigContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import StudentDetail from './pages/StudentDetail';
import Settings from './pages/Settings';
import Explore from './pages/Explore';
import './App.css';

const AppLayout = () => {
  const { config } = useConfig();
  const showExplore = config?.show_explorable_feature === 'true';

  return (
    <div className="app-container">
      <Sidebar showExplore={showExplore} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/settings" element={<Settings />} />
          {showExplore && <Route path="/explore" element={<Explore />} />}
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <ConfigProvider>
      <Router>
        <AppLayout />
      </Router>
    </ConfigProvider>
  );
}

export default App;
