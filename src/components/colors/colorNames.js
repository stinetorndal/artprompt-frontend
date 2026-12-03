// Farverne, som backend accepterer (enum Color i Java), med danske navne.
// Backend bruger de engelske navne. Brugeren ser de dansk
const COLOR_NAMES = {
  YELLOW: "Gul",
  RED: "Rød",
  BLUE: "Blå",
  BLACK: "Sort",
  WHITE: "Hvid",
  GREEN: "Grøn",
  PURPLE: "Lilla",
  ORANGE: "Orange",
};

//LIste med alle farver, som backend accepterer.
const COLORS = Object.keys(COLOR_NAMES);

// Giver det danske navn for en farve, som backend accepterer. Hvis farven ikke findes, returneres farvens engelske navn.
function getColorName(color) {
  return COLOR_NAMES[color] || color;
}

export { COLORS, getColorName };
