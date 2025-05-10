// compat packages are API compatible with namespaced code
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import * as firebaseui from 'firebaseui';

const firebaseApp = firebase.initializeApp({
  apiKey: "AIzaSyDmj85RCWEhIO3SzMOePxFs8msNzjZzXOI",
  authDomain: "virtual-desk-be.firebaseapp.com",
  projectId: "virtual-desk-be",
  storageBucket: "virtual-desk-be.firebasestorage.app",
  messagingSenderId: "988507804357",
  appId: "1:988507804357:web:3fa980dbf7408465e7d6ac",
  measurementId: "G-NH38PNG3VV"
});

const auth = firebase.auth();
const db = firebase.firestore();

// Initialize the FirebaseUI Widget using Firebase.
const ui = new firebaseui.auth.AuthUI(auth);

async function getData(){
  try{
    const snapshot = await collectionRef.get();
    if(snapshot.exists){
      const data = snapshot.data();
      console.log(`db result : ${JSON.stringify(data)}`);
    }
  }
  catch (error){
    console.log(error);
  }
}

const uiConfig = {
  callbacks: {
    signInSuccessWithAuthResult: async function(authResult, redirectUrl) {
      // User successfully signed in.
      // Return type determines whether we continue the redirect automatically
      getData();
      return true;
    },
    uiShown: function() {
    }
  },
  // Will use popup for IDP Providers sign-in flow instead of the default, redirect.
  signInFlow: 'popup',
  signInSuccessUrl: "home.html",
  signInOptions: [
    // Leave the lines as is for the providers you want to offer your users.
    firebase.auth.GoogleAuthProvider.PROVIDER_ID,
  ],
  // Terms of service url.
  tosUrl: '#',
  // Privacy policy url.
  privacyPolicyUrl: '#'
};

ui.start('#firebaseui-auth-container', uiConfig);
// Initialize Firebase

const collectionRef = db.collection("academicServiceInfo").doc("getSummaryOfGrades");


db.enableNetwork().then(() => {
  console.log("Firestore forced online");
});


// async function test(){
//   const response = await fetch("http://localhost:3000/dialogflow", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       query_input: {
//         text: {
//           text: "I know french",
//           language_code: "en-US"
//         }
//       }
//     }),
//   });

//   const data = await response.json();
  
//   console.log(data);

// }

