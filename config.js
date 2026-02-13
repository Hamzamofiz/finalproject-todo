 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getDatabase } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCs_B7iekefBvbqyqSHzOklKQtqTZ52a6M",
    authDomain: "quizgame-a8572.firebaseapp.com",
    databaseURL: "https://quizgame-a8572-default-rtdb.firebaseio.com",
    projectId: "quizgame-a8572",
    storageBucket: "quizgame-a8572.firebasestorage.app",
    messagingSenderId: "463532238907",
    appId: "1:463532238907:web:affbd9f6c23cf26a4b941e",
    measurementId: "G-KM0HMKNR3X"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const database = getDatabase(app);
 