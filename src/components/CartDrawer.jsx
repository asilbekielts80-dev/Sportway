import { Minus, Plus, X } from 'lucide-react'
import { formatPrice, products } from '../products.js'

export default function CartDrawer({ open, cart, onClose, onChange }) {
  if (!open) return null
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
    .filter((item) => item.product)
  const total = items.reduce((sum, { product, qty }) => sum + product.price * qty, 0)

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Savat" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Savat</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Yopish">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {items.length === 0 ? (
          <p className="muted">Savat hozircha bo&apos;sh.</p>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="cart-item">
                <img src={product.image} alt="" />
                <div className="cart-info">
                  <p>{product.name}</p>
                  <p className="muted">{formatPrice(product.price)}</p>
                </div>
                <div className="qty">
                  <button type="button" onClick={() => onChange(product.id, qty - 1)} aria-label="Kamaytirish"><Minus size={16} aria-hidden="true" /></button>
                  <span aria-live="polite">{qty}</span>
                  <button type="button" onClick={() => onChange(product.id, qty + 1)} aria-label="Ko'paytirish"><Plus size={16} aria-hidden="true" /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="drawer-foot">
          <span>Jami</span>
          <strong>{formatPrice(total)}</strong>
        </div>
      </aside>
    </div>
  )
}
