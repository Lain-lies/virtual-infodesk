import botAvatar from "./imgs/AiCCT.svg";
import userAvatar from "./imgs/user.svg";

const main = {
  chatWindow: document.querySelector("#chat-window"),
  defaultGreeting: document.querySelector("#default-greeting"),
  conversationStart: false,
};

function UIchatWindowInit() {
  if (main.conversationStart) return;
  main.chatWindow.removeChild(main.defaultGreeting);
  main.chatWindow.style.paddingBottom = "50px";
  main.chatWindow.style.minHeight = "200px";
  main.conversationStart = true;
}

function UIrenderUserMessageBox(message) {
  const messageBox = document.createElement("div");
  const avatarContainer = document.createElement("div");
  const img = document.createElement("img");
  const messageContainer = document.createElement("p");

  messageBox.classList.add("user-message-box");
  messageContainer.classList.add("user-message-container");
  messageContainer.textContent = message;
  avatarContainer.classList.add("avatar-container");
  img.src = userAvatar;

  messageBox.appendChild(messageContainer);
  messageBox.appendChild(avatarContainer);
  avatarContainer.appendChild(img);
  main.chatWindow.appendChild(messageBox);
}

export function modifyResponseObject(responseObject) {
  const responseObj = responseObject;
  const meta = responseObj.meta;
  delete responseObj.meta;

  const metaResponseObject = {};
  meta.forEach((property) => {
    metaResponseObject[property] = responseObj[property];
    if (metaResponseObject[property] === undefined)
      metaResponseObject[property] = [
        "Information Unavailable or Inapplicable",
      ];

    return null;
  });

  return metaResponseObject;
  //compare meta to responseObj -- done
  //then create meta obj array  = [{name: "procedures", exist: true}]; -- done
  //render existing meta -- done
  //rest of properties use renderMessageContent();
  //add hide button
  // add event listener
}

function renderMessageContent(responseObject, parent) {
  const children = [];
  const responseObj = responseObject;
  delete responseObj.meta;

  const contentName = Object.getOwnPropertyNames(responseObj);

  for (let i = 0; i < contentName.length; i++)
    contentName[i] = contentName[i].toUpperCase();

  const content = Object.values(responseObj);

  for (let i = 0; i < content.length; i++) {
    const message = document.createElement("div");
    const section = document.createElement("h3");
    const list = document.createElement("ul");

    section.textContent = contentName[i];

    for (let j = 0; j < content[i].length; j++) {
      const listItem = document.createElement("li");
      listItem.textContent = content[i][j];
      list.appendChild(listItem);
    }

    message.appendChild(section);
    message.appendChild(list);
    children.push(message);
  }
  children.forEach((child) => {
    child.classList.add("message");
    parent.appendChild(child);
  });
}

function renderSpecificMessageContent(responseObject, parent) {
  const modifiedResponseObject = modifyResponseObject(responseObject);
  renderMessageContent(modifiedResponseObject, parent);

  const shownMessageContentNames = Object.getOwnPropertyNames(
    modifiedResponseObject,
  );

  const responseObjectPropertyNames =
    Object.getOwnPropertyNames(responseObject);

  const unshownMessageContentNames = responseObjectPropertyNames.filter(
    (name) => !shownMessageContentNames.includes(name),
  );

  const unshownResponseObject = {};

  unshownMessageContentNames.forEach(
    (name) => (unshownResponseObject[name] = responseObject[name]),
  );

  const showButton = document.createElement("button");
  showButton.textContent = "Click to Reveal All Related Information";
  parent.appendChild(showButton);

  showButton.addEventListener("click", (e) => {
    renderMessageContent(unshownResponseObject, parent);
    parent.removeChild(e.target);
  });
}

function UIrenderResponse(responseObject) {
  const messageBox = document.createElement("div");
  const avatarContainer = document.createElement("div");
  const img = document.createElement("img");
  const messageContainer = document.createElement("div");

  messageBox.classList.add("response-message-box");
  avatarContainer.classList.add("avatar-container");
  img.src = botAvatar;
  messageContainer.classList.add("response-message-container");

  responseObject.meta.length === 0
    ? renderMessageContent(responseObject, messageContainer)
    : renderSpecificMessageContent(responseObject, messageContainer);

  avatarContainer.appendChild(img);
  messageBox.appendChild(avatarContainer);
  messageBox.appendChild(messageContainer);
  main.chatWindow.appendChild(messageBox);
}

export { UIchatWindowInit, UIrenderUserMessageBox, UIrenderResponse };
