const greetBtn = document.getElementById("greetBtn");
const message = document.getElementById("message");
const nameInput = document.getElementById("nameInput");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value;
  if (name.trim() === "") {
    message.textContent = "Please enter your name.";
    message.style.color = "red";
  } else {
    message.textContent = `Hello, ${name}. Welcome to JavaScript!`;
    message.style.color = "green";
  }
});
