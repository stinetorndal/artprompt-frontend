import { toThumbnail } from "../paintings/paintingHelpers";

// Oversætter et gemt Unsplash-billede til ImageGrid-formen
function savedImageToGrid(image) {
  return {
    id: image.id,
    src: image.url,
    href: image.url,
    alt: image.title,
    caption: image.title,
  };
}

// Oversætter et gemt maleri til ImageGrid-formen. Bruger et lille IIIF-billede
function savedPaintingToGrid(painting) {
  return {
    id: painting.externalId,
    src: toThumbnail(painting.url),
    href: painting.url,
    alt: painting.title,
    caption: `${painting.artist}, ${painting.year}`,
  };
}

export { savedImageToGrid, savedPaintingToGrid };
