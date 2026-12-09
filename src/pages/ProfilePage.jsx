import facade from "../api/apiFacade";
import useTheme from "../components/themes/useTheme";
import ThemeToggle from "../components/themes/ThemeToggle";
import AdminSection from "../components/profile/AdminSection";
import NotesSection from "../components/profile/NotesSection";
import SavedSections from "../components/profile/SavedSections";

// Brugerens egen side. Kræver login. Hver boks er sin egen komponent
function ProfilePage() {
  const { userId } = facade.getTokenData();
  const { theme, toggleTheme } = useTheme();
  const isAdmin = facade.isAdmin();

  return (
    <main className="profile-page" data-theme={theme}>
      <div className="profile-header">
        <h1>Min side</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      {isAdmin && <AdminSection />}
      <div className="profile-dashboard">
        <NotesSection userId={userId} />
        <SavedSections userId={userId} />
      </div>
    </main>
  );
}

export default ProfilePage;
