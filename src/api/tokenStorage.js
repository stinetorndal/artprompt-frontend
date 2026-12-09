// Navnet, tokenet gemmes under i localStorage
const TOKEN_KEY = "jwtToken";

// Gemmer tokenet i browserens localStorage
function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

// Henter tokenet fra localStorage. Giver null, hvis der ikke er noget
function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Læser oplysninger i tokens midterste del. Giver fx iat, userId mv og null hvis der ikke er noget token
function getTokenData() {
  const token = getToken();
  if (!token) {
    return null;
  }
  // JSON bruger anden udgave af base64 end den browseren bruger, så der skal rettes på streng før dekodning
  const payload = token.split(".")[1];
  const base64 = payload.replaceAll("-", "+").replaceAll("_", "/");
  return JSON.parse(atob(base64));
}

// Sletter tokenet. Bruges, når man logger ud
function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

function isTokenExpired() {
  const data = getTokenData();
  return data.exp * 1000 < Date.now(); // exp er i sekunder, Date.now() i millisekunder
}

//Er bruger logget ind? Ja, hvis der ligger et token. Ved udløb slettes det automatisk. Returnerer true/false
function isLoggedIn() {
  if (!getToken()) {
    return false;
  }
  if (isTokenExpired()) {
    removeToken();
    return false;
  }
  return true;
}

//Svarer true hvis bruger er logget ind som admin
//Uden token returnerer getTOkenData intet, .role giver fejl og siden går i stykker. Kun brugervenlighed
function isAdmin() {
  if (!isLoggedIn()) {
    return false;
  }
  return getTokenData().role === "ADMIN";
}
export { setToken, getToken, removeToken, isLoggedIn, getTokenData, isAdmin };
