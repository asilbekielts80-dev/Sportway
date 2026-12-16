import { Heart, Plus } from 'lucide-react'
import { formatPrice } from '../products.js'

export default function ProductCard({ product, isFavourite, onToggleFavourite, onAdd }) {
  return (
    <article className="card">
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          type="button"
          className={`fav-button${isFavourite ? ' is-active' : ''}`}
          onClick={() => onToggleFavourite(product.id)}
          aria-pressed={isFavourite}
          aria-label={isFavourite ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
        >
          <Heart size={18} aria-hidden="true" fill={isFavourite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-title">{product.name}</h3>
        <div className="card-footer">
          <span className="card-price">{formatPrice(product.price)}</span>
          <button type="button" className="add-button" onClick={() => onAdd(product.id)} aria-label={`${product.name} — savatga qo'shish`}>
            <Plus size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
