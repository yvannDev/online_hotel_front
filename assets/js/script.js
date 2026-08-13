
// Ajout de vérifications pour éviter les erreurs si les éléments DOM sont manquants
const as = document.querySelectorAll(".nav-not-elements") || [];
const cards = document.querySelectorAll(".car-width") || [];
const spans = document.querySelectorAll("span") || [];
const btn_close = document.querySelector(".close");

const active = (c) => {
  cards[c].classList.add("ac");
};

as.forEach((a, i) => {
  a.addEventListener("click", () => {
    active(i);    
  });
});

spans.forEach((s) => {
  s.addEventListener("click", () => {
    cards.forEach((card) => {
      card.classList.remove("ac");
    });
  });
});

// js for infos reservation

// Ajout de vérifications avant d'ajouter des écouteurs d'événements
// Ajout d'une vérification pour éviter l'erreur si btn_info est manquant
const btn_info = document.querySelector(".btn-my-profil");
const information = document.querySelector(".infos");
if (btn_info) {
  btn_info.addEventListener("click", () => {
    information.classList.add("accc");
  });
} else {
  console.warn(
    "L'élément avec la classe .btn-my-profil est introuvable dans le DOM."
  );
}

if (btn_close && information) {
  btn_close.addEventListener("click", () => {
    information.classList.remove("accc");
  });
}

// list-bookings
const close2 = document.querySelector(".close2");
const list = document.querySelector(".list-bookings");
const btnlist = document.querySelector(".btn-list");
// Vérification avant d'attacher les événements pour éviter les erreurs
if (btnlist) {
  btnlist.addEventListener("click", () => {
    if (list) {
      list.classList.add("enable");
    } else {
      console.warn("L'élément avec la classe .list-bookings est introuvable.");
    }
  });
} else {
  console.warn("L'élément avec la classe .btn-list est introuvable.");
}

if (close2) {
  close2.addEventListener("click", () => {
    if (list) {
      list.classList.remove("enable");
    } else {
      console.warn("L'élément avec la classe .list-bookings est introuvable.");
    }
  });
} else {
  console.warn("L'élément avec la classe .close2 est introuvable.");
}

// js for scroll beach

const beachContainer = document.querySelector(".beach-navigation");
const btnRightBeach = document.querySelector(".ri-arrow-right-s-line");
const btnLeftBeach = document.querySelector(".ri-arrow-left-s-line");

// Vérification avant d'attacher les événements pour éviter les erreurs
if (btnRightBeach) {
  btnRightBeach.addEventListener("click", () => {
    if (beachContainer) {
      beachContainer.scrollLeft += innerWidth;
    } else {
      console.warn(
        "L'élément avec la classe .beach-navigation est introuvable."
      );
    }
  });
} else {
  console.warn(
    "L'élément avec la classe .ri-arrow-right-s-line est introuvable."
  );
}

if (btnLeftBeach) {
  btnLeftBeach.addEventListener("click", () => {
    if (beachContainer) {
      beachContainer.scrollLeft -= innerWidth;
    } else {
      console.warn(
        "L'élément avec la classe .beach-navigation est introuvable."
      );
    }
  });
} else {
  console.warn(
    "L'élément avec la classe .ri-arrow-left-s-line est introuvable."
  );
}

// js for slider suite-rooms

const imgSuite = document.querySelectorAll(".img-suite") || [];
const navBtn = document.querySelectorAll(".nav") || [];

function cardSuiteNav(suite) {
  // move class active from all images and buttons
  imgSuite.forEach((img) => img.classList.remove("suite-active"));
  navBtn.forEach((btn) => btn.classList.remove("suite-active"));

  // add class active to the selected image and button
  if (imgSuite[suite]) imgSuite[suite].classList.add("suite-active");
  if (navBtn[suite]) navBtn[suite].classList.add("suite-active");
}

navBtn.forEach((nb, i) => {
  nb.addEventListener("click", () => {
    cardSuiteNav(i);
  });
});

// js fo rmy dashboard
// ce programme ne fonctionne pas dans tous les pages raison pour la quelle je le partage dans tous les fichiers js

const dashboardBurger = document.getElementById("dashboardBurger");
const dashboardSidebar = document.getElementById("dashboardSidebar");
const dashboardOverlay = document.getElementById("dashboardOverlay");

// Ajout de logs pour diagnostiquer le problème
console.log("dashboardBurger:", dashboardBurger);
console.log("dashboardSidebar:", dashboardSidebar);
console.log("dashboardOverlay:", dashboardOverlay);

if (dashboardBurger && dashboardSidebar && dashboardOverlay) {
  console.log(
    "Tous les éléments nécessaires pour le tableau de bord sont présents."
  );
} else {
  console.error(
    "Certains éléments nécessaires pour le tableau de bord sont manquants."
  );
}

dashboardBurger.addEventListener("click", () => {
  dashboardSidebar.classList.add("active");
  dashboardOverlay.classList.add("active");
});

dashboardOverlay.addEventListener("click", () => {
  dashboardSidebar.classList.remove("active");
  dashboardOverlay.classList.remove("active");
});


// js pour up;oader les images de profil

let image = document.getElementById("dashboardPhotoPreview");
let inputUpload = document.getElementById("profilePhotoInput");

inputUpload.addEventListener("change", () => {
  image.src = URL.createObjectURL(inputUpload.files[0]);
});



// le script pour le chargement  de la page web  juste apres le click




