import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  TrendingUp, 
  ShieldCheck, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { auth } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { role, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/login');
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <aside className="sidebar">
      {/* Brand Identity */}
      <div className="d-flex align-items-center mb-5 px-2">
        <div className="brand-logo me-3">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="#0d6efd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h4 className="mb-0 fw-bold color-primary">NexusFlow</h4>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-grow-1">
        <div className="menu-label small text-uppercase text-muted fw-bold mb-3 px-2" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>
          Main Menu
        </div>
        
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        {/* Admin Only: Employee Management */}
        {role === 'admin' && (
          <NavLink to="/employees" className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"}>
            <Users size={20} />
            <span>Employees</span>
          </NavLink>
        )}

        <NavLink to="/attendance" className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"}>
          <CalendarCheck size={20} />
          <span>Attendance</span>
        </NavLink>

        <NavLink to="/skills" className={({ isActive }) => isActive ? "nav-link-custom active" : "nav-link-custom"}>
          <TrendingUp size={20} />
          <span>Skill Matrix</span>
        </NavLink>
      </nav>

      {/* Bottom Actions */}
      <div className="sidebar-footer mt-auto pt-4 border-top">
        {role === 'admin' && (
          <div className="admin-badge d-flex align-items-center gap-2 mb-3 px-2 text-primary">
            <ShieldCheck size={16} />
            <span className="small fw-bold">Admin Access</span>
          </div>
        )}
        
        <NavLink to="/settings" className="nav-link-custom">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

        <button 
          onClick={handleLogout} 
          className="nav-link-custom border-0 bg-transparent w-100 text-danger"
          style={{ textAlign: 'left' }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

        {/* Mini User Profile Section */}
        <div className="user-mini-profile d-flex align-items-center gap-3 mt-4 p-2 bg-light rounded-3">
          <img 
            src={`https://ui-avatars.com/api/?name=${user?.email}&background=0d6efd&color=fff`} 
            alt="User" 
            className="rounded-circle" 
            width="32" 
          />
          <div className="overflow-hidden">
            <p className="small fw-bold mb-0 text-truncate">{user?.email?.split('@')[0]}</p>
            <p className="text-muted" style={{ fontSize: '0.65rem' }}>{role || 'User'}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;