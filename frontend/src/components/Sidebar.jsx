import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Settings, GraduationCap, FlaskConical } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ showExplore }) => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <GraduationCap className="logo-icon" size={32} />
        <h2>Kaksha</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        {showExplore && (
          <NavLink to="/explore" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <FlaskConical size={20} />
            <span>Explore</span>
          </NavLink>
        )}
        
        <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
