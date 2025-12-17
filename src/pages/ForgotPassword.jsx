import React, { useState, useEffect, useRef } from 'react';
import { auth } from '../services/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Link } from 'react-router-dom';
import { Mail, KeyRound, ArrowLeft, CheckCircle } from 'lucide-react';
import NET from 'vanta/dist/vanta.net.min';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const vantaRef = useRef(null);

  useEffect(() => {
    const vantaEffect = NET({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      color: 0x3b82f6, // Info/Blue theme
      backgroundColor: 0xf4f7fe,
      points: 10.00,
      maxDistance: 25.00,
    });
    return () => vantaEffect.destroy();
  }, []);

  const handleReset = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Check your inbox! We've sent a password reset link.");
      setLoading(false);
    } catch (err) {
      setError("Failed to reset password. Please check the email address.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-immersive-wrapper" ref={vantaRef}>
      <div className="auth-glass-card">
        <div className="text-center mb-5">
          <div className="auth-icon-circle primary-gradient shadow-lg">
            <KeyRound size={32} color="white" />
          </div>
          <h2 className="fw-bold mt-3">Reset Password</h2>
          <p className="text-muted small">Enter your email to receive a recovery link</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        {message && (
          <div className="alert alert-success py-2 small d-flex align-items-center gap-2">
            <CheckCircle size={18} /> {message}
          </div>
        )}

        <form onSubmit={handleReset}>
          <div className="form-group-custom mb-4">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                placeholder="registered@email.com" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary-nf w-100 py-3"
            disabled={loading}
          >
            {loading ? "Sending link..." : "Send Reset Link"}
          </button>
        </form>

        <div className="text-center mt-4">
          <Link to="/login" className="text-muted text-decoration-none small d-flex align-items-center justify-content-center gap-2">
            <ArrowLeft size={16} /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;