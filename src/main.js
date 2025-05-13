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
    return data.queryResult.intent.displayName;   

}

function infoTypeParser(raw){
    
    let type = "";
    for(let i = 0; i < raw.length; i++){
        let temp = raw.charAt(i);
        if(temp === "_")
            break;
        type += temp;
    }
    return type;

}
async function userMessageSubmit(event){
    
    event.preventDefault();
    const messageData = new FormData(chatBox);
    const message = [...messageData.values()][0];
    UIchatWindowInit();
    UIrenderUserMessageBox(message)
    UIrenderResponseEmulator();
    const intent = await getIntent(message);
    console.log(intent);
}

chatBox.addEventListener("submit", userMessageSubmit);





