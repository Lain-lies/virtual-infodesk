import 'firebase/compat/firestore';
import './main.css';
import {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponseEmulator} from './uiHandler.js'
const chatBox = document.querySelector("form");

async function getIntent(message){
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
    // return data.queryResult.intent.displayName;   
    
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
        docType: type,
        docName: intent.slice(i+1),
        docMeta: Object.values(param),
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
    const docInfo = infoTypeParser(rawData);
    console.log(docInfo);   

}

chatBox.addEventListener("submit", userMessageSubmit);





