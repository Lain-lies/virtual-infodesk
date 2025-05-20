import botAvatar from "./imgs/AiCCT.svg";
import userAvatar from "./imgs/user.svg";
import spinnerImage from "./imgs/spinner.svg";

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
  main.loadingAnimation = createLoadingAnimation();
}

function createLoadingAnimation() {
  const message = document.createElement("div");
  message.classList.add("message");

  const spinner = document.createElement("img");
  spinner.classList.add("spinner");
  spinner.alt = "Loading...";
  spinner.src = spinnerImage;

  message.appendChild(spinner);

  return message;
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
}

function renderMessageContent(responseObject, parent) {
  const parentLocal = parent;
  const responseObj = responseObject;
  delete responseObj.meta;

  let compiled = "";
  const content = Object.values(responseObj);

  for (let i = 0; i < content.length; i++) {
    compiled += content[i];
  }

  parentLocal.innerHTML += compiled;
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

  unshownMessageContentNames.forEach((name) => {
    unshownResponseObject[name] = responseObject[name];
    return null;
  });

  const showButton = document.createElement("button");
  showButton.textContent = "Click to Reveal All Related Information";
  parent.appendChild(showButton);

  showButton.addEventListener("click", (e) => {
    /* FIX THIS PART OF THE CODE LATER THIS IS HACKY AND IT WORKS BUT UNSTABLE MAKE SURE TO OPTIMIZE LATER */
    parent.removeChild(e.target);
    renderMessageContent(unshownResponseObject, parent);
  });
}

function UIrenderResponseMessageContent(responseObject, parent) {
  if (responseObject.meta.length === 0)
    renderMessageContent(responseObject, messageContainer);
  else renderSpecificMessageContent(responseObject, messageContainer);
}

function UIrenderResponseMessageBox(responseObject) {
  const messageBox = document.createElement("div");
  const avatarContainer = document.createElement("div");
  const img = document.createElement("img");
  const messageContainer = document.createElement("div");

  messageBox.classList.add("response-message-box");
  avatarContainer.classList.add("avatar-container");
  img.src = botAvatar;
  messageContainer.classList.add("response-message-container");

  messageContainer.appendChild(main.loadingAnimation);
  avatarContainer.appendChild(img);
  messageBox.appendChild(avatarContainer);
  messageBox.appendChild(messageContainer);
  main.chatWindow.appendChild(messageBox);

  return messageContainer;
}

function removeLoadingAnimation(parent) {
  parent.removeChild(main.loadingAnimation);
}

export {
  UIchatWindowInit,
  UIrenderUserMessageBox,
  UIrenderResponseMessageBox,
  UIrenderResponseMessageContent,
};
