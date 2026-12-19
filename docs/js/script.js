const themeBtn = document.querySelector("#theme-btn");
const body = document.querySelector("body");
const modeIllu = document.querySelector("#mode-illu");
const navLinks = document.querySelectorAll(".nav-link");

const modes = ["red", "light"];

function mettreAJourIllustration() {
  if (modeIllu === null) {
    return;
  }

  if (body.classList.contains("light-mode") === true) {
    modeIllu.src = "illustration-light.png";
  } else {
    modeIllu.src = "illustration-red.png";
  }
}

function mettreAJourBoutonTheme() {
  if (themeBtn === null) {
    return;
  }

  if (body.classList.contains("light-mode") === true) {
    themeBtn.textContent = "Red Mode";
  } else {
    themeBtn.textContent = "Light Mode";
  }
}

for (const lien of navLinks) {
  lien.addEventListener("click", function () {
    for (const autreLien of navLinks) {
      autreLien.classList.remove("active");
    }
    lien.classList.add("active");
  });
}

if (themeBtn !== null) {
  themeBtn.addEventListener("click", function () {
    let modeActuel = modes[0];

    if (body.classList.contains("light-mode") === true) {
      modeActuel = modes[1];
    }

    if (modeActuel === "light") {
      body.classList.remove("light-mode");
      body.classList.add("red-mode");
    } else {
      body.classList.remove("red-mode");
      body.classList.add("light-mode");
    }

    mettreAJourBoutonTheme();
    mettreAJourIllustration();
  });
}

body.classList.add("red-mode");
mettreAJourBoutonTheme();
mettreAJourIllustration();
