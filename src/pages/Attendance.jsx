import React, { useState, useEffect } from 'react';
import { attendanceService } from '../services/attendanceService';
import { useAuth } from '../context/AuthContext';
import { Clock, LogIn, LogOut, Calendar } from 'lucide-react';

const Attendance = () => {
  const { user } = useAuth();
  const [time, setTime] = useState(new Date());
  const [logs, setLogs] = useState([]);
  const [activeSession, setActiveSession] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    fetchLogs();
    return () => clearInterval(timer);
  }, []);

  const fetchLogs = async () => {
    const data = await attendanceService.getTodayLogs();
    setLogs(data);
    const session = data.find(log => log.userId === user?.uid && !log.checkOut);
    setActiveSession(session);
  };

  const handleAttendance = async () => {
    if (!activeSession) {
      await attendanceService.clockIn(user.uid, user.displayName || user.email);
    } else {
      await attendanceService.clockOut(activeSession.id);
    }
    fetchLogs();
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="nf-card text-center p-5">
            <div className="mb-3 text-primary"><Clock size={48} /></div>
            <div className="clock-display mb-2">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>
            <p className="text-muted mb-4">
              <Calendar size={16} className="me-2" />
              {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
            <button 
              onClick={handleAttendance}
              className={`btn-primary-nf w-100 py-3 ${activeSession ? 'btn-danger-custom' : ''}`}
            >
              {activeSession ? <><LogOut size={20} /> Clock Out</> : <><LogIn size={20} /> Clock In</>}
            </button>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="nf-card">
            <h5 className="fw-bold mb-4">Live Attendance Pulse</h5>
            <div className="table-responsive">
              <table className="table nf-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="fw-semibold">{log.userName}</td>
                      <td>{log.checkIn?.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                      <td>{log.checkOut ? log.checkOut.toDate().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}</td>
                      <td><span className={log.checkOut ? "badge-offline" : "badge-active"}>{log.checkOut ? "Shift Ended" : "On Duty"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;