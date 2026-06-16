const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const countdown = document.getElementById("countdown");
const chaos = document.getElementById("chaos");
const cracks = document.getElementById("cracks");
const boom = document.getElementById("boom");

const texts = [
  "JAVA HAR ØDELAGT MIT LIV",
  "DATABASE CONNECTER IKKE",
  "HVORFOR VIRKER DET PÅ HANS PC?",
  "EKSAMEN OM 12 TIMER",
  "BEGIN COMMIT ROLLBACK 😭",
  "JEG FORSTÅR IKKE CLIENT SERVER"
];

startBtn.addEventListener("click", () => {
  startScreen.style.display = "none";
  countdown.style.display = "flex";

  let number = 3;
  countdown.textContent = number;

  const timer = setInterval(() => {
    number--;
    countdown.textContent = number;

    if (number === 0) {
      clearInterval(timer);
      countdown.textContent = "💀";

      setTimeout(() => {
        countdown.style.display = "none";
        startChaos();
      }, 800);
    }
  }, 1000);
});

function startChaos() {
  chaos.style.display = "block";

  document.body.style.animation = "shake 0.1s infinite";

  setInterval(createNote, 900);

  setTimeout(() => {
    cracks.style.display = "block";
    boom.play();
  }, 3500);

  setTimeout(() => {
    document.getElementById("mainText").textContent =
      "JEG HAR FORKLARET MVC TIL MIN BRØDRISTER";
  }, 5000);
}

function createNote() {
  const note = document.createElement("div");
  note.className = "note";
  note.textContent = texts[Math.floor(Math.random() * texts.length)];

  note.style.left = Math.random() * (window.innerWidth - 300) + "px";
  note.style.top = Math.random() * window.innerHeight + "px";

  document.body.appendChild(note);

  setTimeout(() => {
    note.remove();
  }, 2500);
}
