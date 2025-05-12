
import './main.css';
console.log("from main");

const chatBox = document.querySelector("form");
const chatWindow = document.querySelector("#chat-window");
const defaultGreeting = document.querySelector("#default-greeting");
let conversationStart = false;

chatBox.addEventListener("submit", userMessageSubmit);

function userMessageSubmit(event){
    
    event.preventDefault();
    const messageData = new FormData(chatBox);
    const message = [...messageData.values()][0];
    console.log(message);
    chatWindowInit();
    renderUserMessageBox(message)
    renderResponseEmulator();
}

function renderResponseEmulator(){
    const messageBox = document.createElement("div");
    messageBox.textContent = "from reponse emulator from reponse emulator from reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulatorfrom reponse emulator";
    messageBox.classList.add("response-message-box");
    chatWindow.appendChild(messageBox);
}

function renderUserMessageBox(message){
    const messageBox = document.createElement("div");
    messageBox.textContent = message;
    messageBox.classList.add("user-message-box");
    chatWindow.appendChild(messageBox);
}

function chatWindowInit(){
    if(conversationStart) return;
    chatWindow.removeChild(defaultGreeting); 
    chatWindow.style.paddingBottom = "50px";
    chatWindow.style.minHeight = "200px";
    conversationStart = true;

}


console.log(defaultGreeting);
console.log(chatWindow);
console.log(chatBox);