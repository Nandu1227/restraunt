import {FaShoppingCart} from 'react-icons/fa'
import '../App.css'

const Header = ({name, cartCount}) => (
  <header className="header">
    <h2>{name}</h2>
    <div className="cart">
      <FaShoppingCart size={22} />
      <span className="cart-count">{cartCount}</span>
    </div>
  </header>
)

export default Header
