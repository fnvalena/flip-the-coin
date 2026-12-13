const coin = document.getElementById("coin");
const shadow = document.getElementById("shadow");
const result = document.getElementById("result");
const randomBtn = document.getElementById("randomBtn");

let isFlipping = false;
let currentSide = "heads";

function flipCoin() {
  if (isFlipping) return;
  isFlipping = true;
  randomBtn.disabled = true;

  const side = Math.random() < 0.5 ? "heads" : "tails";

  // La animación parte desde la cara que se ve ahora
  coin.style.setProperty("--from", currentSide === "tails" ? "180deg" : "0deg");
  coin.classList.remove("show-tails", "flip-to-heads", "flip-to-tails");
  shadow.classList.remove("jump");
  void coin.offsetWidth; // reinicia la animación

  coin.classList.add(side === "heads" ? "flip-to-heads" : "flip-to-tails");
  shadow.classList.add("jump");
  result.classList.add("hidden");

  coin.addEventListener(
    "animationend",
    () => {
      coin.classList.remove("flip-to-heads", "flip-to-tails");
      if (side === "tails") coin.classList.add("show-tails");
      shadow.classList.remove("jump");

      currentSide = side;
      result.textContent = side === "heads" ? "Heads" : "Tails";
      result.classList.remove("hidden");

      isFlipping = false;
      randomBtn.disabled = false;
    },
    { once: true }
  );
}

coin.addEventListener("click", flipCoin);
randomBtn.addEventListener("click", flipCoin);
