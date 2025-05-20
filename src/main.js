import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import './main.css';
import { docsInit, docsGet, inqrGet } from './docsHandler.js';
import {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponse, renderMessageContentWithParameter} from './uiHandler.js'

const testResponse = {
  "guidelines": [
    "The SOG or Summary of Grades is a school document that shows all completed subjects and final grades. You are required to request an SOG whenever you need to have your prospectus evaluated due to the following reasons:",
    "1. It’s your final trimester;",
    "2. You are applying for SIP/SAIP for your OJT/Internship/Practicum;\n",
    "3. You are a graduating student and need it for your graduation application;\n",
    "4. You are a transferee or a second-degree student;\n",
    "5. You need it for employment, scholarships, and/or any legal matters.\n",
    "The SOG is *not* required for Grades Verification or Completion.",
    "Grades verification or completion** is a process that helps you understand why you received a low, failed, dropped, or INC (Incomplete) grade. Through this process, the Academic Affairs Office may also help resolve or correct your grades.",
    "For example:\n",
    "You received an INC because you might not have presented your permit, lacked requirements/activities, didn’t take the final exam, or depending on the remarks recorded by your professor or instructor.",
    "If you received a \"5\" or \"FAILED\" mark, the records may show the reason—or it may be due to a typographical error or a mismatch between the grade on your portal and the school's digital grade record database (from the old system or backup files).",
    "You will also be given a chance to present proof if you believe you deserve a higher or passing grade.\n",
    "Only the Academic Affairs Office** has the authority to approve and issue grade corrections. Once your professor or instructor has encoded your grade, they can no longer change it themselves."
  ],
  "procedures": [
    "Login at your student portal https://sms.icct.edu.ph/",
    "On the sidebar go the Accounts tab",
    "Click online payment and select \"Summary Of Grades\".",
    "You will get a reference number that you will use on our supported payment services.\n\nGcash",
    "Save/Screenshot the receipt",
    "Send an email to mganda@icct.edu.ph and attach the receipt.",
    "Kindly wait for the response email, typically it takes 2-3 business days. The email will have your appointment date where you can claim your Summary of Grades.",
    "After you receive your appointment date prepare a printed copy of the receipt and claim it on ICCT Main \nCampus at Window 15."
  ],
  "location": ["Window 15"],
  "meta": ["location", "fee", "requirements"],
}

const dialogflowReponse = {
  "queryText": "fee and location for getting sog?",
  "parameters": {
    "asi_meta": [
      "fee",
      "location"
    ]
  },
  "allRequiredParamsPresent": true,
  "fulfillmentMessages": [
    {
      "text": {
        "text": [
          ""
        ]
      }
    }
  ],
  "outputContexts": [
    {
      "name": "projects/virtual-desk-virh/agent/sessions/123456789/contexts/docs_getsummaryofgrades-followup",
      "lifespanCount": 2,
      "parameters": {
        "asi_meta": [
          "fee",
          "location"
        ],
        "asi_meta.original": [
          "fee",
          "location"
        ]
      }
    }
  ],
  "intent": {
    "name": "projects/virtual-desk-virh/agent/intents/5b0d6e76-dc34-409c-9e62-8141420ca948",
    "displayName": "DOCS_getSummaryOfGrades"
  },
  "intentDetectionConfidence": 0.46418867,
  "languageCode": "en"
}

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
    const parameters = Object.values(raw.parameters);
    let type = "";
    let i = 0;
    for(;i < intent.length; i+=1){
        const temp = intent.charAt(i);
        if(temp === "_")
            break;
        type += temp;
    }
    return {
        type,
        name: intent.slice(i+1), //removes identifier from name ex. DOCS_name -> name
        meta: parameters[0],
    }  
}
async function infoHandler(intentData){

    switch(intentData.type){
        
        case "DOCS":{
            const documentObject = await docsGet(intentData.name);
            documentObject.meta = intentData.meta;
            return documentObject;
        }

        case "INQR":{
            const documentObject = await inqrGet(intentData.name);
            documentObject.meta = intentData.meta;
            return documentObject;
        }

        default:
            return null;
        
    }
}

async function userMessageSubmit(event){
    
    event.preventDefault();
    const messageData = new FormData(chatBox);
    const message = [...messageData.values()][0];
    UIchatWindowInit();
    UIrenderUserMessageBox(message)
    const intent = await getIntent(message);
    const intentData = infoTypeParser(intent);
    console.log(intentData);
    const documentObject = await infoHandler(intentData);
    UIrenderResponse(documentObject);
}

const db = firebase.firestore();
docsInit(db);
chatBox.addEventListener("submit", userMessageSubmit);