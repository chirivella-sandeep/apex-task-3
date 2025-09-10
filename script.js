// Quiz functionality
function checkAnswer(answer) {
  const result = document.getElementById("result");
  if (answer === 4) {
    result.textContent = "✅ Correct!";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Wrong, try again.";
    result.style.color = "red";
  }
}

// Fetch API example
document.getElementById("fetchJoke").addEventListener("click", () => {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      document.getElementById("joke").textContent = data.setup + " - " + data.punchline;
    })
    .catch(error => {
      document.getElementById("joke").textContent = "Error fetching joke.";
      console.error(error);
    });
});
