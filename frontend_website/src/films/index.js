// Mounts the product film in a page's hero. The stage holds the hero from the
// first paint; the build specimen inside the figure shows only if the film fails.
import "./films.css";
import { SCENES } from "./registry.js";

function button(label, onClick) {
  const control = document.createElement("button");
  control.type = "button";
  control.className = "film-toggle";
  control.setAttribute("aria-pressed", "false");
  control.textContent = label;
  control.addEventListener("click", onClick);
  return control;
}

// Looping motion longer than five seconds needs a way to stop it (WCAG 2.2.2).
function pauseButton(film) {
  const control = button("Pause", () => {
    const paused = control.getAttribute("aria-pressed") !== "true";
    control.setAttribute("aria-pressed", String(paused));
    control.textContent = paused ? "Play" : "Pause";
    film.setPaused(paused);
  });
  return control;
}

// On a phone the stage is a few hundred pixels wide and the film's text is
// small; full screen in landscape roughly doubles it. iPhone Safari has no
// full screen for anything but <video>, so the button only appears where it works.
function fullScreenButton(figure) {
  const control = button("Full screen", async () => {
    if (document.fullscreenElement === figure) {
      await document.exitFullscreen();
      return;
    }
    try {
      await figure.requestFullscreen({ navigationUI: "hide" });
      await screen.orientation?.lock?.("landscape");
    } catch {
      // Refused, or the device cannot lock its orientation: the film plays as it is.
    }
  });
  document.addEventListener("fullscreenchange", () => {
    const full = document.fullscreenElement === figure;
    control.setAttribute("aria-pressed", String(full));
    control.textContent = full ? "Exit full screen" : "Full screen";
  });
  return control;
}

function addControls(figure, film) {
  const controls = document.createElement("div");
  controls.className = "film-controls";
  if (document.fullscreenEnabled) controls.append(fullScreenButton(figure));
  controls.append(pauseButton(film));
  figure.append(controls);
}

async function mount(figure, loadEngine, fontsReady) {
  const load = SCENES[figure.dataset.film];
  const stage = figure.querySelector(".film-stage");
  if (!load || !stage) return;
  try {
    const [{ createFilm }, { default: scene }] = await Promise.all([loadEngine, load(), fontsReady]);
    figure.classList.add("is-loading");
    const film = createFilm(stage, scene);
    addControls(figure, film);
    // No controls for a film that has not started: it waits for its photos.
    film.ready.then(() => figure.classList.remove("is-loading"));
  } catch (error) {
    figure.classList.remove("is-loading");
    figure.classList.add("is-failed");
    stage.replaceChildren();
    reportError(error);
  }
}

// Node positions are read from laid-out text, so the fonts must be in first.
// The Claude panel's face is not on the page yet, so load it by name.
async function loadFonts() {
  try {
    await document.fonts?.load('16px "Anthropic Sans"');
    await document.fonts?.ready;
  } catch {
    // A missing font only shifts text slightly; the film still plays.
  }
}

export function initialiseFilms() {
  const figures = [...document.querySelectorAll(".page-film[data-film]")];
  if (!figures.length) return;
  // Fonts, engine and scenes download side by side, not one after another.
  const loadEngine = import("./engine.js");
  const fontsReady = loadFonts();
  figures.forEach((figure) => mount(figure, loadEngine, fontsReady));
}
