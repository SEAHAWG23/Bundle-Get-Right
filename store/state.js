// Global app state
export const state = {
  // User profile / body info
  rmr: null,          // Resting Metabolic Rate
  tdee: null,         // Total Daily Energy Expenditure
  goalCalories: null, // Target daily calories
  macroTargets: {
    protein: 0,
    carbs: 0,
    fat: 0,
    kcal: 0
  },
  
  // Meals / daily intake
  meals: []
};
