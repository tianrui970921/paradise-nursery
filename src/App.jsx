import { useState } from 'react'
import AboutUs from './AboutUs'
import ProductList from './ProductList'
import CartItem from './CartItem'
import './App.css'

function App() {
  // Simple state-based navigation between the three pages.
  const [page, setPage] = useState('landing') // 'landing' | 'plants' | 'cart'

  const navigate = (target) => setPage(target)

  if (page === 'plants') {
    return <ProductList navigate={navigate} />
  }

  if (page === 'cart') {
    return <CartItem navigate={navigate} />
  }

  return (
    <div className="landing">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">Paradise Nursery</h1>
          <AboutUs />
          <button
            type="button"
            className="get-started-btn"
            onClick={() => navigate('plants')}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
