import { state } from "../store/state.js";
import { saveState } from "../store/persistence.js";

class CalculatorsPanel extends HTMLElement {
  connectedCallback() {
    this.className = "panel";
    this.render();
  }

  render() {
    this.innerHTML = `
      <h2>Body & Energy Calculators</h2>

      <label>Gender
        <select id="gender">
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label>

      <label>Age
        <input id="age" type="number">
      </label>

      <label>Weight (lbs)
        <input id="weight" type="number">
      </label>

      <label>Height (in)
        <input id="height" type="number">
      </label>

      <button id="bmi">Calculate BMI</button>
      <div id="bmi-out"></div>

      <label>Activity
        <select id="activity">
          <option value="1.2">Sedentary</option>
          <option value="1.375">Light</option>
          <option value="1.55">Moderate</option>
          <option value="1.725">Heavy</option>
          <option value="1.9">Athlete</option>
        </select>
      </label>

      <label>Goal pace
        <select id="goal">
          <option value="0">Maintain</option>
          <option value="-500">Lose 1 lb/week</option>
          <option value="-1000">Lose 2 lb/week</option>
          <option value="500">Gain 1 lb/week</option>
        </select>
      </label>

      <button id="rmr">Calculate RMR</button>
      <button id="tdee">Calculate TDEE</button>

      <div id="rmr-out"></div>
      <div id="tdee-out"></div>
    `;

    this.querySelector("#bmi").onclick = () => {
      const w = +this.querySelector("#weight").value;
      const h = +this.querySelector("#height").value;
      if (!w || !h) return;

      const bmi = (w / (h * h)) * 703;
      let cat =
        bmi < 18.5 ? "Underweight" :
        bmi < 25 ? "Normal" :
        bmi < 30 ? "Overweight" : "Obese";

      this.querySelector("#bmi-out").textContent =
        `BMI ${bmi.toFixed(1)} · ${cat}`;
    };

    this.querySelector("#rmr").onclick = () => {
      const g = this.querySelector("#gender").value;
      const a = +this.querySelector("#age").value;
      const w = +this.querySelector("#weight").value * 0.453592;
      const h = +this.querySelector("#height").value * 2.54;

      if (!a || !w || !h) return;

      state.rmr =
        g === "male"
          ? (10 * w) + (6.25 * h) - (5 * a) + 5
          : (10 * w) + (6.25 * h) - (5 * a) - 161;

      saveState();
      this.querySelector("#rmr-out").textContent =
        `RMR ${Math.round(state.rmr)} kcal/day`;
      document.dispatchEvent(new Event("statechange"));
    };

    this.querySelector("#tdee").onclick = () => {
      if (!state.rmr) return;

      const act = +this.querySelector("#activity").value;
      const goal = +this.querySelector("#goal").value;

      state.tdee = state.rmr * act;
      state.goalCalories = state.tdee + goal;

      saveState();
      this.querySelector("#tdee-out").textContent =
        `Goal ${Math.round(state.goalCalories)} kcal/day`;
      document.dispatchEvent(new Event("statechange"));
    };
  }
}

customElements.define("calculators-panel", CalculatorsPanel);
