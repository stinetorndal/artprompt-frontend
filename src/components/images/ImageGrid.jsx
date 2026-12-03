// Viser billeder i et gitter med en tekst under hvert billede.
// Hvert billede skal have: id, src (adressen), alt (beskrivelse) og caption (tekst under).
// Bruges på En farve og Kendte malere

function ImageGrid({ images }) {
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
        </figure>
      ))}
    </div>
  );
}

export default ImageGrid;
