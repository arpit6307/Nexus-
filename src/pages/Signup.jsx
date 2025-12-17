import React, { useState, useEffect, useRef } from 'react';
import { auth, db } from '../services/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import NET from 'vanta/dist/vanta.net.min';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const vantaRef = useRef(null);

  useEffect(() => {
    const vantaEffect = NET({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x10b981, // Greenish theme for signup
      backgroundColor: 0xf4f7fe,
      points: 12.00,
      maxDistance: 20.00,
      spacing: 16.00
    });
    return () => vantaEffect.destroy();
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 1. Create User in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // 2. Update Display Name in Auth
      await updateProfile(user, { displayName: formData.name });

      // 3. Create User Document in Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: formData.name,
        email: formData.email,
        role: "employee", // Default role
        status: "active",
        createdAt: serverTimestamp()
      });

      setLoading(false);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="auth-immersive-wrapper" ref={vantaRef}>
      <div className="auth-glass-card">
        <div className="text-center mb-5">
          <div className="auth-icon-circle success-gradient shadow-lg">
            <UserPlus size={32} color="white" />
          </div>
          <h2 className="fw-bold mt-3">Join NexusFlow</h2>
          <p className="text-muted small">Create your professional account</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSignup}>
          <div className="form-group-custom mb-3">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User size={18} className="input-icon" />
              <input 
                type="text" 
                placeholder="John Doe" 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
              />
            </div>
          </div>

          <div className="form-group-custom mb-3">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                placeholder="john@company.com" 
                onChange={(e) => setFormData({...formData, email: e.target.value})} 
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
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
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

          <button 
            type="submit" 
            className="btn-primary-nf w-100 py-3 bg-success border-0"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Sign Up Now"}
          </button>
        </form>

        <p className="text-center mt-4 text-muted small">
          Already a member? <Link to="/login" className="text-primary fw-bold text-decoration-none">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;