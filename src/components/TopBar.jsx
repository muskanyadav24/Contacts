import React from 'react';
import { Link } from 'react-router-dom';

const TopBar = ({ q, setQ, theme, onToggleTheme, onToggleSidebar }) => {
  return (
    <div className="topbar">
      <button className="icon-btn menu-btn d-md-none" onClick={onToggleSidebar} title="Main menu">
        <i className="bi bi-list"></i>
      </button>
      <Link to="/" className="logo">
        <svg height="28">
          <text y="20" fontFamily="'Google Sans',sans-serif" fontSize="22" fill="var(--on-surface-variant)">Contacts</text>
        </svg>
      </Link>
      <div className="search-wrap">
        <i className="bi bi-search"></i>
        <input 
          className="search-input" 
          placeholder="Search" 
          value={q} 
          onChange={e => setQ(e.target.value)} 
        />
      </div>
      <div className="topbar-actions">
        <button 
          className="icon-btn" 
          title={theme === 'light' ? "Dark Mode" : "Light Mode"} 
          onClick={onToggleTheme}
        >
          <i className={`bi ${theme === 'light' ? 'bi-moon-stars' : 'bi-sun'}`}></i>
        </button>
        <button className="icon-btn" title="Help"><i className="bi bi-question-circle"></i></button>
        <button className="icon-btn" title="Settings"><i className="bi bi-gear"></i></button>
        <button className="icon-btn" title="Apps"><i className="bi bi-grid-3x3-gap"></i></button>
        <button className="avatar-btn">MK</button>
      </div>
    </div>
  );
};

export default TopBar;
