const firebaseConfig = {
  apiKey: "AIzaSyCf-fHqTY1SVi5prgv7jkHe_jKWvNQtCns",
  authDomain: "login-web-57436.firebaseapp.com",
  projectId: "login-web-57436",
  storageBucket: "login-web-57436.firebasestorage.app",
  messagingSenderId: "1081306440194",
  appId: "1:1081306440194:web:4446b273f5db1f29387d1b",
  measurementId: "G-44WK4TGG6P"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
document.getElementById("loginForm").addEventListener("submit", (e) => {
 e.preventDefault();
 const email = document.getElementById("email").value;
 const password = document.getElementById("password").value;
 auth.signInWithEmailAndPassword(email, password)
 .then(() => {
 window.location.href = "home.html"; // Ir a la página principal
 })
 .catch(err => {
 document.getElementById("mensaje").innerText = "Error: " + err.message;
 });
});