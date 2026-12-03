import { COLORS, getColorName } from "./colorNames";

// Bygger klassenavnet til én farveknap.
// Den valgte farve får en ekstra klasse, så den kan få en ring om sig
function getSwatchClass(color, selectedColor) {
  const base = `color-swatch color-swatch--${color.toLowerCase()}`;
  if (color === selectedColor) {
    return `${base} color-swatch--selected`;
  }
  return base;
}

function ColorPicker({ selectedColor, onSelect }) {
  return (
    <div className="color-picker">
      {/* COLORS.map laver en knap for hver af de 8 farver */}
      {COLORS.map((color) => (
        <button
          key={color}
          className={getSwatchClass(color, selectedColor)}
          onClick={() => onSelect(color)} //Kør først ved klik, ellers klikker alle 8 knapper på én gang
          aria-label={getColorName(color)}
          title={getColorName(color)}
        />
      ))}
    </div>
  );
}

export default ColorPicker;
