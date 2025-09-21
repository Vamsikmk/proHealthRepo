const questionsData = [
  {
    "component": "Input",
    "type": "text",
    "label": "Full Name",
    "name": "name",
    "placeholder": "e.g. John Doe"
  },
  {
    "component": "Input",
    "type": "number",
    "label": "Age",
    "name": "age",
    "placeholder": "e.g. 25"
  },
  {
    "component": "Select",
    "type": "text",
    "label": "Gender",
    "name": "gender",
    "options": [
      { "label": "Female", "value": "female" },
      { "label": "Male", "value": "male" },
      { "label": "Non-binary", "value": "non-binary" },
      { "label": "Prefer not to say", "value": "prefer_not_to_say" }
    ]
  },
  {
    "component": "SymptomSelector",
    "type": "text",
    "label": "What symptoms are you experiencing?",
    "name": "symptoms"
  },
  {
    "component": "Checkbox",
    "type": "checkbox",
    "label": "Do you have any medical conditions?",
    "name": "medical_conditions",
    "options": [
      { "label": "Diabetes", "value": "diabetes" },
      { "label": "Hypertension", "value": "hypertension" },
      { "label": "IBS", "value": "ibs" },
      { "label": "Celiac", "value": "celiac" },
      { "label": "None", "value": "none" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Checkbox",
    "type": "checkbox",
    "label": "Are you taking any medications?",
    "name": "medications",
    "options": [
      { "label": "Antibiotics", "value": "antibiotics" },
      { "label": "Birth control", "value": "birth_control" },
      { "label": "Pain relievers", "value": "pain_relievers" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Checkbox",
    "type": "checkbox",
    "label": "Are you currently taking any supplements?",
    "name": "current_supplements",
    "options": [
      { "label": "Multivitamins", "value": "multivitamins" },
      { "label": "Vitamin D", "value": "vitamin_d" },
      { "label": "Magnesium", "value": "magnesium" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Checkbox",
    "type": "checkbox",
    "label": "Do you have any allergies?",
    "name": "allergies",
    "options": [
      { "label": "Lactose", "value": "lactose" },
      { "label": "Gluten", "value": "gluten" },
      { "label": "Nuts", "value": "nuts" },
      { "label": "Seafood", "value": "seafood" },
      { "label": "None", "value": "none" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Checkbox",
    "type": "checkbox",
    "label": "Does your family have a history of any of the following?",
    "name": "family_history",
    "options": [
      { "label": "Diabetes", "value": "diabetes" },
      { "label": "Cancer", "value": "cancer" },
      { "label": "IBS", "value": "ibs" },
      { "label": "Obesity", "value": "obesity" },
      { "label": "Mental Health", "value": "mental_health" },
      { "label": "None", "value": "none" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Select",
    "type": "text",
    "label": "What type of diet do you follow?",
    "name": "diet_type",
    "options": [
      { "label": "Omnivore", "value": "omnivore" },
      { "label": "Vegetarian", "value": "vegetarian" },
      { "label": "Vegan", "value": "vegan" },
      { "label": "Keto", "value": "keto" },
      { "label": "None", "value": "none" },
      { "label": "Other", "value": "other" }
    ]
  },
  {
    "component": "Input",
    "type": "text",
    "label": "Do you have any dietary restrictions?",
    "name": "dietary_restrictions",
    "placeholder": "e.g. no dairy, no gluten..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "Describe your typical daily food intake.",
    "name": "daily_food",
    "placeholder": "e.g. 3 meals a day, 2 snacks..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "How much water do you consume daily?",
    "name": "water_consumption",
    "placeholder": "e.g. 2L, 6 cups..."
  },
  {
    "component": "Select",
    "type": "text",
    "label": "Do you consume alcohol?",
    "name": "alcohol_consumption",
    "options": [
      { "label": "Never", "value": "never" },
      { "label": "Occasionally", "value": "occasionally" },
      { "label": "Frequently", "value": "frequently" },
      { "label": "Daily", "value": "daily" }
    ]
  },
  {
    "component": "Select",
    "type": "text",
    "label": "Do you consume caffeine?",
    "name": "caffeine_consumption",
    "options": [
      { "label": "Never", "value": "never" },
      { "label": "1 cup/day", "value": "1_cup/day" },
      { "label": "2-3 cups/day", "value": "2-3_cups/day" },
      { "label": "More than 3", "value": "more_than_3" }
    ]
  },
  {
    "component": "Select",
    "type": "text",
    "label": "How often do you exercise?",
    "name": "exercise",
    "options": [
      { "label": "Never", "value": "never" },
      { "label": "1–2 times/week", "value": "1-2_times/week" },
      { "label": "3–5 times/week", "value": "3-5_times/week" },
      { "label": "Daily", "value": "daily" }
    ]
  },
  {
    "component": "Select",
    "type": "text",
    "label": "How would you describe your sleep pattern?",
    "name": "sleep_pattern",
    "options": [
      { "label": "Poor", "value": "poor" },
      { "label": "Irregular", "value": "irregular" },
      { "label": "Normal", "value": "normal" },
      { "label": "Very good", "value": "very_good" }
    ]
  },
  {
    "component": "Input",
    "type": "number",
    "label": "On a scale from 0 to 10, how would you rate your stress level?",
    "name": "stress_level",
    "placeholder": "e.g. 5"
  },
  {
    "component": "Select",
    "type": "text",
    "label": "How regular are your bowel movements?",
    "name": "bowel_movements",
    "options": [
      { "label": "Daily", "value": "daily" },
      { "label": "Every 2–3 days", "value": "every_2-3_days" },
      { "label": "Weekly", "value": "weekly" },
      { "label": "Irregular", "value": "irregular" }
    ]
  },
  {
    "component": "Input",
    "type": "text",
    "label": "Do you experience any digestive symptoms?",
    "name": "digestive_symptoms",
    "placeholder": "e.g. bloating, gas, cramps..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "Do you know any food triggers that affect you?",
    "name": "food_triggers",
    "placeholder": "e.g. dairy, spicy food..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "Have you tried probiotics before? If yes, which ones?",
    "name": "previous_probiotics",
    "placeholder": "e.g. Lactobacillus acidophilus, Bifidobacterium bifidum..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "What is your primary health goal?",
    "name": "primary_goal",
    "placeholder": "e.g. improve digestion, boost immunity..."
  },
  {
    "component": "Input",
    "type": "text",
    "label": "What is your secondary health goal?",
    "name": "secondary_goal",
    "placeholder": "e.g. improve digestion, boost immunity..."
  },
  {
    "component": "Select",
    "type": "text",
    "label": "How quickly are you hoping to see results?",
    "name": "timeline",
    "options": [
      { "label": "Within 1 month", "value": "within_1_month" },
      { "label": "1–3 months", "value": "1-3_months" },
      { "label": "3–6 months", "value": "3-6_months" },
      { "label": "No specific timeline", "value": "no_specific_timeline" }
    ]
  }
];

export default questionsData;
