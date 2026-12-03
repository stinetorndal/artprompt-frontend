import { getCategoryName } from "../prompts/CategoryNames";

// Dropdown med kategorier. Bruges to gange på Ordprompter
function CategorySelect({ id, label, value, onChange, categories }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Vælg kategori</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {getCategoryName(category)}
          </option>
        ))}
      </select>
    </>
  );
}

export default CategorySelect;
