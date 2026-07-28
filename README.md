# Paradise Nursery 🌿

**Paradise Nursery** is a React single-page shopping application for browsing houseplants and
managing a shopping cart. It is the final project for the IBM/Coursera React course, built with
**React**, **Redux Toolkit**, and **Vite**.

🌱 **Live app:** https://tianrui970921.github.io/paradise-nursery/

## Features

### Landing page
- Full-screen background image
- Company name and a paragraph about the company (`AboutUs`)
- A **Get Started** button that links to the product listing page

### Product listing page
- **9 unique houseplants** grouped into **3 categories** (Air Purifying, Aromatic, Low Maintenance)
- Each plant shows a thumbnail, name, and price
- **Add to Cart** button that adds the plant to the cart and then becomes **disabled**
- Header/navbar with **Home / Plants / Cart** navigation and a live cart-count badge

### Shopping cart page
- Displays the total number of plants and the total cost of all items
- Each item shows its thumbnail, name, unit price, and line subtotal
- **Increase / decrease** quantity buttons that update all totals and the header badge
- **Delete** button to remove an item
- **Continue Shopping** button (back to the product listing)
- **Checkout** button (shows a "Coming Soon" message)

## Tech stack

- [React 18](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) for cart state
- [Vite 5](https://vite.dev/) for the build tooling
- [gh-pages](https://www.npmjs.com/package/gh-pages) for deployment

## Project structure

```
src/
├── main.jsx        # App entry, wraps <App/> in the Redux <Provider>
├── store.js        # configureStore with the cart reducer
├── CartSlice.jsx   # Redux slice: addItem, removeItem, updateQuantity
├── App.jsx         # Landing page + state-based routing
├── App.css         # Landing background image + app styles
├── AboutUs.jsx     # Company description
├── Navbar.jsx      # Shared header with cart-count badge
├── ProductList.jsx # Categorized product grid + add-to-cart
└── CartItem.jsx    # Cart line items, totals, quantity controls
```

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173/paradise-nursery/)
npm run build    # production build into dist/
npm run deploy   # build and publish to the gh-pages branch
```
