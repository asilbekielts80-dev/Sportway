import { ShoppingBag } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'

export default function Header({ theme, onToggleTheme, cartCount, onOpenCart }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">SPORTWAY</a>
        <div className="header-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button type="button" className="icon-button" onClick={onOpenCart} aria-label={`Savat, ${cartCount} ta mahsulot`}>
            <ShoppingBag size={20} aria-hidden="true" />
            {cartCount > 0 && <span className="badge" aria-hidden="true">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
