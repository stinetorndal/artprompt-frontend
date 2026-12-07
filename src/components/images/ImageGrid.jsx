import SaveButton from "./SaveButton";

// Viser billeder i et gitter med en tekst under hvert billede.
// Hvert billede skal have: id, src (adressen), alt (beskrivelse) og caption (tekst under).
// Bruges på En farve og Kendte malere. Har siden givet onSave, vises en gem-knap under hvert billede
function ImageGrid({ images, onSave, onDelete }) {
  function handleDelete(id) {
    if (window.confirm("Vil du slette billedet?")) {
      onDelete(id);
    }
  }
  return (
    <div className="image-grid">
      {images.map((image) => (
        <figure key={image.id} className="image-card">
          <a
            href={image.href || image.src}
            target="_blank"
            rel="noopener noreferrer"
          >
            {/* loading="lazy" gør, at billederne kun hentes, når de er synlige på skærmen */}
            <img src={image.src} alt={image.alt} loading="lazy" />
          </a>
          <figcaption>{image.caption}</figcaption>
          {onSave && <SaveButton onSave={() => onSave(image)} />}
          {onDelete && (
            <button
              className="delete-button"
              onClick={() => handleDelete(image.id)}
            >
              Slet
            </button>
          )}
        </figure>
      ))}
    </div>
  );
}

export default ImageGrid;
