// Dit bestand werkt op elke pagina: het menu en de animaties

// Laat CSS weten dat JavaScript werkt (nodig voor de animaties)
document.documentElement.classList.add("js");

// ==================== 1. MENU ====================
const menu = document.querySelector(".menu");
const menuKnop = document.querySelector(".menu-knop");
const menuLinks = document.querySelectorAll(".menu nav a");

// Op de telefoon: menu open of dicht
function zetMenu(open) {
  menu.classList.toggle("open", open);
  menuKnop.setAttribute("aria-expanded", open);
}

menuKnop.addEventListener("click", () => {
  zetMenu(!menu.classList.contains("open"));
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => zetMenu(false));
});

// Bij scrollen wordt het menu kleiner
function bijScrollen() {
  menu.classList.toggle("gescrold", window.scrollY > 20);
}

window.addEventListener("scroll", bijScrollen);
bijScrollen();

// ==================== 2. ANIMATIES BIJ SCROLLEN ====================
// De browser zegt wanneer een onderdeel in beeld komt
const kijker = new IntersectionObserver(
  (onderdelen) => {
    onderdelen.forEach((onderdeel) => {
      if (onderdeel.isIntersecting) {
        onderdeel.target.classList.add("in-beeld");
        kijker.unobserve(onderdeel.target); // één keer is genoeg
      }
    });
  },
  { rootMargin: "-100px 0px" }
);

document.querySelectorAll(".sectie, .project").forEach((onderdeel) => {
  kijker.observe(onderdeel);
});
