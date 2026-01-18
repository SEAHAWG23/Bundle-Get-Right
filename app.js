// ------------------------------------------------------
// Component registration
// ------------------------------------------------------
import "./components/summary-card.js";
import "./components/calculators-panel.js";
import "./components/intake-panel.js";

// ------------------------------------------------------
// State persistence
// ------------------------------------------------------
import { loadState } from "./store/persistence.js";

// Load saved state on startup
loadState();

// ------------------------------------------------------
// Global state change handling
// ------------------------------------------------------
// Whenever any component updates state, it dispatches
// a "statechange" event. We re-render summary cards here.
document.addEventListener("statechange", () => {
  document.querySelectorAll("summary-card").forEach(card => {
    if (typeof card.render === "function") {
      card.render();
    }
  });
});

// ------------------------------------------------------
// Theme handling (dark / light)
// ------------------------------------------------------
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");

// Default to dark if nothing saved
root.dataset.theme = savedTheme || "dark";

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });
}

// ------------------------------------------------------
// PWA / Service Worker
// ------------------------------------------------------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch(err => {
        console.error("Service worker registration failed:", err);
      });
  });
}
