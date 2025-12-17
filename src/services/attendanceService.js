import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  doc, 
  orderBy 
} from "firebase/firestore";

const attendanceRef = collection(db, "attendance");

export const attendanceService = {
  /**
   * Logs a check-in entry for an employee
   */
  clockIn: async (userId, userName) => {
    try {
      return await addDoc(attendanceRef, {
        userId,
        userName,
        checkIn: new Date(),
        checkOut: null,
        status: "Present",
        date: new Date().toISOString().split('T')[0] // YYYY-MM-DD format
      });
    } catch (error) {
      console.error("Error during clock-in:", error);
      throw error;
    }
  },

  /**
   * Updates an existing attendance record with a check-out time
   */
  clockOut: async (attendanceId) => {
    try {
      const docRef = doc(db, "attendance", attendanceId);
      return await updateDoc(docRef, {
        checkOut: new Date()
      });
    } catch (error) {
      console.error("Error during clock-out:", error);
      throw error;
    }
  },

  /**
   * Fetches all attendance logs for the current day
   */
  getTodayLogs: async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const q = query(
        attendanceRef, 
        where("date", "==", today), 
        orderBy("checkIn", "desc")
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error("Error fetching logs:", error);
      return [];
    }
  }
};