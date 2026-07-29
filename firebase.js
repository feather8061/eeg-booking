import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
  getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, query 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Firebase 專屬配置
const firebaseConfig = {
  apiKey: "AIzaSyAGqWFoufhR4EUzAG21N--WgGsXyJMRCe0",
  authDomain: "eeg-booking.firebaseapp.com",
  databaseURL: "https://eeg-booking-default-rtdb.firebaseio.com",
  projectId: "eeg-booking",
  storageBucket: "eeg-booking.firebasestorage.app",
  messagingSenderId: "894378258900",
  appId: "1:894378258900:web:d40243fe3b7d1f1cfce641",
  measurementId: "G-NC5EXDDZ98"
};

// 初始化 Firebase & Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const bookingsRef = collection(db, "bookings");

// 全域狀態
window.bookings = [];

// 即時監聽 Firestore 資料變動
onSnapshot(query(bookingsRef), (snapshot) => {
  window.bookings = snapshot.docs.map(doc => ({
    id: doc.id, ...doc.data()
  }));
  if (typeof window.renderTables === "function") {
    window.renderTables();
  }
});

// 封裝 Firestore  CRUD 操作供前端調用
window.dbActions = {
  async addBooking(data) {
    await addDoc(bookingsRef, {
      ...data,
      createdAt: new Date().toISOString()
    });
  },
  async updateBooking(id, data) {
    const bookingDoc = doc(db, "bookings", id);
    await updateDoc(bookingDoc, data);
  },
  async deleteBooking(id) {
    const bookingDoc = doc(db, "bookings", id);
    await deleteDoc(bookingDoc);
  }
};