import ErrorMessage from "../ErrorMessage";
import ImageGrid from "../images/ImageGrid";
import useSavedItems from "../saved/useSavedItems";

// SAVED ITEMS: To bokse: gemte billeder og gemte malerier.
// <> og </> er et fragment: Det samler to sektioner uden at lave en ekstra <div>.
// Dashboard-gitteret skal se de to sektioner direkte for at placere dem med grid-area
function SavedSections({ userId }) {
  const saved = useSavedItems(userId);

  return (
    <>
      <section className="profile-section profile-images">
        <h2>Gemte billeder</h2>
        <ErrorMessage message={saved.errorMessage} />
        {saved.images.length === 0 && <p>Du har ingen gemte billeder endnu.</p>}
        <ImageGrid images={saved.images} onDelete={saved.deleteImage} />
      </section>
      <section className="profile-section profile-paintings">
        <h2>Gemte malerier</h2>
        {saved.paintings.length === 0 && (
          <p>Du har ingen gemte malerier endnu.</p>
        )}
        <ImageGrid images={saved.paintings} onDelete={saved.deletePainting} />
      </section>
    </>
  );
}

export default SavedSections;
