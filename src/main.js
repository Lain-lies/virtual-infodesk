
import './main.css';
import {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponseEmulator} from './uiHandler.js'

console.log("from main");

const chatBox = document.querySelector("form");
chatBox.addEventListener("submit", userMessageSubmit);

function userMessageSubmit(event){
    
    event.preventDefault();
    const messageData = new FormData(chatBox);
    const message = [...messageData.values()][0];
    UIchatWindowInit();
    UIrenderUserMessageBox(message)
    UIrenderResponseEmulator();
}
