// checks if user has entered a username and sends them to main
function start() {
    const username = document.getElementById("username").value;

    if (!username) {
        alert("Please enter a username")
        return;
    }

    localStorage.setItem("username", username);

    window.location.href = "main.html";
}

// Sends user back to Login page if no username is stored
if (window.location.pathname.includes("main.html")) {
    const username = localStorage.getItem("username");

        if (!username) {
            window.location.href = "index.html";
        }
}

let count = 0;

// Increments FizzBuzz
function increment() {
  count++;

  let output = count;

  if (count % 3 === 0 && count % 5 === 0) {
    output = "FizzBuzz";
  } else if (count % 3 === 0) {
    output = "Fizz";
  } else if (count % 5 === 0) {
    output = "Buzz";
  }

  document.getElementById("display").textContent = output;
}