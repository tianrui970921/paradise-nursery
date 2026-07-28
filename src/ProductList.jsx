import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from './CartSlice'
import Navbar from './Navbar'

// Plant catalog grouped into three categories (9 unique plants total).
const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$18',
      },
      {
        name: 'Peace Lily',
        image: 'https://images.pexels.com/photos/4505161/pexels-photo-4505161.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$22',
      },
      {
        name: 'Spider Plant',
        image: 'https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$15',
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: 'https://images.pexels.com/photos/776656/pexels-photo-776656.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$24',
      },
      {
        name: 'Rosemary',
        image: 'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$16',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image: 'https://images.pexels.com/photos/6597437/pexels-photo-6597437.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$28',
      },
      {
        name: 'Pothos',
        image: 'https://images.pexels.com/photos/2179205/pexels-photo-2179205.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$14',
      },
      {
        name: 'Aloe Vera',
        image: 'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=400',
        cost: '$19',
      },
    ],
  },
]

function ProductList({ navigate }) {
  const dispatch = useDispatch()
  // Track which plants have been added so we can disable their button.
  const [addedToCart, setAddedToCart] = useState({})

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant))
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }))
  }

  return (
    <div className="product-page">
      <Navbar navigate={navigate} />

      <div className="product-content">
        {plantCategories.map((group) => (
          <section className="category" key={group.category}>
            <h2 className="category-title">{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <div className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="product-card-body">
                    <p className="product-name">{plant.name}</p>
                    <p className="product-price">{plant.cost}</p>
                    <button
                      type="button"
                      className="add-to-cart-btn"
                      disabled={!!addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default ProductList
