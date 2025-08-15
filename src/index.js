// compat packages are API compatible with namespaced code
import "./template.css";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";


firebase.initializeApp({
  apiKey: "AIzaSyDmj85RCWEhIO3SzMOePxFs8msNzjZzXOI",
  authDomain: "virtual-desk-be.firebaseapp.com",
  projectId: "virtual-desk-be",
  storageBucket: "virtual-desk-be.firebasestorage.app",
  messagingSenderId: "988507804357",
  appId: "1:988507804357:web:3fa980dbf7408465e7d6ac",
  measurementId: "G-NH38PNG3VV",
});

const auth = firebase.auth();

const startButton = document.querySelector("#start button");
startButton.addEventListener("click", () => {
  location.href = "main.html";
});