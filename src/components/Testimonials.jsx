import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import '../styles/Testimonials.css'

const testimonials = [
  {
    name: 'Emily Watson',
    role: 'Member since 2022',
    location: 'Fitness Enthusiast',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    quote: 'The best investment I ever made in myself. The trainers here genuinely care — not just about your reps but about your overall wellbeing. I lost 18kg and found a community I love.',
    rating: 5,
    result: '−18 kg in 5 months',
  },
  {
    name: 'David Chen',
    role: 'Member since 2021',
    location: 'CrossFit Athlete',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    quote: 'I\'ve trained at gyms across three cities. Nothing compares. The equipment is world-class, the programming is intelligent, and the culture here pushes you without burning you out.',
    rating: 5,
    result: 'Competed in 3 regional events',
  },
  {
    name: 'Jessica Martinez',
    role: 'Member since 2023',
    location: 'Yoga Practitioner',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    quote: 'I came in just for yoga and ended up doing strength training too. The environment is non-intimidating, the coaches are supportive, and the results speak for themselves.',
    rating: 5,
    result: 'Down 3 sizes, up 100% confidence',
  },
]

const Testimonials = () => {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Success Stories</p>
          <h2 className="section-title">
            MEMBER <span className="accent-text">RESULTS</span>
          </h2>
        </motion.div>

        <div className="testimonials-layout">
          {/* Big Quote */}
          <div className="testimonials-main">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="testimonial-feature"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
              >
                <div className="tf-quote-mark">"</div>
                <blockquote className="tf-quote">{t.quote}</blockquote>
                <div className="tf-result">{t.result}</div>
                <div className="tf-author">
                  <img src={t.image} alt={t.name} />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.location} · {t.role}</span>
                    <div className="tf-stars">
                      {Array(t.rating).fill(0).map((_, i) => <FaStar key={i} />)}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="testimonials-controls">
              <button onClick={prev} aria-label="Previous"><FaChevronLeft /></button>
              <div className="testimonials-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === current ? 'active' : ''}`}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button onClick={next} aria-label="Next"><FaChevronRight /></button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="testimonials-sidebar">
            {testimonials.map((item, i) => (
              <button
                key={i}
                className={`ts-thumb ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              >
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.location}</span>
                </div>
              </button>
            ))}

            {/* Social proof bar */}
            <div className="social-proof">
              <div className="sp-stars">
                {Array(5).fill(0).map((_, i) => <FaStar key={i} />)}
              </div>
              <strong>4.9 / 5 average</strong>
              <span>Based on 200+ Google reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials