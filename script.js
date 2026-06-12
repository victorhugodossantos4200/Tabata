const music = document.getElementById("bgMusic");
let musicStarted = false;

function goToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });


  if (!musicStarted) {
    music.volume = 0.4;
    music.play();
    musicStarted = true;
  }
}


function openLetter() {
  document.querySelector(".envelope").style.display = "none";
  document.getElementById("letter").classList.remove("hidden");
  confettiHearts();
}

const compliments = [
  "Você é mais linda do que a mérida, devia ser vc naquele filme, vc tem mt mais personalidade!!",
  "Seu sorriso me fascina!",
  "Vc é estilosa, foi uma das primeiras coisas que reparei",
  "Você é incrivel e seu cabelo reflete mt quem vc é!",
  "Batatinha n é só um apelido. É um título que eu te dei, vai ficar marcado kk",
  "Você é o motivo desse site existir, então já ganhou pontos infinitos.",
  "Você tem jeitinho só seu, com suas fts em momentos aleatórios, serio, sou apaixonado"
];

function newCompliment() {
  const el = document.getElementById("compliment");
  const random = compliments[Math.floor(Math.random() * compliments.length)];
  el.style.opacity = 0;
  setTimeout(() => {
    el.textContent = random;
    el.style.opacity = 1;
  }, 180);
  miniHearts();
}

function miniHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["❤️", "🌷", "✨", "🥔"][Math.floor(Math.random() * 4)];
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = (18 + Math.random() * 18) + "px";
    heart.style.zIndex = 9999;
    heart.style.pointerEvents = "none";
    heart.style.animation = `rise ${2 + Math.random() * 2}s linear forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4200);
  }
}

function confettiHearts() {
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("span");
    piece.textContent = ["❤️", "🧡", "🌸", "🌷", "✨", "🥔"][Math.floor(Math.random() * 6)];
    piece.style.position = "fixed";
    piece.style.left = Math.random() * window.innerWidth + "px";
    piece.style.top = "-30px";
    piece.style.fontSize = (16 + Math.random() * 22) + "px";
    piece.style.zIndex = 9999;
    piece.style.pointerEvents = "none";
    piece.style.animation = `fall ${3 + Math.random() * 3}s linear forwards`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
}

const style = document.createElement("style");
style.textContent = `
@keyframes rise {
  from { transform: translateY(0) rotate(0deg); opacity: 1; }
  to { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
}
@keyframes fall {
  from { transform: translateY(0) rotate(0deg); opacity: 1; }
  to { transform: translateY(105vh) rotate(720deg); opacity: 0; }
}`;
document.head.appendChild(style);

const cursorHeart = document.querySelector(".cursor-heart");
document.addEventListener("mousemove", (e) => {
  cursorHeart.style.left = e.clientX - 9 + "px";
  cursorHeart.style.top = e.clientY - 9 + "px";
});

document.addEventListener("click", (e) => {
  const pop = document.createElement("span");
  pop.textContent = "❤️";
  pop.style.position = "fixed";
  pop.style.left = e.clientX + "px";
  pop.style.top = e.clientY + "px";
  pop.style.zIndex = 9999;
  pop.style.pointerEvents = "none";
  pop.style.animation = "clickPop .8s ease forwards";
  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 800);
});

const popStyle = document.createElement("style");
popStyle.textContent = `
@keyframes clickPop {
  from { transform: translate(-50%, -50%) scale(.5); opacity: 1; }
  to { transform: translate(-50%, -110px) scale(1.7); opacity: 0; }
}`;
document.head.appendChild(popStyle);
