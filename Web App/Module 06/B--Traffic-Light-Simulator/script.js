const lightEl = document.getElementById("light");
const instruction = document.getElementById("instruction");
const buttons = document.querySelectorAll("[data-signal]");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const signal = btn.dataset.signal;
    // switch is clean when checking one variable against many values
    switch (signal) {
      case "red":
        lightEl.style.background = "red";
        instruction.textContent = " STOP! Do not cross.";
        instruction.style.color = "red";
        break;
      case "yellow":
        lightEl.style.background = "orange";
        instruction.textContent = " Get ready to move.";
        instruction.style.color = "orange";
        break;
      case "green":
        lightEl.style.background = "green";
        instruction.textContent = "✅ GO! It is safe to cross.";
        instruction.style.color = "green";
        break;
    }
  });
});
