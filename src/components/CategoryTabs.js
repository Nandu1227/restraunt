import '../App.css'

const CategoryTabs = ({categories, activeId, onChange}) => (
  <div className="tabs-container">
    {categories.map(cat => (
      <button
        type="button"
        key={cat.menu_category_id}
        className={activeId === cat.menu_category_id ? 'tab active' : 'tab'}
        onClick={() => onChange(cat.menu_category_id)}
      >
        {cat.menu_category}
      </button>
    ))}
  </div>
)

export default CategoryTabs
