import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";
import "./main.css";
import { docsInit, docsGet, inqrGet } from "./docsHandler.js";


import {
  UIHandlerInit,
  UIChatStarted,
  UIrenderUserMessageBox,
  UIrenderResponseMessageBox,
  UIstartLoadingAnimation,
  UIrenderErrorMessage,
  UIrenderResponseMessageContent,
  UIremoveLoadingAnimation,
  UIdisableInput,
  UIenableInput,
} from "./uiHandler.js";

const chatBox = document.querySelector("form");

const firebaseApp = firebase.initializeApp({
  apiKey: "AIzaSyDmj85RCWEhIO3SzMOePxFs8msNzjZzXOI",
  authDomain: "virtual-desk-be.firebaseapp.com",
  projectId: "virtual-desk-be",
  storageBucket: "virtual-desk-be.firebasestorage.app",
  messagingSenderId: "988507804357",
  appId: "1:988507804357:web:3fa980dbf7408465e7d6ac",
  measurementId: "G-NH38PNG3VV",
});

async function getIntent(message) {
  try {
    //http://localhost:3000/dialogflow
    //https://dialogflow-proxy.onrender.com/dialogflow
    const response = await fetch("https://dialogflow-proxy.onrender.com/dialogflow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query_input: {
          text: {
            text: message,
            language_code: "en-US",
          },
        },
      }),
    });

    const data = await response.json();
    return data.queryResult;
  } catch (error) {
    return error;
  }
}

function infoTypeParser(raw) {
  const intent = raw.intent.displayName;
  const parameters = Object.values(raw.parameters);
  let type = "";
  let i = 0;
  for (; i < intent.length; i += 1) {
    const temp = intent.charAt(i);
    if (temp === "_") break;
    type += temp;
  }
  return {
    type,
    name: intent.slice(i + 1), //removes identifier from name ex. DOCS_name -> name
    meta: parameters[0],
  };
}
async function infoHandler(intentData) {
  switch (intentData.type) {
    case "DOCS": {
      const documentObject = await docsGet(intentData.name);
      documentObject.meta = intentData.meta;
      return documentObject;
    }

    case "INQR": {
      const documentObject = await inqrGet(intentData.name);
      documentObject.meta = intentData.meta;
      return documentObject;
    }

    default:
      return null;
  }
}

async function userMessageSubmit(event) {
  event.preventDefault();
  const messageData = new FormData(chatBox);
  const message = [...messageData.values()][0];
  UIrenderUserMessageBox(message);
  UIdisableInput();
  UIrenderResponseMessageBox();
  UIstartLoadingAnimation();

  try {
    const intent = await getIntent(message);
    const intentData = infoTypeParser(intent);
    const documentObject = await infoHandler(intentData);
    UIremoveLoadingAnimation();
    UIrenderResponseMessageContent(documentObject);
  } catch (error) {
    UIremoveLoadingAnimation();
    UIrenderErrorMessage();
  }

  UIenableInput();
}
function chatStart() {
  UIChatStarted();
  chatBox.removeEventListener("submit", chatStart);
}


firebase.auth().onAuthStateChanged(async (user) => {
  if (user) {
    console.log("Authenticated:", user.uid);

    const db = firebase.firestore();
    UIHandlerInit();
    docsInit(db);

    chatBox.addEventListener("submit", chatStart);
    chatBox.addEventListener("submit", userMessageSubmit);

  } else {
    console.warn("User is not signed in.");
    window.location.href = "index.html"; 
  }
});

alert('AiCCT demo mode\n\nInformation behind this chatbot are related to my campus only\n\nQuery Examples:\n How to get summary of grades?\n How to apply for graduation\n How to Shift Course');

