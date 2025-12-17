import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../services/firebase';
import { updateProfile, updatePassword } from 'firebase/auth';
import { User, Lock, Mail, Save, ShieldCheck } from 'lucide-react';

const Settings = () => {
  const { user, role } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(auth.currentUser, { displayName: name });
      setStatus({ type: 'success', msg: 'Profile updated successfully!' });
    } catch (err) {
      setStatus({ type: 'danger', msg: 'Failed to update profile.' });
    }
    setLoading(false);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      return setStatus({ type: 'danger', msg: 'Password must be 6+ characters.' });
    }
    setLoading(true);
    try {
      await updatePassword(auth.currentUser, newPassword);
      setStatus({ type: 'success', msg: 'Password changed successfully!' });
      setNewPassword('');
    } catch (err) {
      setStatus({ type: 'danger', msg: 'Please re-login to change password.' });
    }
    setLoading(false);
  };

  return (
    <div className="container-fluid p-0 animate__animated animate__fadeIn">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Account Settings</h3>
        <p className="text-muted small">Manage your profile information and security preferences.</p>
      </div>

      {status.msg && (
        <div className={`alert alert-${status.type} py-2 small mb-4 animate__animated animate__headShake`}>
          {status.msg}
        </div>
      )}

      <div className="row g-4">
        {/* Profile Section */}
        <div className="col-12 col-lg-6">
          <div className="nf-card">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="primary-gradient p-3 rounded-circle text-white">
                <User size={24} />
              </div>
              <h5 className="fw-bold mb-0">Personal Information</h5>
            </div>

            <form onSubmit={handleUpdateProfile}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Full Name</label>
                <div className="input-group-nf">
                  <User className="icon" size={18} />
                  <input 
                    type="text" 
                    className="form-control-nf" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label small fw-bold">Email Address (Read-only)</label>
                <div className="input-group-nf">
                  <Mail className="icon" size={18} />
                  <input type="text" className="form-control-nf bg-light" value={user?.email} disabled />
                </div>
              </div>
              <button type="submit" className="btn-primary-nf w-100 py-3" disabled={loading}>
                <Save size={18} /> Update Profile
              </button>
            </form>
          </div>
        </div>

        {/* Security Section */}
        <div className="col-12 col-lg-6">
          <div className="nf-card">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="bg-dark p-3 rounded-circle text-white">
                <Lock size={24} />
              </div>
              <h5 className="fw-bold mb-0">Security & Password</h5>
            </div>

            <form onSubmit={handleChangePassword}>
              <div className="mb-4">
                <label className="form-label small fw-bold">New Password</label>
                <div className="input-group-nf">
                  <Lock className="icon" size={18} />
                  <input 
                    type="password" 
                    className="form-control-nf" 
                    placeholder="Enter at least 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary-nf w-100 py-3 bg-dark border-0" disabled={loading}>
                <ShieldCheck size={18} /> Change Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;