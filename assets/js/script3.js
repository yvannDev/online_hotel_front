// js for form register

// Ajout de vérifications pour éviter les erreurs si les éléments DOM sont manquants
const btnregister = document.querySelector(".register");
const contenformshow = document.querySelector(".conten-form-show");
const registerform = document.querySelector(".register-form");
const closetimes = document.querySelector(".close-times");

// Ajout de vérifications avant d'ajouter des écouteurs d'événements
if (btnregister && contenformshow && registerform) {
  btnregister.addEventListener("click", () => {
    contenformshow.classList.add("active");
    registerform.classList.add("active");
  });
}

if (closetimes && contenformshow) {
  closetimes.addEventListener("click", () => {
    contenformshow.classList.remove("active");
  });
}


// js pour up;oader les images de profil

let image = document.getElementById("dashboardPhotoPreview");
let inputUpload = document.getElementById("profilePhotoInput");

inputUpload.addEventListener("change", () => {
  image.src = URL.createObjectURL(inputUpload.files[0]);
});

