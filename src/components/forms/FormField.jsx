import { useState } from "react";

// Én label og ét felt. Password-felter får en øje-knap, så man kan se, hvad man skriver
// Bruges både på Log på og Opret bruger
function FormField({ id, label, type, value, onChange, placeholder }) {
  const [showPassword, setShowPassWord] = useState(false);
  const isPassWord = type === "password";
  const inputType = isPassWord && showPassword ? "text" : type;

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="field-wrapper">
        <input
          id={id} //forbinder label og felt
          type={inputType} //hvilken slags felt
          value={value} //hvad der står i feltet
          onChange={(e) => onChange(e.target.value)} //Forældre ejer state, barn pinger med funktion
          placeholder={placeholder} //den grå hjælpetekst
        />
        {isPassWord && (
          <button
            type="button"
            className="eye-button"
            onClick={() => setShowPassWord(!showPassword)}
            aria-label={showPassword ? "skjul adgangskode" : "vis adgangskode"}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
      </div>
    </>
  );
}

export default FormField;
