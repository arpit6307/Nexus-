import React, { useState, useEffect, useRef } from 'react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Lock, Mail, Eye, EyeOff, Shield } from 'lucide-react';
import NET from 'vanta/dist/vanta.net.min';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const vantaRef = useRef(null);

  useEffect(() => {
    const vantaEffect = NET({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x0d6efd,
      backgroundColor: 0xf4f7fe,
      points: 12.0,
      maxDistance: 20.0,
      spacing: 16.0
    });
    return () => vantaEffect.destroy();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="auth-immersive-wrapper" ref={vantaRef}>
      <div className="auth-glass-card">
        <div className="text-center mb-5">
          <div className="auth-icon-circle primary-gradient shadow-lg">
            <Shield size={32} color="white" />
          </div>
          <h2 className="fw-bold mt-3">NexusFlow</h2>
          <p className="text-muted small">Sign in to manage your workforce</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group-custom mb-4">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                placeholder="email@nexusflow.com" 
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-group-custom mb-4">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <button 
                type="button" 
                className="toggle-password" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary-nf w-100 py-3 mt-2">
            <LogIn size={20} className="me-2" /> Access Dashboard
          </button>
        </form>

        <p className="text-center mt-4 text-muted small">
          New to the platform? <Link to="/signup" className="text-primary fw-bold text-decoration-none">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;