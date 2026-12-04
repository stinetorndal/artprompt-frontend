import { useState, useEffect } from "react";
import { useSearchParams, useOutletContext } from "react-router";
import facade from "../api/apiFacade";
import ArtistSelect from "../components/paintings/ArtistSelect";
import ImageGrid from "../components/images/ImageGrid";
import ErrorMessage from "../components/ErrorMessage";
import {
  buildRandomUrl,
  toGridImage,
} from "../components/paintings/paintingHelpers";

// Side med malerier fra Rijksmuseum. Kunstneren står i adressen, fx /painters?artist=HALS
function PainterPromptsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const artist = searchParams.get("artist") || "";
  const [artists, setArtists] = useState([]);
  const [paintings, setPaintings] = useState([]);
  const [refreshCount, setRefreshCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const { loggedIn } = useOutletContext(); // Får loggedIn fra Layout, så gem-knap vises, hvis brugeren er logget ind

  // Henter listen af kunstnere, når siden indlæses
  useEffect(() => {
    async function loadArtists() {
      try {
        setArtists(await facade.fetchData("/paintings/artists"));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadArtists();
  }, []);

  // Henter malerier, når siden åbner, og når kunstneren eller tælleren ændrer sig
  useEffect(() => {
    async function loadPaintings() {
      setErrorMessage("");
      try {
        setPaintings(await facade.fetchData(buildRandomUrl(artist)));
      } catch (err) {
        setErrorMessage(err.message);
      }
    }
    loadPaintings();
  }, [artist, refreshCount]);

  // Sætter kunstneren i adressen. "Alle kunstnere" fjerner den fra adressen
  function handleSelectArtist(newArtist) {
    setSearchParams(newArtist ? { artist: newArtist } : {});
  }

  async function handleSavePainting(image) {
    await facade.fetchData("/paintings/save", "POST", image.data);
  }
  return (
    <main className="prompt-page">
      <h1>Kendte malere</h1>
      <p>
        Se malerier fra Rijksmuseum. Vælg en kunstner, eller se tilfældige
        malerier
      </p>
      <ArtistSelect
        artists={artists}
        value={artist}
        onChange={handleSelectArtist}
      />
      <button
        type="button"
        className="button-secondary refresh-button"
        onClick={() => setRefreshCount(refreshCount + 1)}
      >
        Vis op til 5 malerier
      </button>
      <ErrorMessage message={errorMessage} />
      <ImageGrid
        images={paintings.filter((p) => p.url).map(toGridImage)}
        onSave={loggedIn ? handleSavePainting : undefined}
      />
    </main>
  );
}

export default PainterPromptsPage;
