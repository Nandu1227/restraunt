import {useEffect, useState} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishList from './components/DishList'

const API_URL =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [restaurant, setRestaurant] = useState(null)
  const [activeCategoryId, setActiveCategoryId] = useState('')
  const [cart, setCart] = useState({})

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setRestaurant(data[0])
        setActiveCategoryId(data[0].table_menu_list[0].menu_category_id)
      })
  }, [])

  if (!restaurant) return <h2 className="loader">Loading...</h2>

  const categories = restaurant.table_menu_list

  const activeCategory =
    categories.find(each => each.menu_category_id === activeCategoryId) ||
    categories[0]

  const addDish = id => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const removeDish = id => {
    setCart(prev => {
      if (!prev[id]) return prev
      const updated = {...prev}
      updated[id] -= 1
      if (updated[id] === 0) delete updated[id]
      return updated
    })
  }

  const cartCount = Object.values(cart).reduce((sum, value) => sum + value, 0)

  return (
    <>
      <Header name={restaurant.restaurant_name} cartCount={cartCount} />

      <CategoryTabs
        categories={categories}
        activeId={activeCategoryId}
        onChange={setActiveCategoryId}
      />

      {activeCategory && (
        <DishList
          dishes={activeCategory.category_dishes}
          cart={cart}
          onAdd={addDish}
          onRemove={removeDish}
        />
      )}
    </>
  )
}

export default App
