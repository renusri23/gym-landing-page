import React from 'react'
import { motion } from 'framer-motion'
import { FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import '../styles/Trainers.css'

const trainers = [
  {
    name: 'Alex Rodriguez',
    title: 'Head of Strength',
    specialization: 'Strength & Conditioning',
    experience: '8+ years',
    certifications: ['NSCA-CSCS', 'CPT', 'Nutrition Coach'],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Sarah Johnson',
    title: 'Wellness Director',
    specialization: 'Yoga & Mobility',
    experience: '6+ years',
    certifications: ['RYT-500', 'FRC Mobility', 'Breathwork'],
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800',
    social: { ig: '#', tw: '#', li: '#' },
  },
  {
    name: 'Mike Thompson',
    title: 'CrossFit Lead',
    specialization: 'CrossFit Level 4',
    experience: '10+ years',
    certifications: ['CF-L4', 'Olympic Lifting', 'Sports Therapy'],
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800',
    social: { ig: '#', tw: '#', li: '#' },
  },
]

const Trainers = () => {
  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Our Team</p>
          <h2 className="section-title">
            EXPERT <span className="accent-text">COACHES</span>
          </h2>
          <p className="section-subtitle">Learn from the best in the industry</p>
        </motion.div>

        <div className="trainers-grid">
          {trainers.map((t, i) => (
            <motion.div
              key={i}
              className="trainer-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true }}
            >
              {/* Image */}
              <div className="trainer-img-wrap">
                <img src={t.image} alt={t.name} loading="lazy" />
                <div className="trainer-img-overlay" />
                {/* Social */}
                <div className="trainer-social">
                  <a href={t.social.ig} aria-label="Instagram"><FaInstagram /></a>
                  <a href={t.social.tw} aria-label="Twitter"><FaTwitter /></a>
                  <a href={t.social.li} aria-label="LinkedIn"><FaLinkedinIn /></a>
                </div>
                {/* Experience badge */}
                <div className="trainer-exp-badge">{t.experience}</div>
              </div>

              {/* Info */}
              <div className="trainer-info">
                <p className="trainer-title">{t.title}</p>
                <h3 className="trainer-name">{t.name}</h3>
                <p className="trainer-spec">{t.specialization}</p>
                <div className="trainer-certs">
                  {t.certifications.map((c, ci) => (
                    <span key={ci} className="cert-tag">{c}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers