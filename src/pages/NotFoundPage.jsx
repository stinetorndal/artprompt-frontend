import { Link } from "react-router";

//Vises når siden ikke findes. Link til forsiden
function NotFoundPage() {
  return (
    <main>
      <div className="form-card">
        <h1>Siden blev ikke fundet</h1>
        <p>Den side, du forsøger at komme til, eksisterer ikke.</p>
        <Link to="/" className="button-primary">
          Gå til forsiden
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
