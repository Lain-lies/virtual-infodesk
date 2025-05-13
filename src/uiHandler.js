import botAvatar from './imgs/AiCCT.svg';
import userAvatar from './imgs/user.svg';

const main = {
    chatWindow: document.querySelector("#chat-window"),
    defaultGreeting: document.querySelector("#default-greeting"),
    conversationStart: false,

}

function UIchatWindowInit(){
    if(main.conversationStart) return;
    main.chatWindow.removeChild(main.defaultGreeting); 
    main.chatWindow.style.paddingBottom = "50px";
    main.chatWindow.style.minHeight = "200px";
    main.conversationStart = true;
}

function UIrenderUserMessageBox(message){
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
    main.chatWindow.appendChild(messageBox);

}


function UIrenderResponseEmulator(){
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
    main.chatWindow.appendChild(messageBox);
}

export {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponseEmulator}