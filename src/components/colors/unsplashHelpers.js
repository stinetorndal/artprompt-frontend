import { getColorName } from "./colorNames";

// Oversætter et billede fra Unsplash til den form, ImageGrid bruger.
// data er det, der sendes til backend, når billedet gemmes (SavedImageDTO)
function toGridImage(unsplashImage, color) {
  return {
    id: unsplashImage.id,
    src: unsplashImage.urls.regular,
    alt: `Billede fra Unsplash i farven ${getColorName(color)}`,
    caption: `Foto: ${unsplashImage.user.name} på Unsplash`,
    data: {
      url: unsplashImage.urls.regular,
      externalId: unsplashImage.id,
      title: `Foto: ${unsplashImage.user.name}`,
      source: "Unsplash",
    },
  };
}

export { toGridImage };
