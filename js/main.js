// Laat CSS weten dat JavaScript werkt (nodig voor de animaties)
document.documentElement.classList.add("js");

// ==================== 1. MENU ====================
const menu = document.querySelector(".menu");
const menuKnop = document.querySelector(".menu-knop");
const menuLinks = document.querySelectorAll(".menu nav a");
const secties = document.querySelectorAll("main section");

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

// Bij scrollen: menu kleiner maken en de juiste link goud maken
function bijScrollen() {
  menu.classList.toggle("gescrold", window.scrollY > 20);

  let huidige = "home";
  secties.forEach((sectie) => {
    if (sectie.offsetTop <= window.scrollY + 100) {
      huidige = sectie.id;
    }
  });

  menuLinks.forEach((link) => {
    link.classList.toggle("actief", link.hash === "#" + huidige);
  });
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

// ==================== 3. PROJECTEN ====================
// De info die in de pop-up komt te staan
const projecten = {
  kiosk: {
    titel: "Kiosk Happy Herbivore",
    soort: "Bestelzuil",
    wanneer: "24 februari – 11 maart 2026",
    gemaakt: "Samen met Walid",
    voorWie: "Gasten van een vegetarisch restaurant",
    omschrijving: "Een bestelzuil voor het restaurant Happy Herbivore. Je kiest zelf je eten op het scherm en rekent je bestelling af. Is je bestelling gelukt? Dan krijg je een bonnetje met je nummer en wat je hebt besteld.",
    punten: [
      "Kiezen tussen hier eten en meenemen",
      "Producten bekijken per categorie",
      "Een winkelmand waarin je het aantal kunt aanpassen",
      "Een bonnetje met je nummer en je bestelling",
      "Bestellingen worden opgeslagen in een database",
      "In het Nederlands en Engels",
    ],
    live: "https://u240787.gluwebsite.nl/kiosk/",
    fotos: ["img/kiosk-1.jpg", "img/kiosk-2.jpg", "img/kiosk-3.jpg"],
  },
  chat: {
    titel: "SA Chat",
    soort: "Chat-app",
    wanneer: "24 maart – 17 april 2026",
    gemaakt: "Alleen",
    voorWie: "Mensen die online met elkaar willen praten",
    omschrijving: "Een chat-app in je browser. Stuur je een bericht, dan ziet de ander het meteen. Je hoeft de pagina niet opnieuw te laden.",
    punten: [
      "Privéberichten sturen naar iemand die online is",
      "Een lijst met wie er online is",
      "Kiezen uit vier kleurthema's",
      "De letters groter of kleiner maken",
    ],
    live: "https://sa-chat-pi7y.onrender.com/",
    fotos: ["img/sa-chat-1.jpg", "img/sa-chat-2.jpg", "img/sa-chat-3.jpg", "img/sa-chat-4.jpg", "img/sa-chat-5.jpg"],
  },
  festival: {
    titel: "U Festival",
    soort: "Festival-app",
    wanneer: "9 mei – 7 juni 2026",
    gemaakt: "Alleen",
    voorWie: "Bezoekers van een festival in Utrecht",
    omschrijving: "Een app voor bezoekers van een festival in Utrecht. Je ziet wie er optreedt, hoe laat en waar. Het is een website die je ook als app op je telefoon kunt zetten.",
    punten: [
      "Een programma met alle artiesten en tijden",
      "Je favoriete artiesten bewaren",
      "Een plattegrond waarop je kunt inzoomen",
      "Een lichte en een donkere versie",
      "In het Nederlands en Engels",
    ],
    live: "https://ufestival-rpa4.onrender.com/",
    fotos: ["img/u-festival-1.jpg", "img/u-festival-2.jpg", "img/u-festival-3.jpg", "img/u-festival-4.jpg"],
  },
};

// ==================== 4. POP-UP ====================
const popup = document.querySelector(".popup");
const popupFoto = document.querySelector("#popup-foto");
const diaKnop = document.querySelector(".dia-knop");
const diaBediening = document.querySelector(".dia-bediening");

let project = projecten.kiosk; // het project dat nu open is
let fotoNummer = 0;            // welke foto je ziet (0 is de eerste)
let timer = null;              // loopt alleen tijdens de diavoorstelling

function toonFoto(nummer) {
  const aantal = project.fotos.length;
  fotoNummer = (nummer + aantal) % aantal; // na de laatste foto weer de eerste

  popupFoto.src = project.fotos[fotoNummer];
  popupFoto.alt = project.titel;

  const tekst = fotoNummer + 1 + " / " + aantal;
  document.querySelector(".teller").textContent = tekst;
  document.querySelector(".teller-klein").textContent = tekst;
}

function zetDiavoorstelling(aan) {
  clearInterval(timer);
  if (aan) {
    timer = setInterval(() => toonFoto(fotoNummer + 1), 3000); // elke 3 seconden
  }
  diaKnop.classList.toggle("aan", aan);
  diaKnop.textContent = aan ? "Stop diavoorstelling" : "Start diavoorstelling";
  diaBediening.hidden = !aan;
}

function openPopup(naam) {
  project = projecten[naam];

  document.querySelector("#popup-titel").textContent = project.titel;
  document.querySelector("#popup-soort").textContent = project.soort;
  document.querySelector("#popup-wanneer").textContent = project.wanneer;
  document.querySelector("#popup-gemaakt").textContent = project.gemaakt;
  document.querySelector("#popup-voorwie").textContent = project.voorWie;
  document.querySelector("#popup-omschrijving").textContent = project.omschrijving;
  document.querySelector("#popup-live").href = project.live;

  const lijst = document.querySelector("#popup-punten");
  lijst.innerHTML = "";
  project.punten.forEach((punt) => {
    const li = document.createElement("li");
    li.textContent = punt;
    lijst.append(li);
  });

  toonFoto(0);
  zetDiavoorstelling(false);
  popup.showModal();
}

// Klik op een projectfoto: open de pop-up
document.querySelectorAll(".project-foto").forEach((knop) => {
  knop.addEventListener("click", () => openPopup(knop.dataset.project));
});

// Grote pijlen op de foto: andere foto, en de diavoorstelling stopt
document.querySelectorAll(".pijl").forEach((pijl) => {
  pijl.addEventListener("click", () => {
    zetDiavoorstelling(false);
    toonFoto(fotoNummer + Number(pijl.dataset.stap));
  });
});

// Kleine pijlen naast de knop: andere foto, de diavoorstelling loopt door
diaBediening.querySelectorAll("button").forEach((pijl) => {
  pijl.addEventListener("click", () => toonFoto(fotoNummer + Number(pijl.dataset.stap)));
});

diaKnop.addEventListener("click", () => {
  toonFoto(0);
  zetDiavoorstelling(diaBediening.hidden); // staat hij uit, dan gaat hij aan
});

// Sluiten: met het kruisje, naast de pop-up klikken of Escape
document.querySelector(".popup-sluiten").addEventListener("click", () => popup.close());

popup.addEventListener("click", (klik) => {
  if (klik.target === popup) {
    popup.close();
  }
});

popup.addEventListener("close", () => zetDiavoorstelling(false));
