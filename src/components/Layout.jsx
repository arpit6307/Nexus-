import React from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="app-wrapper">
      <Sidebar />
      <main className="main-content">
        <header className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Welcome Back, Alex</h2>
          <div className="user-profile-circle">
            <img src="https://ui-avatars.com/api/?name=Alex+Manager&background=0d6efd&color=fff" alt="Profile" className="rounded-circle" width="45" />
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;