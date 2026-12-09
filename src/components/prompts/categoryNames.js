// Danske navne til kategorierne fra backend.
// Backend bruger de engelske navne. Brugeren ser de danske
const CATEGORY_NAMES = {
  SEASONS: "Årstider og vejr",
  CREATURE: "Væsener",
  PLACES: "Steder",
  ANIMALS: "Dyr",
  OBJECTS: "Genstande",
  PATTERNS: "Mønstre",
  MOVEMENT: "Handling",
  MOOD: "Stemning",
};

// Giver det danske navn. Findes det ikke, vises det engelske i stedet
function getCategoryName(category) {
  return CATEGORY_NAMES[category] || category;
}
export { getCategoryName };
