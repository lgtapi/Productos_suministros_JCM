export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onChange(cat.id)}
            className={`group flex items-center gap-2 rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-rider-orange bg-rider-orange text-asphalt"
                : "border-white/10 bg-steel text-steel-text hover:border-rider-orange/50 hover:text-ink"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
