import { state } from "../store/state.js";
import { saveState } from "../store/persistence.js";

class IntakePanel extends HTMLElement {
  connectedCallback() {
    this.className = "panel";
    this.render();
  }

  render() {
    const totals = state.meals.reduce(
      (a, m) => {
        a.kcal += m.calories;
        a.protein += m.protein;
        a.carbs += m.carbs;
        a.fat += m.fat;
        return a;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );

    this.innerHTML = `
      <h2>Daily Intake</h2>

      <input id="name" placeholder="Food">
      <input id="kcal" type="number" placeholder="Calories">
      <input id="protein" type="number" placeholder="Protein">
      <input id="carbs" type="number" placeholder="Carbs">
      <input id="fat" type="number" placeholder="Fat">

      <button id="add">Add</button>

      <ul>
        ${state.meals.map(
          (m, i) => `
            <li>
              ${m.name} — ${m.calories} kcal
              <button data-i="${i}">×</button>
            </li>`
        ).join("")}
      </ul>

      <div>
        ${totals.kcal} kcal ·
        ${totals.protein}P /
        ${totals.carbs}C /
        ${totals.fat}F
      </div>
    `;

    this.querySelector("#add").onclick = () => {
      const meal = {
        name: this.querySelector("#name").value || "Unnamed",
        calories: +this.querySelector("#kcal").value || 0,
        protein: +this.querySelector("#protein").value || 0,
        carbs: +this.querySelector("#carbs").value || 0,
        fat: +this.querySelector("#fat").value || 0
      };

      state.meals.push(meal);
      saveState();
      this.render();
      document.dispatchEvent(new Event("statechange"));
    };

    this.querySelectorAll("button[data-i]").forEach(btn =>
      btn.onclick = () => {
        state.meals.splice(btn.dataset.i, 1);
        saveState();
        this.render();
        document.dispatchEvent(new Event("statechange"));
      }
    );
  }
}

customElements.define("intake-panel", IntakePanel);
