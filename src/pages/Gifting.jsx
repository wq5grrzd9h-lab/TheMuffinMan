import { useRef, useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { products, CARD_GRADIENTS } from '../data/products'
import './Gifting.css'

// ─── Intersection Observer (fire-once reveal) ────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, visible]
}

// ─── Static data ─────────────────────────────────────────────────────────────
const TIERS = [
  {
    id: 'gift-6',
    size: '6-Pack',
    name: 'The Tasting',
    price: 28,
    emoji: '🎀',
    headerGradient: 'linear-gradient(145deg, #DFB05A 0%, #C8922A 100%)',
    badge: null,
    desc: 'A handpicked selection of our most-loved classics — perfect for one, or two who share.',
    includes: [
      '2 Classic Blueberry',
      '2 Double Chocolate',
      '1 Brown Butter Banana',
      '1 Seasonal Surprise',
    ],
  },
  {
    id: 'gift-12',
    size: '12-Pack',
    name: 'The Celebration',
    price: 48,
    emoji: '🎉',
    headerGradient: 'linear-gradient(145deg, #C8922A 0%, #8C6440 100%)',
    badge: 'Most Popular',
    desc: 'A generous spread spanning classics and seasonal picks — ideal for a household or small team.',
    includes: [
      '4 Classic favourites',
      '4 Seasonal picks',
      '2 Gluten-free options',
      '2 Vegan options',
      'Handwritten gift card',
    ],
  },
  {
    id: 'gift-24',
    size: '24-Pack',
    name: 'The Statement',
    price: 88,
    emoji: '✨',
    headerGradient: 'linear-gradient(145deg, #2C1A0E 0%, #5C3D20 100%)',
    badge: 'Best Value',
    desc: 'Our most complete gift. Every category, every season, all in one beautifully packed box.',
    includes: [
      '8 Classic favourites',
      '6 Seasonal picks',
      '5 Gluten-free options',
      '5 Vegan options',
      'Handwritten gift card',
      'Custom ribbon & packaging',
    ],
  },
]

const TESTIMONIALS = [
  {
    quote: 'Sent a Celebration Box to my team after a big product launch. The messages I got back were better than any corporate swag I\'ve ever given.',
    name: 'Sarah L.',
    detail: 'Head of Product, New York',
    initials: 'SL',
  },
  {
    quote: 'I\'ve ordered four times this year — birthdays, thank-yous, housewarmings. Every single time it feels personal. They never miss.',
    name: 'Marcus T.',
    detail: 'Repeat customer since 2024',
    initials: 'MT',
  },
  {
    quote: 'We ordered 40 Tasting boxes for a client event. The process was smooth, the muffins arrived perfect, and the feedback was overwhelming.',
    name: 'Jennifer K.',
    detail: 'Events Manager, Chicago',
    initials: 'JK',
  },
]

// ─── Shared inline SVG ───────────────────────────────────────────────────────
function CheckIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 12 9 17 20 7" />
    </svg>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1 — Hero
// ═══════════════════════════════════════════════════════════════════════════
function GiftingHero() {
  return (
    <section className="gift-hero" aria-label="Gifting hero">
      <div className="gift-hero__bg" aria-hidden="true" />
      <div className="gift-hero__inner container container--lg">
        <div className="gift-hero__eyebrow">
          <span className="label">For Every Occasion</span>
        </div>
        <h1 className="gift-hero__title">
          Give the Gift of
          <br />
          <em>Fresh-Baked Joy.</em>
        </h1>
        <p className="gift-hero__sub">
          Curated gift boxes, built-to-order bundles, and corporate gifting — all
          baked fresh the morning they ship, packed with care, and guaranteed to delight.
        </p>
        <div className="gift-hero__ctas">
          <a href="#gift-boxes" className="gift-hero__cta-primary">Shop Gift Boxes</a>
          <a href="#build-box"  className="gift-hero__cta-ghost">Build Your Own</a>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2 — Gift Box Tiers
// ═══════════════════════════════════════════════════════════════════════════
function TierCard({ tier, featured }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({
      id:          tier.id,
      name:        `${tier.name} Gift Box (${tier.size})`,
      category:    'Gift Box',
      price:       tier.price,
      description: tier.desc,
      emoji:       tier.emoji,
      colorIndex:  featured ? 0 : tier.id === 'gift-6' ? 2 : 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const btnClass = added
    ? 'tier-card__btn tier-card__btn--added'
    : featured
    ? 'tier-card__btn tier-card__btn--featured'
    : 'tier-card__btn tier-card__btn--default'

  return (
    <article className={`tier-card${featured ? ' tier-card--featured' : ''}`}>
      {/* Colored header */}
      <div className="tier-card__header" style={{ background: tier.headerGradient }}>
        {tier.badge && (
          <span className={`tier-card__badge tier-card__badge--${tier.badge === 'Most Popular' ? 'popular' : 'value'}`}>
            {tier.badge}
          </span>
        )}
        <span className="tier-card__emoji" aria-hidden="true">{tier.emoji}</span>
      </div>

      {/* Body */}
      <div className="tier-card__body">
        <div>
          <p className="tier-card__size">{tier.size}</p>
          <h3 className="tier-card__name">{tier.name}</h3>
        </div>

        <div className="tier-card__price">
          <span className="tier-card__price-main">${tier.price}</span>
          <span className="tier-card__price-unit">/ box</span>
        </div>

        <p className="tier-card__desc">{tier.desc}</p>

        <div>
          <p className="tier-card__includes-label">What's included</p>
          <ul className="tier-card__list" aria-label={`Contents of ${tier.name}`}>
            {tier.includes.map(item => (
              <li key={item} className="tier-card__list-item">{item}</li>
            ))}
          </ul>
        </div>

        <div className="tier-card__cta">
          <button className={btnClass} onClick={handleAdd} aria-live="polite">
            {added ? 'Added to cart ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

function GiftBoxTiers() {
  const [ref, visible] = useInView(0.08)
  return (
    <section id="gift-boxes" className="gift-tiers section" aria-labelledby="tiers-heading">
      <div className="container">
        <div ref={ref} className={`gift-section-header g-reveal${visible ? ' visible' : ''}`}>
          <span className="label">Curated Boxes</span>
          <h2 id="tiers-heading" className="gift-section-title">Gift Box Options</h2>
          <p className="gift-section-sub">
            Every box ships in our signature insulated kraft packaging with a handwritten note.
            Arrives fresh — guaranteed.
          </p>
        </div>

        <div className={`gift-tiers__grid g-reveal${visible ? ' visible' : ''}`}
             style={{ transitionDelay: '120ms' }}>
          {TIERS.map((tier, i) => (
            <TierCard key={tier.id} tier={tier} featured={i === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3 — Custom Builder
// ═══════════════════════════════════════════════════════════════════════════
const MAX_PICKS = 6

function FlavorTile({ product, selected, maxed, onToggle }) {
  const isMaxed = maxed && !selected
  return (
    <button
      type="button"
      className={[
        'builder-tile',
        selected ? 'builder-tile--selected' : '',
        isMaxed   ? 'builder-tile--maxed'    : '',
      ].filter(Boolean).join(' ')}
      onClick={() => !isMaxed && onToggle(product.id)}
      aria-pressed={selected}
      aria-label={`${product.name}${selected ? ' (selected)' : ''}`}
      aria-disabled={isMaxed}
    >
      <div className="builder-tile__img"
           style={{ background: CARD_GRADIENTS[product.colorIndex] }}>
        <span className="builder-tile__emoji" aria-hidden="true">{product.emoji}</span>
        {/* Checkmark overlay — only shown when selected */}
        <div className="builder-tile__check-overlay" aria-hidden="true">
          <CheckIcon className="builder-tile__check-icon" />
        </div>
      </div>
      <div className="builder-tile__info">
        <p className="builder-tile__name">{product.name}</p>
        <p className="builder-tile__price">${product.price.toFixed(2)} each</p>
      </div>
    </button>
  )
}

function BuilderSection() {
  const { addItem } = useCart()
  const [selected, setSelected] = useState([])  // array of product IDs
  const [boxState, setBoxState] = useState('idle') // 'idle' | 'done'
  const [ref, visible] = useInView(0.06)

  const count  = selected.length
  const maxed  = count >= MAX_PICKS
  const filled = count === MAX_PICKS

  function toggle(id) {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
    setBoxState('idle')
  }

  function handleAddBox() {
    if (!filled) return
    selected.forEach(id => {
      const product = products.find(p => p.id === id)
      if (product) addItem(product)
    })
    setBoxState('done')
    setTimeout(() => {
      setBoxState('idle')
      setSelected([])
    }, 2200)
  }

  function handleReset() {
    setSelected([])
    setBoxState('idle')
  }

  return (
    <section id="build-box" className="builder section" aria-labelledby="builder-heading">
      <div className="container">
        <div ref={ref} className={`gift-section-header g-reveal${visible ? ' visible' : ''}`}>
          <span className="label">Mix &amp; Match</span>
          <h2 id="builder-heading" className="gift-section-title">Build Your Own Box</h2>
          <p className="gift-section-sub">
            Choose any 6 flavours from our full menu — we'll bake them all fresh
            the morning they ship.
          </p>
        </div>

        <div className={`builder__body g-reveal${visible ? ' visible' : ''}`}
             style={{ transitionDelay: '100ms' }}>

          {/* Progress slots */}
          <div className="builder-progress" aria-live="polite" aria-atomic="true">
            <div className="builder-slots" aria-label={`${count} of ${MAX_PICKS} flavours selected`}>
              {[...Array(MAX_PICKS)].map((_, i) => (
                <div
                  key={i}
                  className={`builder-slot${i < count ? ' builder-slot--filled' : ''}`}
                  aria-hidden="true"
                >
                  {i < count && <CheckIcon className="builder-slot__check" />}
                </div>
              ))}
            </div>
            <p className={`builder-count${filled ? ' builder-count--complete' : ''}`}>
              <strong>{count}</strong> of {MAX_PICKS} flavours selected
            </p>
          </div>

          {/* Flavor grid */}
          <div className="builder-grid" role="group" aria-label="Select your muffin flavours">
            {products.map(product => (
              <FlavorTile
                key={product.id}
                product={product}
                selected={selected.includes(product.id)}
                maxed={maxed}
                onToggle={toggle}
              />
            ))}
          </div>

          {/* Footer CTA */}
          <div className="builder-footer">
            <button
              className={`builder-add-btn ${
                boxState === 'done'
                  ? 'builder-add-btn--done'
                  : filled
                  ? 'builder-add-btn--active'
                  : 'builder-add-btn--inactive'
              }`}
              onClick={handleAddBox}
              disabled={!filled || boxState === 'done'}
              aria-live="polite"
            >
              {boxState === 'done'
                ? 'Box added to cart ✓'
                : filled
                ? `Add Custom Box to Cart`
                : `Select ${MAX_PICKS - count} more ${MAX_PICKS - count === 1 ? 'flavour' : 'flavours'}`}
            </button>

            {count > 0 && boxState !== 'done' && (
              <button className="builder-reset-btn" onClick={handleReset}>
                Clear selection
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4 — Corporate Callout
// ═══════════════════════════════════════════════════════════════════════════
function CorporateCallout() {
  const [ref, visible] = useInView(0.2)
  return (
    <section className="corp-callout" aria-labelledby="corp-heading">
      <div ref={ref}
           className={`corp-callout__inner container g-reveal${visible ? ' visible' : ''}`}>
        <div className="corp-callout__text">
          <p className="label corp-callout__eyebrow">Corporate &amp; Events</p>
          <h2 id="corp-heading" className="corp-callout__heading">
            Ordering for a team or event?
          </h2>
          <p className="corp-callout__sub">
            We handle orders of 24+ boxes with custom packaging, branded ribbon,
            and a dedicated account manager to make large gifting effortless.
          </p>
        </div>
        <div className="corp-callout__action">
          <a href="mailto:gifting@themuffinman.com" className="corp-callout__link">
            Contact Our Team
          </a>
          <p className="corp-callout__email">
            Or email us directly at{' '}
            <a href="mailto:gifting@themuffinman.com">gifting@themuffinman.com</a>
          </p>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5 — Testimonials
// ═══════════════════════════════════════════════════════════════════════════
function TestimonialCard({ t, delay }) {
  return (
    <figure className="testimonial-card" style={{ transitionDelay: delay }}>
      <p className="testimonial-card__mark" aria-hidden="true">&ldquo;</p>
      <blockquote className="testimonial-card__quote">
        <p>{t.quote}</p>
      </blockquote>
      <figcaption className="testimonial-card__footer">
        <div className="testimonial-card__avatar" aria-hidden="true">
          {t.initials}
        </div>
        <div>
          <p className="testimonial-card__author">{t.name}</p>
          <p className="testimonial-card__detail">{t.detail}</p>
        </div>
      </figcaption>
    </figure>
  )
}

function Testimonials() {
  const [ref, visible] = useInView(0.1)
  return (
    <section className="testimonials section" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="gift-section-header">
          <span className="label">Kind Words</span>
          <h2 id="testimonials-heading" className="gift-section-title">
            From People Who've Sent the Box
          </h2>
        </div>

        <div ref={ref}
             className={`testimonials__grid g-reveal${visible ? ' visible' : ''}`}>
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard
              key={t.name}
              t={t}
              delay={`${i * 100}ms`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════════════════════
export default function Gifting() {
  return (
    <main>
      <GiftingHero />
      <GiftBoxTiers />
      <BuilderSection />
      <CorporateCallout />
      <Testimonials />
    </main>
  )
}
