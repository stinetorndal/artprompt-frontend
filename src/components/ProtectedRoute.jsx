import { Navigate, Outlet, useOutletContext } from "react-router";

// Beskytter sider, der kræver login.
// Er brugeren logget ind, vises siden. Ellers sendes de til Log på
// useOutletContext henter loggedIn og setLoggedIn fra Layout
function ProtectedRoute() {
  const context = useOutletContext();

  if (!context.loggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet context={context} />;
}

export default ProtectedRoute;
