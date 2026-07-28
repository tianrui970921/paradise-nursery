import { useSelector, useDispatch } from 'react-redux'
import { removeItem, updateQuantity } from './CartSlice'
import Navbar from './Navbar'

// Parse a "$18" style cost string into a number.
const parseCost = (cost) => parseFloat(String(cost).substring(1))

function CartItem({ navigate }) {
  const cart = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  // Total number of plants in the cart (sum of all quantities).
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0)

  // Total cost of all items in the cart.
  const calculateTotalAmount = () =>
    cart.reduce((sum, item) => sum + parseCost(item.cost) * item.quantity, 0)

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }))
  }

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }))
    } else {
      // Dropping below 1 removes the plant from the cart.
      dispatch(removeItem(item.name))
    }
  }

  const handleRemove = (item) => {
    dispatch(removeItem(item.name))
  }

  const handleCheckout = () => {
    alert('Coming Soon! Checkout is not implemented yet.')
  }

  return (
    <div className="cart-page">
      <Navbar navigate={navigate} />

      <div className="cart-content">
        <div className="cart-summary">
          <h2>Your Cart</h2>
          <div>
            <p style={{ margin: 0 }}>
              Total plants: <strong>{totalQuantity}</strong>
            </p>
            <p style={{ margin: 0 }}>
              Total amount: <strong>${calculateTotalAmount().toFixed(2)}</strong>
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <p className="cart-empty">Your cart is empty. Add some plants! 🌱</p>
        ) : (
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-row" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="cart-row-info">
                  <h3>{item.name}</h3>
                  <p className="unit-price">Unit price: {item.cost}</p>
                </div>

                <div className="quantity-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Decrease ${item.name} quantity`}
                    onClick={() => handleDecrement(item)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-row-subtotal">
                  ${(parseCost(item.cost) * item.quantity).toFixed(2)}
                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="cart-actions">
          <button
            type="button"
            className="continue-btn"
            onClick={() => navigate('plants')}
          >
            Continue Shopping
          </button>
          <button type="button" className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
