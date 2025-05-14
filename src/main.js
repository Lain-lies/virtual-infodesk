import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import './main.css';
import { docsInit, docsGet } from './docsHandler.js';
import {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponseEmulator} from './uiHandler.js'

const chatBox = document.querySelector("form");

const firebaseApp = firebase.initializeApp({
  apiKey: "AIzaSyDmj85RCWEhIO3SzMOePxFs8msNzjZzXOI",
  authDomain: "virtual-desk-be.firebaseapp.com",
  projectId: "virtual-desk-be",
  storageBucket: "virtual-desk-be.firebasestorage.app",
  messagingSenderId: "988507804357",
  appId: "1:988507804357:web:3fa980dbf7408465e7d6ac",
  measurementId: "G-NH38PNG3VV"
});

async function getIntent(message){

    try{
        const response = await fetch("http://localhost:3000/dialogflow", {

            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                query_input: {
                    text: {
                        text: message,
                        language_code: "en-US"
                    }
                }
            }),
        });

        const data = await response.json();
        return data.queryResult;
    }
    catch(error){
        console.log(error); 
    }
    
}
function infoTypeParser(raw){
    
    const intent = raw.intent.displayName;
    const param = raw.parameters;

    let type = "";
    let i = 0;
    for(;i < intent.length; i+=1){
        const temp = intent.charAt(i);
        if(temp === "_")
            break;
        type += temp;
    }
    return {
        type: type,
        name: intent.slice(i+1),
        meta: Object.values(param),
    }  

}

async function userMessageSubmit(event){
    
    event.preventDefault();
    const messageData = new FormData(chatBox);
    const message = [...messageData.values()][0];
    UIchatWindowInit();
    UIrenderUserMessageBox(message)
    UIrenderResponseEmulator();
    const rawData = await getIntent(message);
    console.log(rawData);
    const documentObject = infoTypeParser(rawData);
    infoHandler(documentObject);
}

function infoHandler(documentObject){

    switch(documentObject.type){
        
        case "DOCS":
            docsGet(documentObject.name);
            break;

        default:
            return null;
            
    }
}

const db = firebase.firestore();
docsInit(db);

chatBox.addEventListener("submit", userMessageSubmit);





