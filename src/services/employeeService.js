import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy 
} from "firebase/firestore";

const empCollectionRef = collection(db, "employees");

export const employeeService = {
  // Add new employee
  addEmployee: (employee) => {
    return addDoc(empCollectionRef, { ...employee, createdAt: new Date() });
  },

  // Get all employees
  getAllEmployees: async () => {
    const q = query(empCollectionRef, orderBy("createdAt", "desc"));
    const data = await getDocs(q);
    return data.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  },

  // Update employee
  updateEmployee: (id, updatedData) => {
    const empDoc = doc(db, "employees", id);
    return updateDoc(empDoc, updatedData);
  },

  // Delete employee
  deleteEmployee: (id) => {
    const empDoc = doc(db, "employees", id);
    return deleteDoc(empDoc);
  }
};