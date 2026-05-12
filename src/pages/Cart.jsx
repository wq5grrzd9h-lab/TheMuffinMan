import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CARD_GRADIENTS } from '../data/products'
import './Cart.css'

// ─── Valid promo codes ──────────────────────────────────────────────────────
const PROMOS = {
  FRESHBATCH: { label: 'FRESHBATCH', amount: 3.00, type: 'flat' },
  FIRSTBOX:   { label: 'FIRSTBOX',   amount: 5.99, type: 'shipping' },
}

// ─── SVG icons ──────────────────────────────────────────────────────────────
const svg = (children) => (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
)

const TrashIcon = svg(
  <>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </>
)

// ─── CartItem ────────────────────────────────────────────────────────────────
function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <div className="cart-item">
      {/* Image */}
      <div
        className="cart-item__image"
        style={{ background: CARD_GRADIENTS[item.colorIndex] }}
        role="img"
        aria-label={item.name}
      >
        <span className="cart-item__emoji" aria-hidden="true">{item.emoji}</span>
      </div>

      {/* Body */}
      <div className="cart-item__body">
        <div className="cart-item__top">
          <div className="cart-item__meta">
            <p className="cart-item__category">{item.category}</p>
            <h3 className="cart-item__name">{item.name}</h3>
            <p className="cart-item__unit">${item.price.toFixed(2)} each</p>
          </div>
          <button
            className="cart-item__remove"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name} from cart`}
          >
            <TrashIcon />
          </button>
        </div>

        <div className="cart-item__bottom">
          {/* Quantity stepper */}
          <div className="cart-qty" role="group" aria-label={`Quantity for ${item.name}`}>
            <button
              className="cart-qty__btn"
              onClick={() => updateQuantity(item.id, item.qty - 1)}
              disabled={item.qty === 1}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="cart-qty__count" aria-live="polite" aria-atomic="true">
              {item.qty}
            </span>
            <button
              className="cart-qty__btn"
              onClick={() => updateQuantity(item.id, item.qty + 1)}
              disabled={item.qty === 24}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <p className="cart-item__price">${(item.price * item.qty).toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}

// ─── Empty state ─────────────────────────────────────────────────────────────
function EmptyCart() {
  return (
    <div className="cart-empty">
      <div className="cart-empty__visual" aria-hidden="true">
        <span className="cart-empty__emoji">🧺</span>
      </div>
      <h2 className="cart-empty__heading">Your box is empty.</h2>
      <p className="cart-empty__sub">
        All the good stuff is still in the oven — head back to the shop
        and fill it up.
      </p>
      <Link to="/shop" className="cart-empty__cta">Shop All Muffins</Link>
    </div>
  )
}

// ─── Order summary ────────────────────────────────────────────────────────────
function OrderSummary({ subtotal, count, clearCart }) {
  const [code, setCode]         = useState('')
  const [promo, setPromo]       = useState(null)   // applied promo object or null
  const [promoStatus, setStatus] = useState('idle') // 'idle' | 'applied' | 'invalid'

  const discount  = promo ? promo.amount : 0
  const baseShip  = subtotal >= 40 ? 0 : 5.99
  const shipping  = promo?.type === 'shipping' ? 0 : baseShip
  const total     = Math.max(0, subtotal - (promo?.type === 'flat' ? discount : 0) + shipping)
  const pct       = Math.min(100, (subtotal / 40) * 100)
  const toFree    = Math.max(0, 40 - subtotal).toFixed(2)

  function handleApply(e) {
    e.preventDefault()
    const key = code.trim().toUpperCase()
    if (PROMOS[key] && !promo) {
      setPromo(PROMOS[key])
      setStatus('applied')
    } else if (promo) {
      // already applied — no-op shown as "already applied"
      setStatus('applied')
    } else {
      setPromo(null)
      setStatus('invalid')
    }
  }

  function handleRemovePromo() {
    setPromo(null)
    setStatus('idle')
    setCode('')
  }

  return (
    <div className="cart-summary">
      <h2 className="cart-summary__heading">Order Summary</h2>

      {/* Line items */}
      <div className="cart-summary__rows">
        <div className="cart-summary__row">
          <span>Subtotal ({count} {count === 1 ? 'item' : 'items'})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {promo?.type === 'flat' && (
          <div className="cart-summary__row cart-summary__row--discount">
            <span>Promo ({promo.label})</span>
            <span>−${promo.amount.toFixed(2)}</span>
          </div>
        )}

        <div className="cart-summary__row">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>

        {/* Free-shipping progress (only when no shipping promo and not yet free) */}
        {shipping > 0 && promo?.type !== 'shipping' && (
          <div className="shipping-progress">
            <div className="shipping-progress__bar">
              <div className="shipping-progress__fill" style={{ width: `${pct}%` }} />
            </div>
            <p className="shipping-progress__text">
              Add <strong>${toFree}</strong> more for free shipping
            </p>
          </div>
        )}
        {(shipping === 0 && subtotal > 0) && (
          <div className="shipping-progress">
            <div className="shipping-progress__bar">
              <div className="shipping-progress__fill" style={{ width: '100%' }} />
            </div>
            <p className="shipping-progress__text shipping-progress__text--free">
              ✓ Free shipping unlocked
            </p>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="cart-summary__total">
        <span>Estimated total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {/* Promo code */}
      <div className="cart-promo">
        <label className="cart-promo__label" htmlFor="promo-input">Promo Code</label>
        <form className="cart-promo__row" onSubmit={handleApply}>
          <input
            id="promo-input"
            className={`cart-promo__input${
              promoStatus === 'applied' ? ' cart-promo__input--applied' :
              promoStatus === 'invalid' ? ' cart-promo__input--invalid' : ''
            }`}
            type="text"
            placeholder="Enter code"
            value={code}
            onChange={e => { setCode(e.target.value); setStatus('idle') }}
            disabled={promoStatus === 'applied'}
            aria-describedby="promo-msg"
            spellCheck={false}
            autoCapitalize="characters"
          />
          {promoStatus === 'applied' ? (
            <button
              type="button"
              className="cart-promo__btn"
              onClick={handleRemovePromo}
            >
              Remove
            </button>
          ) : (
            <button type="submit" className="cart-promo__btn">
              Apply
            </button>
          )}
        </form>
        {promoStatus === 'applied' && (
          <p id="promo-msg" className="cart-promo__msg cart-promo__msg--ok">
            {promo?.type === 'flat'
              ? `$${promo.amount.toFixed(2)} off applied.`
              : 'Free shipping applied.'}
          </p>
        )}
        {promoStatus === 'invalid' && (
          <p id="promo-msg" className="cart-promo__msg cart-promo__msg--err">
            That code isn't valid. Try <em>FRESHBATCH</em>.
          </p>
        )}
      </div>

      {/* Checkout */}
      <button className="cart-checkout-btn" type="button">
        Proceed to Checkout →
      </button>

      <p className="cart-summary__reassurance">
        Secure checkout · Ships Mon–Wed · Free returns
      </p>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Cart() {
  const { items, count, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <main className="cart-page">
        <div className="container">
          <EmptyCart />
        </div>
      </main>
    )
  }

  return (
    <main className="cart-page">
      <div className="container">
        {/* Header */}
        <div className="cart-page-header">
          <h1 className="cart-page-title">Your Cart</h1>
          <span className="cart-page-count">
            {count} {count === 1 ? 'item' : 'items'}
          </span>
          <button className="cart-clear-btn" onClick={clearCart}>
            Clear all
          </button>
        </div>

        {/* Two-column layout */}
        <div className="cart-layout">
          {/* Left: item list */}
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
            <div className="cart-items__footer">
              <Link to="/shop" className="cart-continue">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right: order summary */}
          <div className="cart-summary-col">
            <OrderSummary subtotal={subtotal} count={count} clearCart={clearCart} />
          </div>
        </div>
      </div>
    </main>
  )
}
