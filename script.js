// checks if user has entered a username and sends them to main
function start() {
    const usernameIndex = document.getElementById("username-l").value;

    if (!usernameIndex) {
        alert("Please enter a username")
        return;
    }

    localStorage.setItem("username", usernameIndex);

    window.location.href = "main.html";
}

// Displays username
let count;

window.onload = async function () {
  const usernameMain = localStorage.getItem("username");

  // Sends user back to Login page if no username is stored
  if (window.location.pathname.includes("main.html") && !usernameMain) {
    window.location.href = "index.html";
    return;
  }

  // Displays username in main
  if (usernameMain && document.getElementById("username")) {
    document.getElementById("username").textContent = usernameMain;
  }

  // Only run API on main page
  if (window.location.pathname.includes("main.html")) {
    try {
      const response = await fetch(`https://avc-demo.web.usf.edu/apps/basic-web-api/${usernameMain}`);

      // Set count
      if (response.ok) {
        const data = await response.json(); 
        count = data.score;
      }

      else if (response.status === 404){
        count = 0;
      }

      // Update UI after setting count
      document.getElementById("display").textContent = getFizzBuzzOutput(count);

    } catch (error) {
      console.log("Error fetching score:", error);
    }
  }
};

// Increments Counter
async function increment() {
  count++;

  let output = getFizzBuzzOutput(count);

  document.getElementById("display").textContent = output;

  // Send updated score to API
  try{
    await fetch(`https://avc-demo.web.usf.edu/apps/basic-web-api/${localStorage.getItem("username")}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        score: count
      })
    });
  } catch (error) {
    console.log("Error updating score:", error);
  }
}

// Determine what displays on main page
function getFizzBuzzOutput(num) {
  if (num === 0) {
    return 0;
  }

  if (num % 3 === 0 && num % 5 === 0) {
    return "FizzBuzz";
  } else if (num % 3 === 0) {
    return "Fizz";
  } else if (num % 5 === 0) {
    return "Buzz";
  } else {
    return num;
  }
}