import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import '../styles/Membership.css'

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: { monthly: 49, annual: 39 },
    tagline: 'Start your journey',
    features: [
      'Gym access (6am – 10pm)',
      'Locker room & showers',
      '1 guest pass per month',
      'Mobile app access',
      'Access to cardio zone',
    ],
    cta: 'Get Started',
    popular: false,
    accent: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: { monthly: 89, annual: 71 },
    tagline: 'Most popular choice',
    features: [
      '24 / 7 gym access',
      'All group classes included',
      '2 PT sessions per month',
      'Nutrition & meal guide',
      'Towel & locker service',
      'Priority class booking',
    ],
    cta: 'Join Pro',
    popular: true,
    accent: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    price: { monthly: 149, annual: 119 },
    tagline: 'The ultimate experience',
    features: [
      'Everything in Pro',
      'Unlimited PT sessions',
      'Spa, sauna & recovery',
      '4 guest passes per month',
      'Free branded merchandise',
      'Dedicated account manager',
    ],
    cta: 'Go Elite',
    popular: false,
    accent: false,
  },
]

const Membership = () => {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="membership" className="membership">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Pricing</p>
          <h2 className="section-title">
            MEMBERSHIP <span className="accent-text">PLANS</span>
          </h2>
          <p className="section-subtitle">No hidden fees. No contracts. Cancel anytime.</p>

          {/* Toggle */}
          <div className="billing-toggle">
            <span className={!annual ? 'active' : ''}>Monthly</span>
            <button
              className={`toggle-btn ${annual ? 'on' : ''}`}
              onClick={() => setAnnual(a => !a)}
              aria-label="Toggle billing period"
            >
              <span className="toggle-knob" />
            </button>
            <span className={annual ? 'active' : ''}>
              Annual <em>Save 20%</em>
            </span>
          </div>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              className={`pricing-card ${plan.popular ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              {plan.popular && (
                <div className="featured-badge">🔥 Most Popular</div>
              )}

              <div className="plan-header">
                <p className="plan-tagline">{plan.tagline}</p>
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">
                    {annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="price-period">/mo</span>
                </div>
                {annual && (
                  <p className="price-note">Billed annually</p>
                )}
              </div>

              <ul className="plan-features">
                {plan.features.map((f, fi) => (
                  <li key={fi}>
                    <FaCheckCircle className="check-icon" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="plan-actions">
                <a
                  href={`https://wa.me/919876543210?text=I'm%20interested%20in%20the%20${plan.name}%20plan`}
                  className={`plan-btn ${plan.accent ? 'plan-btn-accent' : 'plan-btn-outline'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp />
                  {plan.cta}
                </a>
                <p className="plan-trial">Free 7-day trial · No credit card</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="membership-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ✅ Free parking &nbsp;|&nbsp; ✅ Flexible hours &nbsp;|&nbsp; ✅ Cancel anytime &nbsp;|&nbsp; ✅ No joining fee
        </motion.p>
      </div>
    </section>
  )
}

export default Membership