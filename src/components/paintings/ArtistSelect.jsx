function ArtistSelect({ artists, value, onChange }) {
  return (
    <div className="form">
      <label htmlFor="artist">Vælg en kunstner:</label>
      <select
        id="artist"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Alle kunstnere</option>
        {artists.map((artist) => (
          <option key={artist.id} value={artist.id}>
            {artist.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ArtistSelect;
