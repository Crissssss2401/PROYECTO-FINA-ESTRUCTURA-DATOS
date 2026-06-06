import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBOh1DjfwNJJvinkH6C0p62bsAWBq-i4Os",
  authDomain: "proyecto-reservas-49b68.firebaseapp.com",
  projectId: "proyecto-reservas-49b68",
  storageBucket: "proyecto-reservas-49b68.firebasestorage.app",
  messagingSenderId: "71349430738",
  appId: "1:71349430738:web:af533f64fdc8e62697000b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);