import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { Users, UserPlus, Search, Mail, Briefcase, Plus, X } from 'lucide-react';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: '', email: '', position: '', department: '' });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const empList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setEmployees(empList);
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "employees_directory"), {
        ...newEmployee,
        createdAt: serverTimestamp(),
        status: 'Active'
      });
      setShowModal(false);
      fetchEmployees();
      setNewEmployee({ name: '', email: '', position: '', department: '' });
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  const filteredEmployees = employees.filter(emp =>
    emp.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid p-0 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Employee Directory</h3>
          <p className="text-muted small">Manage and view all team members in one place.</p>
        </div>
        <button className="btn-primary-nf" onClick={() => setShowModal(true)}>
          <UserPlus size={18} /> Add New Employee
        </button>
      </div>

      {/* Search Bar */}
      <div className="nf-card mb-4 p-3">
        <div className="input-group-nf">
          <Search className="icon" size={20} />
          <input 
            type="text" 
            className="form-control-nf" 
            placeholder="Search by name or email..." 
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Employee Table */}
      <div className="nf-card">
        <div className="table-responsive">
          <table className="table nf-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img src={`https://ui-avatars.com/api/?name=${emp.displayName || emp.email}&background=random`} className="rounded-circle" width="35" alt="" />
                      <span className="fw-bold">{emp.displayName || 'Unnamed'}</span>
                    </div>
                  </td>
                  <td>{emp.email}</td>
                  <td><span className="text-muted">{emp.role || 'Employee'}</span></td>
                  <td><span className="badge-active">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showModal && (
        <div className="nf-modal-overlay">
          <div className="nf-modal-content">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Add New Employee</h5>
              <button className="btn border-0 p-0" onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleAddEmployee}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Full Name</label>
                <input type="text" className="form-control-nf" required onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})} />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-bold">Email</label>
                <input type="email" className="form-control-nf" required onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})} />
              </div>
              <div className="mb-4">
                <label className="form-label small fw-bold">Department</label>
                <select className="form-control-nf" onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}>
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>
              <button type="submit" className="btn-primary-nf w-100 py-3">Register Employee</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;