const themeBtn = document.querySelector("#theme-btn");
const body = document.querySelector("body");
const modeIllu = document.querySelector("#mode-illu");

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

if (themeBtn !== null) {
  themeBtn.addEventListener("click", function () {
    if (body.classList.contains("light-mode") === true) {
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

body.classList.add("light-mode");

mettreAJourBoutonTheme();
mettreAJourIllustration();
