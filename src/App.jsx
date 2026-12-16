import { useState } from 'react'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import { products } from './products.js'
import { useTheme } from './useTheme.js'

export default function App() {
  const { theme, toggle } = useTheme()
  const [cart, setCart] = useState({})
  const [favourites, setFavourites] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  const setQty = (id, qty) =>
    setCart((current) => {
      const next = { ...current }
      if (qty <= 0) delete next[id]
      else next[id] = Math.min(qty, 20)
      return next
    })

  const toggleFavourite = (id) =>
    setFavourites((current) => (current.includes(id) ? current.filter((f) => f !== id) : [...current, id]))

  return (
    <>
      <Header theme={theme} onToggleTheme={toggle} cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main>
        <section className="hero">
          <div className="container">
            <p className="eyebrow">Yangi mavsum kolleksiyasi</p>
            <h1 className="hero-title">Sport bilan yashang</h1>
            <p className="hero-text">Yugurish, futbol va fitnes uchun ishonchli kiyim hamda jihozlar — tez yetkazib berish bilan.</p>
            <a href="#catalog" className="primary-button">Katalogni ko&apos;rish</a>
          </div>
        </section>
        <section id="catalog" className="container catalog" aria-labelledby="catalog-title">
          <h2 id="catalog-title" className="section-title">Mashhur mahsulotlar</h2>
          <div className="grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavourite={favourites.includes(product.id)}
                onToggleFavourite={toggleFavourite}
                onAdd={(id) => setQty(id, (cart[id] ?? 0) + 1)}
              />
            ))}
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} SPORTWAY</div>
      </footer>
      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onChange={setQty} />
    </>
  )
}
