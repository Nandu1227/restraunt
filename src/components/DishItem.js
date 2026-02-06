const DishItem = ({dish, count, onAdd, onRemove}) => {
  const isVeg = dish.dish_Type === 2

  return (
    <div className="dish-card">
      <span className={isVeg ? 'veg' : 'non-veg'} />
      <div className="dish-info">
        <h3>{dish.dish_name}</h3>
        <p className="price">
          {dish.dish_currency} {dish.dish_price}
        </p>
        <p className="description">{dish.dish_description}</p>

        <div className="dish-actions">
          <button onClick={() => onRemove(dish.dish_id)}>-</button>
          <span>{count}</span>
          <button onClick={() => onAdd(dish.dish_id)}>+</button>
        </div>

        {dish.addonCat.length > 0 && (
          <p className="custom-text">Customizations available</p>
        )}
      </div>
      <p className="calories">{dish.dish_calories} calories</p>
      <img className="image" src={dish.dish_image} />
    </div>
  )
}

export default DishItem
