//js forget dash payment

// Encapsulation du code dans un seul gestionnaire DOMContentLoaded
// document.addEventListener("DOMContentLoaded", () => {
// Ajout de vérifications pour éviter les erreurs si les éléments DOM sont manquants
const adDash = document.querySelector(".adDash");
const buyBooking = document.querySelector(".buy-booking");
const contentCardSelect = document.querySelector(".content-card-select");
const timesClose = document.querySelector(".timesclose");
const addAdBtn = document.querySelector(".addAdBtn");
const adminConfirm = document.querySelector(".admin-confirm-bookings");
const formConfirm = document.querySelector(".form-confirm");
const timesDash = document.querySelector(".timesDash");
const formAddmin = document.querySelector(".connect-admin");
const turning = document.querySelector(".msgError");

// Ajout de vérifications avant d'ajouter des écouteurs d'événements
if (adDash) {
  adDash.addEventListener("click", () => {
    if (buyBooking && contentCardSelect) {
      buyBooking.classList.add("active");
      contentCardSelect.classList.add("active");
    }
  });
}

if (timesClose) {
  timesClose.addEventListener("click", () => {
    if (buyBooking && contentCardSelect) {
      buyBooking.classList.remove("active");
      contentCardSelect.classList.remove("active");
    }
  });
}

if (addAdBtn) {
  addAdBtn.addEventListener("click", () => {
    if (adminConfirm && formConfirm) {
      adminConfirm.classList.add("active");
      formConfirm.classList.add("active");
    }
  });
}

if (timesDash) {
  timesDash.addEventListener("click", () => {
    if (adminConfirm && formConfirm) {
      adminConfirm.classList.remove("active");
      formConfirm.classList.remove("active");
    }
  });
}

// });

const openDash = () => {
  buyBooking.classList.add("active");
  contentCardSelect.classList.add("active");
};

const closeDash = () => {
  buyBooking.classList.remove("active");
  contentCardSelect.classList.remove("active");
};

const openDashDmin = () => {
  adminConfirm.classList.add("active");
  formConfirm.classList.add("active");
};

const closeDashAdmin = () => {
  adminConfirm.classList.remove("active");
  formConfirm.classList.remove("active");
};

const xlBtn = document.querySelectorAll(".xl-btn");
const grap_2 = document.querySelectorAll(".grap_2");
const xlSlider = (clickView) => {
  grap_2.forEach((grap) => {
    grap.classList.remove("active");
  });
  xlBtn.forEach((xl) => {
    xl.classList.remove("active");
  });
  grap_2[clickView].classList.add("active");
  xlBtn[clickView].classList.add("active");
};

xlBtn.forEach((xl, i) => {
  xl.addEventListener("click", () => {
    xlSlider(i);
  });
});
// Gestionnaire pour le formulaire admin
if (formAddmin) {
  formAddmin.addEventListener("submit", (e) => {
    const nameAdElement = document.querySelector("#name");
    const mdpElement = document.querySelector("#password");

    if (!nameAdElement || !mdpElement) {
      console.error(
        "Les champs #adminName ou #adminPassword sont introuvables dans le DOM."
      );
      e.preventDefault();
      return;
    }

    const nameAd = nameAdElement.value.trim();
    const mdp = mdpElement.value.trim();

    getInfosAddmin(e, nameAd, mdp);
  });
}

const getInfosAddmin = (e, nameAd, mdp) => {
  const regexpName = /^[a-zA-Z]+$/;
  const regexpMdp = /^[a-zA-Z0-9]+$/;
  if (!regexpName.test(nameAd) || regexpMdp.test(mdp) === "") {
    turning.innerHTML =
      "Le champ nom ou le mot de passe sont vides ou invalident.";
    e.preventDefault();
  } else {
    window.location.href = "addmin.html";
  }
};

// js pour up;oader les images de profil

let image = document.getElementById("dashboardPhotoPreview");
let inputUpload = document.getElementById("profilePhotoInput");

inputUpload.addEventListener("change", () => {
  image.src = URL.createObjectURL(inputUpload.files[0]);
});
