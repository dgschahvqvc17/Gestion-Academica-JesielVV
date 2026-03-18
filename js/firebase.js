// Import Firebase (CDN en HTML)
const firebaseConfig = {
  apiKey: "AIzaSyAEMZa-5G-K4mhmKRrfwvKQ9UZ78AQQc3o",
  authDomain: "registro-33ae3.firebaseapp.com",
  projectId: "registro-33ae3",
  storageBucket: "registro-33ae3.firebasestorage.app",
  messagingSenderId: "758087778462",
  appId: "1:758087778462:web:45f78f3d54e883eabefb8f"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();