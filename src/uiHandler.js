import botAvatar from "./imgs/AiCCT.svg";
import userAvatar from "./imgs/user.svg";
import spinnerImage from "./imgs/spinner.svg";

const main = {};

function createErrorMessage() {
  const message = document.createElement("div");
  message.classList.add("message");

  const error = document.createElement("span");
  error.classList.add("error");
  error.textContent = "Data Fetching Error: ";

  const adviseOne = document.createElement("span");
  adviseOne.textContent = "Try to Reload the page.";

  const adviseTwo = document.createElement("p");
  adviseTwo.textContent = "If error persist please try again later.";

  const apology = document.createElement("p");
  apology.textContent = "Sorry for the incovenience.";

  message.appendChild(error);
  message.appendChild(adviseOne);
  message.appendChild(adviseTwo);
  message.appendChild(apology);

  return message;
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

function UIrenderErrorMessage() {
  main.currentMessageContainer.appendChild(main.errorMessage);
}

function createNonExistingMeta(name) {
  const upperCasedName = name[0].toUpperCase() + name.slice(1);
  return `<div class = message>
        <h3>${upperCasedName}</h3>
        <p>Inapplicable or Unavailable Information</p>
      </div>`;
}

function UIHandlerInit() {
  main.chatWindow = document.querySelector("#chat-window");
  main.defaultGreeting = document.querySelector("#default-greeting");
  main.conversationStart = false;
  main.form = document.querySelector("form");
  main.input = document.querySelector("input");
  main.conversationStart = true;
  main.loadingAnimation = createLoadingAnimation();
  main.errorMessage = createErrorMessage();
}

function UIChatStarted() {
  main.chatWindow.removeChild(main.defaultGreeting);
  main.form.style.transform = "translate(0, 50%)";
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

function modifyResponseObject(responseObject) {
  const responseObj = responseObject;
  const meta = responseObj.meta;
  delete responseObj.meta;

  const metaResponseObject = {};
  meta.forEach((property) => {
    metaResponseObject[property] = responseObj[property];
    if (metaResponseObject[property] === undefined)
      metaResponseObject[property] = createNonExistingMeta(property);

    return null;
  });

  return metaResponseObject;
}

function getOrderNumber(property) {
  switch (property) {
    case "guidelines":
      return 1;
    case "procedures":
      return 2;
    case "location":
      return 3;
    case "fee":
      return 4;
    default:
      return 0;

  }
}

function renderMessageContent(responseObject) {
  const responseObj = responseObject;
  delete responseObj.meta;

  let compiled = "";
  const content = Object.getOwnPropertyNames(responseObj);
  
  content.sort((a, b) => getOrderNumber(a) - getOrderNumber(b));

  for (let i = 0; i < content.length; i++) {
    compiled += responseObj[content[i]];
  }

  main.currentMessageContainer.innerHTML += compiled;
}

function renderSpecificMessageContent(responseObject) {
  const modifiedResponseObject = modifyResponseObject(responseObject);
  renderMessageContent(modifiedResponseObject);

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

  console.log(unshownResponseObject);

  if (Object.keys(unshownResponseObject).length === 0)
    // check if unshown is empty if true dont render button
    return;

  const showButton = document.createElement("button");
  showButton.textContent = "Click to Reveal All Related Information";
  main.currentMessageContainer.appendChild(showButton);

  showButton.addEventListener("click", (e) => {
    /* FIX THIS PART OF THE CODE LATER THIS IS HACKY AND IT WORKS BUT UNSTABLE MAKE SURE TO OPTIMIZE LATER */
    main.currentMessageContainer.removeChild(e.target);
    renderMessageContent(unshownResponseObject);
  });
}

function UIrenderResponseMessageContent(responseObject) {
  if (responseObject.meta === undefined || responseObject.meta.length === 0)
    renderMessageContent(responseObject);
  else renderSpecificMessageContent(responseObject);
}

function UIrenderResponseMessageBox() {
  const messageBox = document.createElement("div");
  const avatarContainer = document.createElement("div");
  const img = document.createElement("img");
  const messageContainer = document.createElement("div");

  messageBox.classList.add("response-message-box");
  avatarContainer.classList.add("avatar-container");
  img.src = botAvatar;
  messageContainer.classList.add("response-message-container");

  avatarContainer.appendChild(img);
  messageBox.appendChild(avatarContainer);
  messageBox.appendChild(messageContainer);
  main.chatWindow.appendChild(messageBox);

  main.currentMessageContainer = messageContainer;
}

function UIstartLoadingAnimation() {
  main.currentMessageContainer.appendChild(main.loadingAnimation);
}

function UIremoveLoadingAnimation() {
  try {
    main.currentMessageContainer.removeChild(main.loadingAnimation);
  } catch (error) {}
}

function UIdisableInput() {
  main.input.value = "";
  main.input.readOnly = true;
}

function UIenableInput() {
  main.input.readOnly = false;
}

export {
  UIHandlerInit,
  UIChatStarted,
  UIrenderUserMessageBox,
  UIrenderResponseMessageBox,
  UIstartLoadingAnimation,
  UIrenderErrorMessage,
  UIrenderResponseMessageContent,
  UIremoveLoadingAnimation,
  UIdisableInput,
  UIenableInput,
};
