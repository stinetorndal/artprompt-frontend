import { useState } from "react";
import Header from "./Header";
import facade from "../api/apiFacade";
import { Outlet, useNavigate } from "react-router";

//Fælles ramme om alle sider, header øverst og aktuelle side (outlet) under
//Layout husker om bruger er logget ind, deler det med Header
function Layout() {
  const [loggedIn, setLoggedIn] = useState(facade.isLoggedIn()); //når siden åbnes chekces for token=true/false loggedIn
  const email = loggedIn ? facade.getTokenData().sub : null; //hvis loggedIn=true, hentes email fra token
  const navigate = useNavigate();

  //Logger ud, sletter token, opdaterer header og går til forside
  function handleLogout() {
    facade.logout();
    setLoggedIn(false);
    navigate("/");
  }

  return (
    <>
      <Header loggedIn={loggedIn} email={email} onLogout={handleLogout} />
      <Outlet context={{ loggedIn, setLoggedIn }} />
      {/* = Giv alle sider der vises adgang til setLoggedI, */}
    </>
  );
}

export default Layout;
