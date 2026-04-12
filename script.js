function start() {
    const name = document.getElementById("username").value;

    if (!name) {
        alert("Please enter a username")
        return;
    }

    localStorage.setItem("username", name);

    window.location.href = "main.html";
}

if (window.location.pathname.includes("main.html")) {
    const username = localStorage.getItem("username");

        if (!username) {
            window.location.href = "index.html";
        }
}

let count = 0;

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