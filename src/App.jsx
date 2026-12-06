import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import WordPromptsPage from "./pages/WordPromptsPage";
import ColorPromptsPage from "./pages/ColorPromptsPage";
import PainterPromptsPage from "./pages/PainterPromptsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

// App bestemmer, hvilken side der skal vises ud fra adressen.
// Layout (med Header) ligger rundt om alle siderne.
// ProtectedRoute ligger rundt om de sider, der kræver login
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="wordprompts" element={<WordPromptsPage />} />
        <Route path="color" element={<ColorPromptsPage />} />
        <Route path="painters" element={<PainterPromptsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* Sider, der kræver login */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        {/* '*' matcher alle adresser, der ikke findes */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
