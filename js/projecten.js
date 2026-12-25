// Klik op een foto: je ziet hem groot op dezelfde pagina
const groot = document.querySelector(".groot");

document.querySelectorAll(".project-fotos a").forEach((link) => {
  link.addEventListener("click", (klik) => {
    klik.preventDefault(); // niet naar een nieuwe pagina gaan
    groot.querySelector("img").src = link.href;
    groot.showModal();
  });
});

// Nog een keer klikken (op het kruisje of ernaast) sluit de foto
groot.addEventListener("click", () => groot.close());
