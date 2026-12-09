import AddWordForm from "../admin/AddWordForm";

// Boksen, kun admin ser: tilføj nye ord til kategorierne
function AdminSection() {
  return (
    <section className="profile-section profile-admin">
      <h2>Admin: tilføj ord</h2>
      <AddWordForm />
    </section>
  );
}

export default AdminSection;
