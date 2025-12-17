import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../services/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { ArrowLeft, Calendar, Clock, User, Mail, Shield } from 'lucide-react';

const EmployeeProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployeeDetails = async () => {
      try {
        // Fetch Profile
        const userDoc = await getDoc(doc(db, "users", id));
        if (userDoc.exists()) setEmployee(userDoc.data());

        // Fetch Individual Attendance History
        const q = query(
          collection(db, "attendance"),
          where("userId", "==", id),
          orderBy("checkIn", "desc")
        );
        const logSnapshot = await getDocs(q);
        setLogs(logSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployeeDetails();
  }, [id]);

  if (loading) return <div className="nf-loader-container"><div className="nf-loader"></div></div>;

  return (
    <div className="container-fluid p-0 animate__animated animate__fadeIn">
      <button onClick={() => navigate(-1)} className="btn btn-link text-decoration-none text-muted mb-4 p-0 d-flex align-items-center gap-2">
        <ArrowLeft size={18} /> Back to Directory
      </button>

      <div className="row g-4">
        {/* Profile Card */}
        <div className="col-12 col-lg-4">
          <div className="nf-card text-center">
            <img 
              src={`https://ui-avatars.com/api/?name=${employee?.displayName}&size=128&background=0d6efd&color=fff`} 
              className="rounded-circle mb-3 shadow-sm" 
              alt="Profile" 
            />
            <h4 className="fw-bold mb-1">{employee?.displayName}</h4>
            <p className="text-muted small mb-4">{employee?.role?.toUpperCase()}</p>
            
            <div className="text-start border-top pt-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <Mail size={18} className="text-primary" />
                <span className="small">{employee?.email}</span>
              </div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <Shield size={18} className="text-primary" />
                <span className="small">ID: {id.substring(0, 8)}...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div className="col-12 col-lg-8">
          <div className="nf-card">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Attendance History</h5>
              <Calendar size={20} className="text-primary" />
            </div>

            <div className="table-responsive">
              <table className="table nf-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length > 0 ? logs.map(log => (
                    <tr key={log.id}>
                      <td className="fw-semibold">{log.date}</td>
                      <td><Clock size={14} className="me-1" /> {log.checkIn?.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                      <td>{log.checkOut ? log.checkOut.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}</td>
                      <td><span className={log.checkOut ? "badge-offline" : "badge-active"}>{log.checkOut ? "Completed" : "Active"}</span></td>
                    </tr>
                  )) : (
                    <tr><td colSpan="4" className="text-center py-4 text-muted">No attendance records found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;