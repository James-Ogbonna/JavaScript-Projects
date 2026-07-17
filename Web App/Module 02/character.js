const bioInput = document.getElementById("bioInput");
const charCount = document.getElementById("charCount");
const warning = document.getElementById("warning");

// The maximum number of characters allowed
const MAX_CHARS = 100;

bioInput.addEventListener("input", () => {
  const count = bioInput.value.length;
  charCount.textContent = `${count}/${MAX_CHARS}`;

  // Change colour based on how many characters are used
  if (count > MAX_CHARS) {
    charCount.style.color = "red";
    warning.textContent = "Too long! Please shorten your bio.";
  } else if (count === MAX_CHARS) {
    charCount.style.color = "blue";
    warning.textContent = "That's the maximum length!";
  } else if (count > 80) {
    charCount.style.color = "orange";
    warning.textContent = "Getting close to the limit!";
  } else {
    charCount.style.color = "green";
    warning.textContent = "";
  }
});
