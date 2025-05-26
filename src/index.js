// compat packages are API compatible with namespaced code
import "./template.css";
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import * as firebaseui from "firebaseui";

console.log("test");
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

// Initialize the FirebaseUI Widget using Firebase.
const ui = new firebaseui.auth.AuthUI(auth);

const uiConfig = {
  callbacks: {
    signInSuccessWithAuthResult: async function (authResult, redirectUrl) {
      return true;
    },
    uiShown: function () {},
  },
  signInFlow: "popup",
  signInSuccessUrl: "main.html",
  signInOptions: [firebase.auth.GoogleAuthProvider.PROVIDER_ID],
  tosUrl: "#",
  privacyPolicyUrl: "#",
};

firebase.auth().onAuthStateChanged((user) => {
  console.log("Auth status:", user); // Should NOT be null
});

ui.start("#firebaseui-auth-container", uiConfig);
