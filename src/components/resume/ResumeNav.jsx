import React from 'react';
import { NavLink } from 'react-router-dom';
import './ResumeNav.css';

function ResumeNav() {
  return (
    <nav className="resume-nav">
      <div className="resume-nav-content">
        <NavLink to="/builder" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Builder
        </NavLink>
        <NavLink to="/preview" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Preview
        </NavLink>
        <NavLink to="/proof" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Proof
        </NavLink>
      </div>
    </nav>
  );
}

export default ResumeNav;
