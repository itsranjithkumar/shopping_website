# Shopping Website

A simple shopping website built with React that uses the FakeStoreAPI to display products, add them to cart, and complete purchases.

## Features

- **Product List**: Fetches and displays products from fakestoreapi.com
- **Add to Cart**: Add products to shopping cart with quantity management
- **Cart Management**: View cart items, update quantities, remove items
- **Checkout Flow**: Simple checkout form to complete purchases
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
shopping_website/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── ProductList.js  # Displays products from API
│   │   ├── ProductList.css
│   │   ├── Cart.js         # Cart and checkout component
│   │   └── Cart.css
│   ├── App.js              # Main app component with cart state
│   ├── App.css
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
└── README.md
```

## How It Works - Step by Step

### 1. App.js (Main Component)
- Holds the cart state using `useState` hook
- Passes cart functions (`addToCart`, `removeFromCart`, `updateQuantity`) to child components
- Calculates total price of cart items

### 2. ProductList.js
- Uses `useEffect` hook to fetch products from `https://fakestoreapi.com/products`
- Displays products in a grid layout
- Each product has an "Add to Cart" button

### 3. Cart.js
- Displays all items in the cart
- Allows quantity updates (+/- buttons)
- Remove items from cart
- Checkout form with name, email, and address fields
- Shows success message after purchase

## Setup Instructions

1. **Install dependencies**:
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Key React Concepts Used

- **useState**: For managing cart state, loading states, and form data
- **useEffect**: For fetching data from API when component mounts
- **Props**: For passing data and functions between components
- **Conditional Rendering**: For showing loading, error, and success states
- **map()**: For rendering lists of products and cart items

## API Used

- **FakeStoreAPI**: https://fakestoreapi.com/products
  - Free, open-source API for e-commerce data
  - Returns product data including id, title, price, description, category, and image