// Laver en IIIF-adresse om til en mindre udgave, 600 pixels bred.

import { href } from "react-router";

// "full/max" er den største størrelse, "full/600," er 600 pixels bred
function toThumbnail(url) {
  return url.replace("/full/max/", "/full/600,/");
}

// Laver adressen til backend. Uden kunstner hentes fra alle kunstnere
function buildRandomUrl(artist) {
  if (artist) {
    return `/paintings/random?artist=${artist}`;
  }
  return `/paintings/random`;
}

// Oversætter et maleri fra backend til den form, ImageGrid bruger.
// Årstal 0 betyder ukendt, så det vises ikke
function toGridImage(painting) {
  const year = painting.year ? ` (${painting.year})` : "";
  return {
    id: painting.externalId,
    src: toThumbnail(painting.url),
    href: painting.url,
    alt: `${painting.title} af ${painting.artist}`,
    caption: `${painting.title}, ${painting.artist}${year}`,
    data: painting, // Gemmer hele maleriet, så det kan bruges, hvis man vil gemme det
  };
}

export { buildRandomUrl, toGridImage };
