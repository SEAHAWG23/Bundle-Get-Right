import { state } from "./state.js";

// Save current state to localStorage
export function saveState() {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("dashboard-state", serialized);
  } catch (e) {
    console.error("Failed to save state:", e);
  }
}

// Load state from localStorage
export function loadState() {
  try {
    const serialized = localStorage.getItem("dashboard-state");
    if (!serialized) return;

    const saved = JSON.parse(serialized);

    // Copy saved properties into state object
    Object.keys(state).forEach(key => {
      if (saved[key] !== undefined) {
        state[key] = saved[key];
      }
    });
  } catch (e) {
    console.error("Failed to load state:", e);
  }
}
