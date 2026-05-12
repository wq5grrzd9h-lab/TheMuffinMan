import { createContext, useContext, useReducer, useEffect } from 'react'

// ─── Action types ───────────────────────────────────────────────────────────
const ADD        = 'ADD'
const REMOVE     = 'REMOVE'
const UPDATE_QTY = 'UPDATE_QTY'
const CLEAR      = 'CLEAR'

// ─── Reducer ────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case ADD: {
      const existing = state.find(i => i.id === action.product.id)
      if (existing) {
        return state.map(i =>
          i.id === action.product.id
            ? { ...i, qty: Math.min(24, i.qty + 1) }
            : i
        )
      }
      return [...state, { ...action.product, qty: 1 }]
    }
    case REMOVE:
      return state.filter(i => i.id !== action.id)

    case UPDATE_QTY: {
      const next = action.qty
      if (next <= 0) return state.filter(i => i.id !== action.id)
      return state.map(i =>
        i.id === action.id ? { ...i, qty: Math.min(24, next) } : i
      )
    }
    case CLEAR:
      return []

    default:
      return state
  }
}

// ─── localStorage helpers ───────────────────────────────────────────────────
const STORAGE_KEY = 'tmm_cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // storage quota exceeded or private-mode restriction — fail silently
  }
}

// ─── Context ────────────────────────────────────────────────────────────────
const CartContext = createContext(null)

export function CartProvider({ children }) {
  // Lazy initialiser reads from localStorage once on mount
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  // Keep localStorage in sync after every change
  useEffect(() => {
    saveCart(items)
  }, [items])

  // Derived values
  const count    = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)

  // Actions — named to match both existing callers (addItem/removeItem)
  // and the full requested API (addToCart / removeFromCart / updateQuantity / clearCart)
  function addItem(product)          { dispatch({ type: ADD, product }) }
  function removeItem(id)            { dispatch({ type: REMOVE, id }) }
  function updateQuantity(id, qty)   { dispatch({ type: UPDATE_QTY, id, qty }) }
  function clearCart()               { dispatch({ type: CLEAR }) }

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, addItem, removeItem, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
