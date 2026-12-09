const infoPlace = document.querySelector("#info");
const params = new URLSearchParams(window.location.search);

infoPlace.textContent =
    `\r\n Name: ${params.get('full')}\r\n\r\n` +
    `Email: ${params.get('email')}\r\n\r\n` +
    `Subject: ${params.get('subject')}\r\n\r\n` +
    `Message: ${params.get('description')}\r\n\r\n`;

// OLD METHOD WITH LOCAL STORAGE
// const submitButton = document.querySelector("#submit-button")

// function displayInfo() {
//     const fullName = localStorage.getItem("fullName");
//     const email = localStorage.getItem("email");
//     const subject = localStorage.getItem("subject");
//     const message = localStorage.getItem("message");
//     infoPlace.innerHTML =
//         `<br>Full Name: ${fullName} <br><br>
//     Email: ${email} <br><br>
//     Subject: ${subject} <br><br>
//     Message: ${message} <br><br>`
// }

// if (submitButton != null) {
//     submitButton.addEventListener("click", () => {
//         saveInfo();
//     });
// }

// function saveInfo() {
//     localStorage.setItem("fullName", document.querySelector("#name-input").value);
//     localStorage.setItem("email", document.querySelector("#email-input").value);
//     localStorage.setItem("subject", document.querySelector("#subject").value);
//     localStorage.setItem("message", document.querySelector("#description").value);
// }

// if (infoPlace != null) {
//     displayInfo();
// }
