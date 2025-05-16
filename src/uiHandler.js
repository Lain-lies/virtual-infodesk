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
    
export function renderMessageContentWithParameter(responseObject){
    const responseObj = responseObject
    const meta = responseObj.meta;
    delete responseObj.meta;

    const metaResponseObject = {};
    meta.forEach(property => {
        metaResponseObject[property] = responseObj[property];
        if(metaResponseObject[property] === undefined)
            metaResponseObject[property] = ["Information Unavailable or Inapplicable"];
        
        return null;
    });

    return metaResponseObject;
    //compare meta to responseObj -- done
    //then create meta obj array  = [{name: "procedures", exist: true}]; -- done
    //render existing meta -- done
    //rest of properties use renderMessageContentWithoutParameter();
    //add hide button
    // add event listener
}

function renderMessageContentWithoutParameter(responseObject){
    const children = [];
    const responseObj = responseObject;
    delete responseObj.meta; 

    const contentName = Object.getOwnPropertyNames(responseObj);

    for(let i = 0; i < contentName.length; i++)
        contentName[i] = contentName[i].toUpperCase();

    const content = Object.values(responseObj);
    
    for(let i = 0; i < content.length; i++){
    
        const message = document.createElement("div");
        const section = document.createElement("h3");
        const list = document.createElement("ul");

        section.textContent = contentName[i];  

        for(let j = 0; j < content[i].length; j++){
            
            const listItem = document.createElement("li");
            listItem.textContent = content[i][j];
            list.appendChild(listItem);

        }

        message.appendChild(section);
        message.appendChild(list);
        children.push(message);
            
    }
    children.forEach(child => child.classList.add("message"));
    return children;

}

function UIrenderResponse(responseObject){


    const messageBox = document.createElement("div");
    const avatarContainer = document.createElement("div");
    const img = document.createElement("img");
    const messageContainer = document.createElement("div");

    messageBox.classList.add("response-message-box");
    avatarContainer.classList.add("avatar-container");
    img.src = botAvatar;
    messageContainer.classList.add("message-container");

    
    let messageContent = null;
    if(responseObject.meta.length === 0){
        messageContent =  renderMessageContentWithoutParameter(responseObject);
        messageContent.forEach(content => messageContainer.appendChild(content));


    }else{

        messageContent = renderMessageContentWithParameter(responseObject); // returned an object
        const messageContentNodes =  renderMessageContentWithoutParameter(messageContent);
        messageContentNodes.forEach(content => messageContainer.appendChild(content));
        const shownReponse = Object.getOwnPropertyNames(messageContent);
        const temp = Object.getOwnPropertyNames(responseObject);
        const hiddenResponse = temp.filter(property => !shownReponse.includes(property));

        const hiddenReponseObject = {};
        hiddenResponse.forEach(property => {
            hiddenReponseObject[property] = responseObject[property];
            return null;
        });
        const shownResponseNodes = renderMessageContentWithoutParameter(hiddenReponseObject);

        const showButton = document.createElement("button");
        showButton.textContent = "Click for Full Information";
        messageContainer.appendChild(showButton); 

        showButton.addEventListener("click", e => {
            shownResponseNodes.forEach(element => messageContainer.appendChild(element));
            messageContainer.removeChild(e.target);
        });
    
    }

    avatarContainer.appendChild(img);
    messageBox.appendChild(avatarContainer);
    messageBox.appendChild(messageContainer);
    main.chatWindow.appendChild(messageBox);
}

export {UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponse}