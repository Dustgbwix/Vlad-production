let commandbox = document.querySelector("#commandbox");
let button = document.querySelector("#command");
let resetButton = document.querySelector("#reset");
let supportButton = document.querySelector("#support");
let gmailButton = document.querySelector("#gmail");
if (gmailButton !== null) {
    gmailButton.addEventListener("click", function() {
        alert("You will be redirected to Gmail. my email is boysmiron@gmail.com");
        window.location.href = "https://mail.google.com/mail/u/0/#inbox";
    });
}
if (resetButton !== null) {
    resetButton.addEventListener("click", function() {
        window.location.href = "basic.html";
    });
}

if (supportButton !== null) {
    supportButton.addEventListener("click", function() {
        window.location.href = "support.html";
    });
}
if (commandbox !== null) {
    commandbox.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {  
            button.click();
        }
    });
}
button.addEventListener("click", function() {
    let command = commandbox.value.toLowerCase();
    if (command === "help") {
        window.location.href = "help.html";
    }
    else if (command === "goal") {
        window.location.href = "goal.html";
    }
    else if (command === "about me") {
        window.location.href = "about.html";
    }
    else if (command === "code languages") {
        window.location.href = "programming.html";
    }
    else if (command === "support") {
        window.location.href = "support.html";
    }
    else if (command === "feedback") {
        window.location.href = "feedback.html";
    }
    else if (command === "games") {
        window.location.href = "games.html";
    }
    else {
        alert("Unknown command!");
    }
});