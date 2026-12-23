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
    titel: "Kiosk POS System",
    soort: "E-commerce & Management • 2025",
    omschrijving: "Een geavanceerd kassasysteem (POS) ontworpen voor winkels en kiosken. Dit project omvat een volledige klant-interface voor bestellingen gekoppeld aan een krachtig admin-panel voor voorraad- en orderbeheer.",
    punten: [
      "Dynamisch product- en categoriebeheer",
      "Real-time orderstatus monitoring",
      "Administratief dashboard met statistieken",
      "Responsieve interface voor tablets en desktop",
      "PDO Prepared statements voor database veiligheid",
    ],
    live: "https://u240787.gluwebsite.nl/kiosk/",
    fotos: ["img/kiosk-1.jpg", "img/kiosk-2.jpg", "img/kiosk-3.jpg"],
  },
  chat: {
    titel: "SA Real-time Chat",
    soort: "Full-stack WebSockets • 2025",
    omschrijving: "Een moderne chat-applicatie die gebruik maakt van WebSockets voor instant messaging. Het platform ondersteunt meerdere kamers en biedt een vloeiende ervaring zonder dat de pagina ververst hoeft te worden.",
    punten: [
      "Low-latency real-time communicatie",
      "Room-based chat architecture",
      "Gebruikersidentificatie en status",
      "Event-driven server architectuur",
      "Modern, donker thema design",
    ],
    live: "https://sa-chat-pi7y.onrender.com/",
    fotos: ["img/sa-chat-1.jpg", "img/sa-chat-2.jpg", "img/sa-chat-3.jpg", "img/sa-chat-4.jpg", "img/sa-chat-5.jpg"],
  },
  festival: {
    titel: "U Festival PWA",
    soort: "Interactive Event App • 2025",
    omschrijving: "Een uitgebreide festival-app voor Utrechtse evenementen. De focus ligt op gebruiksvriendelijkheid en snelheid, met een volledig interactief blokkenschema en meertalige ondersteuning voor internationale bezoekers.",
    punten: [
      "Interactief blokkenschema (drag/scroll)",
      "Persoonlijk programma maker",
      "Meertaligheid (Nederlands & Engels)",
      "Progressive Web App (PWA) mogelijkheden",
      "Geoptimaliseerd voor mobiel gebruik",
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
