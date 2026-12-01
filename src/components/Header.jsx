import { Link } from "react-router";

// header med logo ArtPrompt til venstre. Til højre to knapper med login  + opret
// Knapper skifter ved login

function Header({ loggedIn, email, onLogout }) {
  //login prop fra parent Layout
  return (
    <header>
      <Link to="/" className="logo">
        ArtPrompt
      </Link>
      <nav>
        {loggedIn ? (
          <ul>
            <li className="header-user">Logget ind som {email}</li>
            <li>
              <Link to="/profile">Min side</Link>
            </li>
            <li>
              <button
                type="button"
                className="header-button"
                onClick={onLogout}
              >
                Log ud
              </button>
            </li>
          </ul>
        ) : (
          <ul>
            <li>
              <Link to="/login">Log på</Link>
            </li>
            <li>
              <Link to="/register">Opret bruger</Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Header;
