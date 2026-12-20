const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const topbar = document.querySelector(".topbar");
const navigationLinks = Array.from(document.querySelectorAll(".topbar nav a[href^='#']"));
const pageSections = Array.from(document.querySelectorAll("main > section[id]"));
let scrollFrame = 0;

function updateScrollState() {
  scrollFrame = 0;

  const activationPoint = window.innerHeight * 0.32;
  let currentSectionId = "";

  for (const section of pageSections) {
    if (section.getBoundingClientRect().top > activationPoint) {
      break;
    }

    currentSectionId = section.id;
  }

  if (topbar) {
    topbar.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  for (const link of navigationLinks) {
    if (link.hash === `#${currentSectionId}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function scheduleScrollStateUpdate() {
  if (scrollFrame) {
    return;
  }

  scrollFrame = window.requestAnimationFrame(updateScrollState);
}

window.addEventListener("scroll", scheduleScrollStateUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollStateUpdate, { passive: true });
updateScrollState();
