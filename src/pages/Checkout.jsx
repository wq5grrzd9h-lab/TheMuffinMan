import { useState, Fragment } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { CARD_GRADIENTS } from '../data/products'
import './Checkout.css'

// ─── Date / format helpers ──────────────────────────────────────────────────
const DAYS_L   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS_S = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const MONTHS_L = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December']

function addBusinessDays(date, n) {
  const d = new Date(date)
  let added = 0
  while (added < n) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) added++
  }
  return d
}

function fmtDate(d) {
  return `${DAYS_L[d.getDay()]}, ${MONTHS_L[d.getMonth()]} ${d.getDate()}`
}

// Available Mon/Tue/Wed shipping dates — next 6 occurrences starting tomorrow
function getShippingDates() {
  const out = []
  const d = new Date()
  d.setDate(d.getDate() + 1)
  while (out.length < 6) {
    const day = d.getDay()
    if (day >= 1 && day <= 3) {
      out.push({
        value: d.toISOString().split('T')[0],
        label: `${DAYS_L[day]}, ${MONTHS_S[d.getMonth()]} ${d.getDate()}`,
      })
    }
    d.setDate(d.getDate() + 1)
  }
  return out
}
const SHIP_DATES = getShippingDates()

// ─── US States ──────────────────────────────────────────────────────────────
const US_STATES = [
  ['AL','Alabama'],    ['AK','Alaska'],       ['AZ','Arizona'],      ['AR','Arkansas'],
  ['CA','California'], ['CO','Colorado'],     ['CT','Connecticut'],  ['DE','Delaware'],
  ['FL','Florida'],    ['GA','Georgia'],      ['HI','Hawaii'],       ['ID','Idaho'],
  ['IL','Illinois'],   ['IN','Indiana'],      ['IA','Iowa'],         ['KS','Kansas'],
  ['KY','Kentucky'],   ['LA','Louisiana'],    ['ME','Maine'],        ['MD','Maryland'],
  ['MA','Massachusetts'],['MI','Michigan'],   ['MN','Minnesota'],    ['MS','Mississippi'],
  ['MO','Missouri'],   ['MT','Montana'],      ['NE','Nebraska'],     ['NV','Nevada'],
  ['NH','New Hampshire'],['NJ','New Jersey'], ['NM','New Mexico'],   ['NY','New York'],
  ['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],       ['OK','Oklahoma'],
  ['OR','Oregon'],     ['PA','Pennsylvania'], ['RI','Rhode Island'], ['SC','South Carolina'],
  ['SD','South Dakota'],['TN','Tennessee'],   ['TX','Texas'],        ['UT','Utah'],
  ['VT','Vermont'],    ['VA','Virginia'],     ['WA','Washington'],   ['WV','West Virginia'],
  ['WI','Wisconsin'],  ['WY','Wyoming'],      ['DC','Washington D.C.'],
]

// ─── Card / expiry formatters ───────────────────────────────────────────────
function fmtCard(v) {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
}
function fmtExpiry(v) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

// ─── Validation ─────────────────────────────────────────────────────────────
function validateStep(step, form) {
  const e = {}
  if (step === 1) {
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim())  e.lastName  = 'Required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email address'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim())    e.city    = 'Required'
    if (!form.state)          e.state   = 'Select a state'
    if (!form.zip.trim() || !/^\d{5}(-\d{4})?$/.test(form.zip.trim()))
      e.zip = 'Enter a valid ZIP code'
    if (!form.deliveryDate)   e.deliveryDate = 'Select a preferred ship date'
  }
  if (step === 3) {
    if (!form.nameOnCard.trim()) e.nameOnCard = 'Required'
    if (form.cardNumber.replace(/\s/g, '').length < 16)
      e.cardNumber = 'Enter a valid 16-digit card number'
    if (form.expiry.length < 5)  e.expiry = 'Enter MM/YY'
    if (form.cvv.length < 3)     e.cvv    = 'Enter 3 or 4 digits'
  }
  return e
}

// ─── Shared SVG icons ───────────────────────────────────────────────────────
const SVG = (paths) => (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
       strokeLinejoin="round" aria-hidden="true" {...props}>
    {paths}
  </svg>
)
const LockIcon  = SVG(<><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>)
const CheckMini = SVG(<polyline points="3 8 6.5 11.5 13 4.5" />)

// ─── Field wrapper ───────────────────────────────────────────────────────────
function Field({ id, label, error, children }) {
  return (
    <div className="ck-field">
      <label className="ck-label" htmlFor={id}>{label}</label>
      {children}
      {error && <p className="ck-field-error" role="alert">{error}</p>}
    </div>
  )
}

// ─── Step Indicator ──────────────────────────────────────────────────────────
function StepIndicator({ current }) {
  const steps = ['Contact', 'Delivery', 'Payment']
  return (
    <nav className="ck-steps" aria-label="Checkout progress">
      {steps.map((label, i) => {
        const n      = i + 1
        const done   = n < current
        const active = n === current
        return (
          <Fragment key={n}>
            <div className={`ck-step${done ? ' ck-step--done' : ''}${active ? ' ck-step--active' : ''}`}>
              <div className="ck-step__circle" aria-label={done ? `${label} complete` : label}>
                {done
                  ? <CheckMini style={{ width: 14, height: 14 }} />
                  : <span>{n}</span>
                }
              </div>
              <span className="ck-step__label" aria-current={active ? 'step' : undefined}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`ck-step-line${done ? ' ck-step-line--done' : ''}`} aria-hidden="true" />
            )}
          </Fragment>
        )
      })}
    </nav>
  )
}

// ─── Step 1: Contact & Shipping ──────────────────────────────────────────────
function ShippingStep({ form, update, errors }) {
  const inp = (field) => `ck-input${errors[field] ? ' ck-input--err' : ''}`
  return (
    <div className="ck-form-section">
      <h2 className="ck-section-title">Contact & Shipping</h2>

      <div className="ck-grid ck-grid--2">
        <Field id="firstName" label="First name" error={errors.firstName}>
          <input id="firstName" autoComplete="given-name" placeholder="Jane"
            className={inp('firstName')} value={form.firstName}
            onChange={e => update('firstName', e.target.value)} />
        </Field>
        <Field id="lastName" label="Last name" error={errors.lastName}>
          <input id="lastName" autoComplete="family-name" placeholder="Smith"
            className={inp('lastName')} value={form.lastName}
            onChange={e => update('lastName', e.target.value)} />
        </Field>
      </div>

      <Field id="email" label="Email address" error={errors.email}>
        <input id="email" type="email" autoComplete="email" placeholder="jane@example.com"
          className={inp('email')} value={form.email}
          onChange={e => update('email', e.target.value)} />
      </Field>

      <Field id="address" label="Street address" error={errors.address}>
        <input id="address" autoComplete="street-address" placeholder="123 Bakery Lane"
          className={inp('address')} value={form.address}
          onChange={e => update('address', e.target.value)} />
      </Field>

      <Field id="apt" label="Apt / Suite / Unit (optional)">
        <input id="apt" autoComplete="address-line2" placeholder="Apt 4B"
          className="ck-input" value={form.apt}
          onChange={e => update('apt', e.target.value)} />
      </Field>

      <div className="ck-grid ck-grid--city">
        <Field id="city" label="City" error={errors.city}>
          <input id="city" autoComplete="address-level2" placeholder="New York"
            className={inp('city')} value={form.city}
            onChange={e => update('city', e.target.value)} />
        </Field>
        <Field id="state" label="State" error={errors.state}>
          <select id="state" autoComplete="address-level1"
            className={`ck-input ck-select${errors.state ? ' ck-input--err' : ''}`}
            value={form.state} onChange={e => update('state', e.target.value)}>
            <option value="">State</option>
            {US_STATES.map(([abbr, name]) => (
              <option key={abbr} value={abbr}>{name}</option>
            ))}
          </select>
        </Field>
        <Field id="zip" label="ZIP code" error={errors.zip}>
          <input id="zip" autoComplete="postal-code" placeholder="10001"
            inputMode="numeric" maxLength={10}
            className={inp('zip')} value={form.zip}
            onChange={e => update('zip', e.target.value)} />
        </Field>
      </div>

      <Field id="deliveryDate" label="Preferred ship date" error={errors.deliveryDate}>
        <select id="deliveryDate"
          className={`ck-input ck-select${errors.deliveryDate ? ' ck-input--err' : ''}`}
          value={form.deliveryDate} onChange={e => update('deliveryDate', e.target.value)}>
          <option value="">Select a date</option>
          {SHIP_DATES.map(d => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>
        <p className="ck-field-hint">
          We bake fresh the morning of your ship date · Mon, Tue &amp; Wed only
        </p>
      </Field>
    </div>
  )
}

// ─── Step 2: Delivery Options ────────────────────────────────────────────────
function DeliveryStep({ form, update, subtotal }) {
  const isFree = subtotal >= 40
  return (
    <div className="ck-form-section">
      <h2 className="ck-section-title">Delivery Options</h2>
      <p className="ck-section-sub">Choose how your order travels to you.</p>

      <div className="delivery-opts">
        <button type="button" aria-pressed={form.deliveryOption === 'standard'}
          className={`delivery-opt${form.deliveryOption === 'standard' ? ' delivery-opt--active' : ''}`}
          onClick={() => update('deliveryOption', 'standard')}>
          <span className="delivery-opt__radio" aria-hidden="true" />
          <div className="delivery-opt__body">
            <p className="delivery-opt__name">Standard Shipping</p>
            <p className="delivery-opt__desc">3–5 business days · arrives chilled in insulated packaging</p>
          </div>
          <p className="delivery-opt__price">
            {isFree
              ? <><s className="delivery-opt__strike">$5.99</s> Free</>
              : '$5.99'}
          </p>
        </button>

        <button type="button" aria-pressed={form.deliveryOption === 'express'}
          className={`delivery-opt${form.deliveryOption === 'express' ? ' delivery-opt--active' : ''}`}
          onClick={() => update('deliveryOption', 'express')}>
          <span className="delivery-opt__radio" aria-hidden="true" />
          <div className="delivery-opt__body">
            <p className="delivery-opt__name">Express 2-Day</p>
            <p className="delivery-opt__desc">2 business days · priority insulated packaging</p>
          </div>
          <p className="delivery-opt__price">$9.99</p>
        </button>
      </div>

      <Field id="giftMessage" label="Gift message (optional)">
        <textarea id="giftMessage" rows={4} maxLength={280}
          className="ck-input ck-textarea"
          placeholder="Write a personal note — we'll include it on a card in the box…"
          value={form.giftMessage}
          onChange={e => update('giftMessage', e.target.value)} />
        <p className="ck-field-hint">{form.giftMessage.length} / 280 characters</p>
      </Field>
    </div>
  )
}

// ─── Step 3: Payment ─────────────────────────────────────────────────────────
function PaymentStep({ form, update, errors }) {
  const inp = (field) => `ck-input${errors[field] ? ' ck-input--err' : ''}`
  return (
    <div className="ck-form-section">
      <h2 className="ck-section-title">Payment</h2>
      <p className="ck-section-sub">Your information is encrypted and never stored on our servers.</p>

      <Field id="cardNumber" label="Card number" error={errors.cardNumber}>
        <input id="cardNumber" type="tel" inputMode="numeric" autoComplete="cc-number"
          placeholder="0000 0000 0000 0000" maxLength={19}
          className={`${inp('cardNumber')} ck-input--mono`}
          value={form.cardNumber}
          onChange={e => update('cardNumber', fmtCard(e.target.value))} />
      </Field>

      <div className="ck-grid ck-grid--2">
        <Field id="expiry" label="Expiry date" error={errors.expiry}>
          <input id="expiry" type="tel" inputMode="numeric" autoComplete="cc-exp"
            placeholder="MM / YY" maxLength={5}
            className={`${inp('expiry')} ck-input--mono`}
            value={form.expiry}
            onChange={e => update('expiry', fmtExpiry(e.target.value))} />
        </Field>
        <Field id="cvv" label="Security code" error={errors.cvv}>
          <input id="cvv" type="tel" inputMode="numeric" autoComplete="cc-csc"
            placeholder="CVV" maxLength={4}
            className={`${inp('cvv')} ck-input--mono`}
            value={form.cvv}
            onChange={e => update('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))} />
        </Field>
      </div>

      <Field id="nameOnCard" label="Name on card" error={errors.nameOnCard}>
        <input id="nameOnCard" autoComplete="cc-name" placeholder="Jane Smith"
          className={inp('nameOnCard')} value={form.nameOnCard}
          onChange={e => update('nameOnCard', e.target.value)} />
      </Field>

      <div className="ck-security-note">
        <LockIcon style={{ width: 13, height: 13 }} />
        <span>256-bit SSL encryption · Card details are never stored</span>
      </div>
    </div>
  )
}

// ─── Right column: order summary ─────────────────────────────────────────────
function CheckoutSummary({ items, subtotal, shipping, total }) {
  const count = items.reduce((s, i) => s + i.qty, 0)
  return (
    <div className="ck-summary">
      <div className="ck-summary__header">
        <h2 className="ck-summary__heading">Your Order</h2>
        <span className="ck-summary__count">{count} {count === 1 ? 'item' : 'items'}</span>
      </div>

      <ul className="ck-summary-items" aria-label="Items in your order">
        {items.map(item => (
          <li key={item.id} className="ck-summary-item">
            <div className="ck-summary-item__img-wrap">
              <div className="ck-summary-item__img"
                style={{ background: CARD_GRADIENTS[item.colorIndex] }}
                role="img" aria-label={item.name}>
                <span className="ck-summary-item__emoji" aria-hidden="true">{item.emoji}</span>
              </div>
              <span className="ck-summary-item__qty" aria-label={`Quantity: ${item.qty}`}>
                {item.qty}
              </span>
            </div>
            <div className="ck-summary-item__info">
              <p className="ck-summary-item__name">{item.name}</p>
              <p className="ck-summary-item__price">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="ck-summary-totals">
        <div className="ck-total-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="ck-total-row">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="ck-total-row ck-total-row--grand">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <p className="ck-summary__reassurance">🔒 Secure checkout · Ships Mon – Wed</p>
    </div>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [step,    setStep]    = useState(1)
  const [placing, setPlacing] = useState(false)
  const [errors,  setErrors]  = useState({})
  const [form,    setForm]    = useState({
    // Step 1
    firstName: '', lastName: '', email: '',
    address: '', apt: '', city: '', state: '', zip: '', deliveryDate: '',
    // Step 2
    deliveryOption: 'standard', giftMessage: '',
    // Step 3
    cardNumber: '', expiry: '', cvv: '', nameOnCard: '',
  })

  // Must be after all hooks
  if (!items.length) return <Navigate to="/shop" replace />

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => { const next = { ...e }; delete next[field]; return next })
  }

  const shipping = form.deliveryOption === 'express' ? 9.99 : subtotal >= 40 ? 0 : 5.99
  const total    = subtotal + shipping

  function advance() {
    const errs = validateStep(step, form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep(s => s + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function retreat() {
    setErrors({})
    setStep(s => s - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function placeOrder() {
    const errs = validateStep(3, form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setPlacing(true)

    await new Promise(r => setTimeout(r, 1600)) // simulate payment processing

    const orderNumber = 'TMM-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const shipDate    = new Date(form.deliveryDate + 'T12:00:00')
    const deliveryDays = form.deliveryOption === 'express' ? 2 : 4
    const estDelivery  = addBusinessDays(shipDate, deliveryDays)

    clearCart()
    navigate('/order-confirmation', {
      state: {
        orderNumber,
        firstName:  form.firstName,
        email:      form.email,
        shipDate:   fmtDate(shipDate),
        delivery:   fmtDate(estDelivery),
        total:      total.toFixed(2),
        isExpress:  form.deliveryOption === 'express',
      },
      replace: true,
    })
  }

  return (
    <main className="ck-page">
      <div className="container">
        <div className="ck-layout">

          {/* Left — form */}
          <div className="ck-left">
            <StepIndicator current={step} />

            {/* key triggers the slide-in animation on every step change */}
            <div key={step} className="ck-step-content">
              {step === 1 && <ShippingStep form={form} update={update} errors={errors} />}
              {step === 2 && <DeliveryStep form={form} update={update} subtotal={subtotal} />}
              {step === 3 && <PaymentStep  form={form} update={update} errors={errors} />}
            </div>

            <div className="ck-nav">
              <div className="ck-nav__left">
                {step > 1 && (
                  <button className="ck-nav__back" onClick={retreat} disabled={placing}>
                    ← Back
                  </button>
                )}
              </div>
              <div className="ck-nav__right">
                {step < 3
                  ? <button className="ck-nav__next" onClick={advance}>Continue →</button>
                  : (
                    <button
                      className={`ck-nav__place${placing ? ' ck-nav__place--loading' : ''}`}
                      onClick={placeOrder}
                      disabled={placing}
                    >
                      <LockIcon style={{ width: 14, height: 14 }} />
                      {placing ? 'Processing…' : 'Place Order'}
                    </button>
                  )}
              </div>
            </div>
          </div>

          {/* Right — order summary */}
          <div className="ck-right">
            <CheckoutSummary
              items={items}
              subtotal={subtotal}
              shipping={shipping}
              total={total}
            />
          </div>

        </div>
      </div>
    </main>
  )
}
