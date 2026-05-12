import React from 'react'
import { motion } from 'framer-motion'
import {
  FaDumbbell, FaFire, FaHeartbeat, FaSpa,
  FaUserCheck, FaAppleAlt
} from 'react-icons/fa'
import '../styles/Features.css'

const programs = [
  {
    icon: <FaDumbbell />,
    tag: '01',
    title: 'Strength Training',
    description: 'Build raw power and muscle mass with advanced equipment and proven progressive overload techniques.',
    highlight: 'Free weights · Cable machines · Racks',
  },
  {
    icon: <FaFire />,
    tag: '02',
    title: 'CrossFit & HIIT',
    description: 'High-intensity functional training that pushes your limits, torches fat, and builds elite endurance.',
    highlight: 'Daily WODs · Box jumps · Olympic lifts',
  },
  {
    icon: <FaHeartbeat />,
    tag: '03',
    title: 'Cardio Zone',
    description: 'State-of-the-art treadmills, bikes, and rowing machines for heart health and fat burning.',
    highlight: 'Treadmills · Bikes · Rowers',
  },
  {
    icon: <FaSpa />,
    tag: '04',
    title: 'Yoga & Mobility',
    description: 'Restore balance, boost flexibility, and sharpen your mind with certified yoga instructors.',
    highlight: 'Hatha · Vinyasa · Breathwork',
  },
  {
    icon: <FaUserCheck />,
    tag: '05',
    title: '1-on-1 Coaching',
    description: 'Personalized training plans designed around your body, goals, and schedule. Zero guesswork.',
    highlight: 'Goal setting · Tracking · Check-ins',
  },
  {
    icon: <FaAppleAlt />,
    tag: '06',
    title: 'Nutrition Plans',
    description: 'Custom meal plans crafted by certified nutritionists to fuel performance and accelerate results.',
    highlight: 'Macros · Meal prep · Supplements',
  },
]

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        {/* Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">What We Offer</p>
          <h2 className="section-title">
            ELITE <span className="accent-text">PROGRAMS</span>
          </h2>
          <p className="section-subtitle">Tailored for every fitness level and every goal</p>
        </motion.div>

        {/* Grid */}
        <div className="features-grid">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              className="feature-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div className="fc-top">
                <span className="fc-num">{p.tag}</span>
                <div className="fc-icon">{p.icon}</div>
              </div>
              <h3 className="fc-title">{p.title}</h3>
              <p className="fc-desc">{p.description}</p>
              <div className="fc-highlight">{p.highlight}</div>
              <div className="fc-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features