import { useLocation, Link, Navigate } from 'react-router-dom'
import './OrderConfirmation.css'

// ─── Animated SVG checkmark ─────────────────────────────────────────────────
function AnimatedCheck() {
  return (
    <div className="oc-check-wrap" aria-hidden="true">
      <svg className="oc-check-svg" viewBox="0 0 52 52">
        <circle className="oc-check-circle" cx="26" cy="26" r="25" />
        <path className="oc-check-path" d="M14 27l8 8 16-16" />
      </svg>
    </div>
  )
}

// ─── What's Next steps ──────────────────────────────────────────────────────
function NextSteps({ email, shipDate, delivery, isExpress }) {
  const steps = [
    {
      icon: '📧',
      title: 'Confirmation email sent',
      body: `We've sent your order details and receipt to ${email}.`,
    },
    {
      icon: '🧁',
      title: `Baking begins on ${shipDate}`,
      body: 'Your muffins go into the oven the morning of your ship date — never a day before.',
    },
    {
      icon: '📦',
      title: `Arrives by ${delivery}`,
      body: `Shipped ${isExpress ? 'express (2-day)' : 'standard (3–5 days)'} in our insulated kraft box. Track your order using the link in your confirmation email.`,
    },
  ]
  return (
    <div className="oc-next">
      <h3 className="oc-next__heading">What happens next</h3>
      <div className="oc-next__steps">
        {steps.map(({ icon, title, body }) => (
          <div key={title} className="oc-next__step">
            <div className="oc-next__icon" aria-hidden="true">{icon}</div>
            <div className="oc-next__text">
              <p className="oc-next__title">{title}</p>
              <p className="oc-next__body">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function OrderConfirmation() {
  const { state } = useLocation()

  // If landed here without order state (e.g. direct URL), send home
  if (!state?.orderNumber) return <Navigate to="/" replace />

  const {
    orderNumber,
    firstName,
    email,
    shipDate,
    delivery,
    total,
    isExpress,
  } = state

  return (
    <main className="oc-page">
      <div className="container">
        <div className="oc-inner">

          {/* Animated checkmark */}
          <AnimatedCheck />

          {/* Header */}
          <span className="label oc-eyebrow">Order Confirmed</span>
          <h1 className="oc-heading">
            Thank you{firstName ? `, ${firstName}` : ''}!
          </h1>
          <p className="oc-sub">
            We've received your order and the bakers are standing by.
            A confirmation has been sent to <strong>{email}</strong>.
          </p>

          {/* Order details card */}
          <div className="oc-details" aria-label="Order summary">
            <div className="oc-details__grid">
              <div className="oc-detail">
                <p className="oc-detail__label">Order Number</p>
                <p className="oc-detail__value oc-detail__value--mono">{orderNumber}</p>
              </div>
              <div className="oc-detail">
                <p className="oc-detail__label">Order Total</p>
                <p className="oc-detail__value">${total}</p>
              </div>
              <div className="oc-detail">
                <p className="oc-detail__label">Ship Date</p>
                <p className="oc-detail__value">{shipDate}</p>
              </div>
              <div className="oc-detail">
                <p className="oc-detail__label">Estimated Delivery</p>
                <p className="oc-detail__value">{delivery}</p>
              </div>
            </div>
          </div>

          {/* What's next */}
          <NextSteps
            email={email}
            shipDate={shipDate}
            delivery={delivery}
            isExpress={isExpress}
          />

          {/* CTAs */}
          <div className="oc-ctas">
            <Link to="/shop" className="oc-cta-primary">Shop More Muffins</Link>
            <Link to="/"     className="oc-cta-ghost">Back to Home</Link>
          </div>

        </div>
      </div>
    </main>
  )
}
