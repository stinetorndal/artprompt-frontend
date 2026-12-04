import { useState, useEffect } from "react";
import facade from "../../api/apiFacade";
import { buildRandomUrl } from "./paintingHelpers";

// Custom hook: henter kunstnerlisten og malerier fra backend.
// Siden giver den valgte kunstner og tælleren. Hooken giver kunstnere, malerier og evt. fejl tilbage
function usePaintings(artist, refreshCount) {
  const [artists, setArtists] = useState([]);
  const [paintings, setPaintings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  // Henter kunstnerlisten én gang, når siden åbner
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

  return { artists, paintings, errorMessage };
}

export default usePaintings;
