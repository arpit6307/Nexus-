import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { attendanceService } from '../services/attendanceService';
import DashboardCharts from '../components/DashboardCharts';
import { 
  Users, 
  Clock, 
  TrendingUp, 
  UserCheck, 
  Activity,
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const { user, role } = useAuth();
  const [todayLogs, setTodayLogs] = useState([]);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    presentToday: 0,
    efficiency: "94%"
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const logs = await attendanceService.getTodayLogs();
    setTodayLogs(logs.slice(0, 5)); // Get only 5 most recent activities
    
    // In a real app, you would fetch these numbers from your 'employees' collection
    setStats(prev => ({
      ...prev,
      presentToday: logs.length
    }));
  };

  return (
    <div className="container-fluid p-0 animate__animated animate__fadeIn">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Welcome back, {user?.displayName || 'User'}!</h3>
          <p className="text-muted small">Here's what is happening with NexusFlow today.</p>
        </div>
        <div className="d-none d-md-block">
          <span className="badge-active">System Live</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <div className="stat-icon primary-gradient text-white">
              <Users size={24} />
            </div>
            <p className="text-muted small fw-bold mb-1">Total Employees</p>
            <h3 className="fw-bold mb-0">24</h3>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <div className="stat-icon success-gradient text-white">
              <UserCheck size={24} />
            </div>
            <p className="text-muted small fw-bold mb-1">Present Today</p>
            <h3 className="fw-bold mb-0">{stats.presentToday}</h3>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="stat-card">
            <div className="stat-icon warning-gradient text-white" style={{background: 'linear-gradient(135deg, #f59e0b, #d97706)'}}>
              <TrendingUp size={24} />
            </div>
            <p className="text-muted small fw-bold mb-1">Avg. Efficiency</p>
            <h3 className="fw-bold mb-0">{stats.efficiency}</h3>
          </div>
        </div>
      </div>

      {/* Charts & Activity Section */}
      <div className="row g-4">
        {/* Main Chart */}
        <div className="col-12 col-xl-8">
          <DashboardCharts />
        </div>

        {/* Recent Activity Feed */}
        <div className="col-12 col-xl-4">
          <div className="nf-card h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Recent Activity</h5>
              <Activity size={18} className="text-primary" />
            </div>
            
            <div className="activity-feed">
              {todayLogs.length > 0 ? todayLogs.map((log) => (
                <div key={log.id} className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom border-light">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${log.userName}&background=random`} 
                    alt="user" 
                    className="rounded-circle"
                    width="40"
                  />
                  <div className="flex-grow-1">
                    <p className="mb-0 small fw-bold">{log.userName}</p>
                    <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
                      Clocked {log.checkOut ? 'Out' : 'In'}
                    </p>
                  </div>
                  <span className="small text-muted">
                    {log.checkIn?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )) : (
                <div className="text-center py-5">
                  <Clock size={40} className="text-light mb-2" />
                  <p className="text-muted small">No logs found for today.</p>
                </div>
              )}
            </div>
            
            <button className="btn btn-link text-primary text-decoration-none w-100 small fw-bold mt-2">
              View All Logs <ArrowRight size={14} className="ms-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;