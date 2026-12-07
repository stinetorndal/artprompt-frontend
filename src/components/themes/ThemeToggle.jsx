function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="theme-toggle" onClick={onToggle}>
      {theme === "light" ? "🌙 Mørkt tema" : "☀️ Lyst tema"}
    </button>
  );
}

export default ThemeToggle;
