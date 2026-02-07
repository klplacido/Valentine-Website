const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

let yesScale = 1;

// Open envelope
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  letter.classList.remove("hidden");
});


// No button prank
noBtn.addEventListener("click", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  yesScale += 0.2;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// Yes button
yesBtn.addEventListener("click", () => {
  message.innerHTML = "Thank you for saying yes 💖 I promise to do better.";
});
