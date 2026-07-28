import { useSelector } from 'react-redux'

// Shared header shown on both the Product Listing and Cart pages.
// Provides navigation to all three pages and a live cart-count badge.
function Navbar({ navigate }) {
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  )

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('landing')}>
        <span className="cart-icon" aria-hidden="true">🌿</span>
        <div>
          <h2>Paradise Nursery</h2>
          <span>Where green dreams take root</span>
        </div>
      </div>

      <div className="navbar-links">
        <button type="button" className="nav-link" onClick={() => navigate('landing')}>
          Home
        </button>
        <button type="button" className="nav-link" onClick={() => navigate('plants')}>
          Plants
        </button>
        <button type="button" className="nav-link" onClick={() => navigate('cart')}>
          Cart
        </button>
        <div
          className="cart-icon-wrapper"
          onClick={() => navigate('cart')}
          role="button"
          aria-label={`Cart with ${totalItems} items`}
        >
          <span className="cart-icon" aria-hidden="true">🛒</span>
          <span className="cart-count">{totalItems}</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
