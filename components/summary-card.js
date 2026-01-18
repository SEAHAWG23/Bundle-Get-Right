import { state } from "../store/state.js";

class SummaryCard extends HTMLElement {
  connectedCallback() {
    this.className = "summary-card panel";
    this.render();
  }

  render() {
    if (this.id === "summary-energy") {
      this.innerHTML = `
        <div class="summary-label">Daily energy target</div>
        <div class="summary-value">
          ${state.tdee ? Math.round(state.tdee) : "–"} kcal
        </div>
        <div class="summary-sub">
          ${
            state.rmr
              ? `RMR ${Math.round(state.rmr)} kcal · activity applied`
              : "RMR not calculated yet"
          }
        </div>
      `;
    }

    if (this.id === "summary-macros") {
      this.innerHTML = `
        <div class="summary-label">Macro targets</div>
        <div class="summary-value">
          ${
            state.macroTargets.kcal
              ? `${Math.round(state.macroTargets.protein)} /
                 ${Math.round(state.macroTargets.carbs)} /
                 ${Math.round(state.macroTargets.fat)} g`
              : "– / – / – g"
          }
        </div>
        <div class="summary-sub">Protein / Carbs / Fats</div>
      `;
    }

    if (this.id === "summary-intake") {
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
        <div class="summary-label">Today’s intake</div>
        <div class="summary-value">${totals.kcal} kcal</div>
        <div class="summary-sub">
          ${
            state.goalCalories
              ? `${totals.kcal - Math.round(state.goalCalories)} kcal vs goal`
              : "No goal set"
          }
        </div>
      `;
    }
  }
}

customElements.define("summary-card", SummaryCard);
