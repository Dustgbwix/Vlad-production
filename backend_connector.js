const feedsummit = document.querySelector("#feedsummit");
const feedbox = document.querySelector("#feedbox");
const text = document.querySelector("#text");
feedsummit.addEventListener("click", function() {
    fetch("/feedback", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: feedbox.value
        })
    })
    .then(function(response) {
        return response.text();
    })
    .then(function(data) {
        text.textContent = data;

        setTimeout(function() {
            text.textContent = "";
        }, 1000);
    });
});