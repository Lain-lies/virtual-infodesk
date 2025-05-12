
import './main.css';

import botAvatar from './imgs/AiCCT.svg';
import userAvatar from './imgs/user.svg';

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
    const avatarContainer = document.createElement("div");
    const img = document.createElement("img");
    const messageContainer = document.createElement("p");

    messageBox.classList.add("response-message-box");
    avatarContainer.classList.add("avatar-container");
    img.src = botAvatar;
    messageContainer.classList.add("message-container");
    messageContainer.textContent = "This is a sample response from dialogflow. This is for strictly for testing only and is subject to change in the future. Thank you so much for understanding and good luck on the development";

    messageBox.appendChild(avatarContainer);
    avatarContainer.appendChild(img)
    messageBox.appendChild(messageContainer);
    chatWindow.appendChild(messageBox);
}

function renderUserMessageBox(message){
    const messageBox = document.createElement("div");
    const avatarContainer = document.createElement("div");
    const img = document.createElement("img");
    const messageContainer = document.createElement("p");


    messageBox.classList.add("user-message-box");
    messageContainer.classList.add("message-container");
    messageContainer.textContent = message;
    avatarContainer.classList.add("avatar-container");
    img.src = userAvatar;

    messageBox.appendChild(messageContainer);
    messageBox.appendChild(avatarContainer);
    avatarContainer.appendChild(img)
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