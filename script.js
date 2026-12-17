const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const gameLauncher = document.getElementById("game-launcher");
const gameOverlay = document.getElementById("game-overlay");
const gamePlayfield = document.getElementById("game-playfield");
const gameClose = document.getElementById("game-close");
const gameStart = document.getElementById("game-start");
const gameScore = document.getElementById("game-score");
const gameTime = document.getElementById("game-time");
const gameMessage = document.getElementById("game-message");

if (gameLauncher && gameOverlay && gamePlayfield && gameClose && gameStart && gameScore && gameTime && gameMessage) {
  const targetScore = 10;
  const roundDuration = 20;
  const visibleOrbCount = 5;
  let score = 0;
  let secondsRemaining = roundDuration;
  let timerId = null;
  let gameActive = false;

  function clearTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function finishGame(won) {
    gameActive = false;
    clearTimer();
    gamePlayfield.replaceChildren();
    gameMessage.textContent = won
      ? "Nice catch! You collected all 10 orbs."
      : `Time’s up! You caught ${score} of ${targetScore} orbs.`;
    gameStart.disabled = false;
    gameStart.textContent = "Play again";
  }

  function spawnOrb() {
    const orb = document.createElement("button");
    const panelBounds = document.querySelector(".game-panel").getBoundingClientRect();
    const minimumTop = Math.min(Math.max(150, panelBounds.bottom + 18), Math.max(150, window.innerHeight - 80));
    const maximumTop = Math.max(minimumTop, window.innerHeight - 72);
    const maximumLeft = Math.max(16, window.innerWidth - 66);

    orb.className = "game-orb";
    orb.type = "button";
    orb.setAttribute("aria-label", "Catch blue orb");
    orb.style.left = `${16 + Math.random() * Math.max(1, maximumLeft - 16)}px`;
    orb.style.top = `${minimumTop + Math.random() * Math.max(1, maximumTop - minimumTop)}px`;
    orb.style.animationDelay = `${-Math.random() * 2.4}s`;

    orb.addEventListener("click", () => {
      if (!gameActive) {
        return;
      }

      score += 1;
      gameScore.textContent = `${score} / ${targetScore}`;
      orb.remove();

      if (score >= targetScore) {
        finishGame(true);
        return;
      }

      while (gamePlayfield.childElementCount < visibleOrbCount) {
        spawnOrb();
      }
    });

    gamePlayfield.append(orb);
  }

  function startGame() {
    clearTimer();
    gamePlayfield.replaceChildren();
    score = 0;
    secondsRemaining = roundDuration;
    gameActive = true;
    gameScore.textContent = `0 / ${targetScore}`;
    gameTime.textContent = `${secondsRemaining}s`;
    gameMessage.textContent = "Go! Tap the blue orbs as quickly as you can.";
    gameStart.disabled = true;
    gameStart.textContent = "Game in progress";

    for (let index = 0; index < visibleOrbCount; index += 1) {
      spawnOrb();
    }

    timerId = window.setInterval(() => {
      secondsRemaining -= 1;
      gameTime.textContent = `${secondsRemaining}s`;

      if (secondsRemaining <= 0) {
        finishGame(false);
      }
    }, 1000);
  }

  function closeGame() {
    gameActive = false;
    clearTimer();
    gamePlayfield.replaceChildren();
    gameOverlay.hidden = true;
    gameLauncher.hidden = false;
    gameLauncher.setAttribute("aria-expanded", "false");
    gameLauncher.focus();
  }

  gameLauncher.addEventListener("click", () => {
    gameOverlay.hidden = false;
    gameLauncher.hidden = true;
    gameLauncher.setAttribute("aria-expanded", "true");
    gameStart.focus();
  });

  gameClose.addEventListener("click", closeGame);
  gameStart.addEventListener("click", startGame);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !gameOverlay.hidden) {
      closeGame();
    }
  });
}

const ambientTrack = document.querySelector(".ambient-track");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (ambientTrack && !reducedMotion.matches) {
  let scrollFrame = 0;

  function updateAmbientPosition() {
    if (scrollFrame) {
      return;
    }

    scrollFrame = window.requestAnimationFrame(() => {
      const loopWidth = ambientTrack.scrollWidth / 2;
      const scrollOffset = -(Math.max(0, window.scrollY) * 0.22 % loopWidth);
      ambientTrack.style.transform = `translate3d(${scrollOffset}px, 0, 0)`;
      scrollFrame = 0;
    });
  }

  window.addEventListener("scroll", updateAmbientPosition, { passive: true });
  window.addEventListener("resize", updateAmbientPosition, { passive: true });
  updateAmbientPosition();
}
