import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getDatabase } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCW8BdPGARCd6c5oR-eY_MqIViEyuof9oc",
  authDomain: "iot-water-monitor-e5c54.firebaseapp.com",
  databaseURL: "https://iot-water-monitor-e5c54-default-rtdb.firebaseio.com",
  projectId: "iot-water-monitor-e5c54",
  storageBucket: "iot-water-monitor-e5c54.firebasestorage.app",
  messagingSenderId: "1012450932453",
  appId: "1:1012450932453:web:738c1c31aa06c54841860c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
