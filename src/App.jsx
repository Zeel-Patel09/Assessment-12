import { useState, createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

const CartContext = createContext()
const useCart = () => useContext(CartContext)

const products = [
  { id: 1, name: 'Wireless Earbuds', price: 49.99, img: '🎧', category: 'Electronics' },
  { id: 2, name: 'Smart Watch', price: 199.99, img: '⌚', category: 'Electronics' },
  { id: 3, name: 'Running Shoes', price: 89.99, img: '👟', category: 'Fashion' },
  { id: 4, name: 'Coffee Maker', price: 59.99, img: '☕', category: 'Home' },
  { id: 5, name: 'Backpack', price: 39.99, img: '🎒', category: 'Fashion' },
  { id: 6, name: 'Desk Lamp', price: 29.99, img: '💡', category: 'Home' },
]

function Home() {
  const { addToCart } = useCart()
  return (
    <div className="home">
      <div className="hero-banner">
        <h2>Summer Sale — Up to 50% Off</h2>
        <p>Shop the latest deals on electronics, fashion & more</p>
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-img">{p.img}</div>
            <span className="cat">{p.category}</span>
            <h3>{p.name}</h3>
            <p className="price">${p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart()
  if (cart.length === 0) return <div className="cart-empty"><h2>Your cart is empty</h2><Link to="/">Continue Shopping</Link></div>
  return (
    <div className="cart">
      <h2>Shopping Cart ({cart.length})</h2>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span className="item-img">{item.img}</span>
          <div className="item-info">
            <h4>{item.name}</h4>
            <p>${item.price}</p>
          </div>
          <div className="qty">
            <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
            <span>{item.qty}</span>
            <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
          </div>
          <span className="item-total">${(item.price * item.qty).toFixed(2)}</span>
          <button className="remove" onClick={() => removeFromCart(item.id)}>✕</button>
        </div>
      ))}
      <div className="cart-total">
        <strong>Total: ${total.toFixed(2)}</strong>
        <button className="checkout">Checkout</button>
      </div>
    </div>
  )
}

export default function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id) => setCart(cart.filter((i) => i.id !== id))
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setCart(cart.map((i) => i.id === id ? { ...i, qty } : i))
  }
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, total }}>
      <BrowserRouter>
        <div className="shop">
          <header>
            <Link to="/" className="logo">ShopEase</Link>
            <nav>
              <Link to="/">Products</Link>
              <Link to="/cart">Cart ({cartCount})</Link>
            </nav>
          </header>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartContext.Provider>
  )
}
