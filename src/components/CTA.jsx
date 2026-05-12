import React from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaCalendarAlt, FaArrowRight } from 'react-icons/fa'
import '../styles/CTA.css'

const CTA = () => {
  return (
    <section className="cta">
      {/* Background Decoration */}
      <div className="cta-bg-text" aria-hidden="true">NOW</div>

      <div className="container">
        <div className="cta-grid">
          {/* Left */}
          <motion.div
            className="cta-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="section-label">Limited Spots</p>
            <h2 className="cta-heading">
              YOUR <span className="accent-text">BEST</span>
              <br />
              BODY STARTS
              <br />
              TODAY.
            </h2>
          </motion.div>

          {/* Right */}
          <motion.div
            className="cta-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <p className="cta-desc">
              Join India's fastest-growing fitness community. Get a free 7-day trial — no credit card, no contracts.
            </p>

            <div className="cta-perks">
              {['No contracts', 'Free parking', 'Expert trainers', 'Flexible timings'].map((p, i) => (
                <div key={i} className="cta-perk">
                  <FaArrowRight />
                  {p}
                </div>
              ))}
            </div>

            <div className="cta-buttons">
              <a
                href="https://wa.me/919876543210?text=I'm%20interested%20in%20joining%20the%20gym"
                className="btn-cta-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
                Chat on WhatsApp
              </a>
              <button className="btn-cta-secondary">
                <FaCalendarAlt />
                Book Free Trial
              </button>
            </div>

            <p className="cta-fine">
              🔥 Only <strong>12 spots</strong> left this month
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CTA