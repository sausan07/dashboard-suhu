import { db } from "./firebase-config.js";
import { ref, onValue } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Ambil data realtime
export function ambilData(callback) {
  const sensorRef = ref(db, "sensor");

  onValue(sensorRef, (snapshot) => {
    const data = snapshot.val();

    if (data) {
      callback(data);
    } else {
      console.log("Belum ada data sensor...");
    }
  });
}