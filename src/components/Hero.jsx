import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaArrowDown, FaPlay } from 'react-icons/fa'
import '../styles/Hero.css'

const Hero = () => {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7
    }
  }, [])

  const handleScroll = () => {
    const el = document.querySelector('#features')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero-bg">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
          poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-man-working-out-with-dumbbells-in-a-gym-32864-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-overlay" />
        <div className="hero-vignette" />
      </div>

      {/* Marquee Strip */}
      <div className="hero-marquee-wrap">
        <div className="hero-marquee">
          {['TRAIN HARD', 'EAT RIGHT', 'SLEEP WELL', 'REPEAT', 'TRAIN HARD', 'EAT RIGHT', 'SLEEP WELL', 'REPEAT'].map((t, i) => (
            <span key={i}>{t} <em>✦</em></span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="hero-content container">
        <div className="hero-inner">
          <motion.div
            className="hero-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="tag-dot" />
            Limited — Free Trial Available
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            FORGE YOUR
            <br />
            <span className="hero-title-accent">BEST SELF.</span>
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            Expert coaches. Elite equipment. A community that refuses to quit.
            <br className="d-none-sm" />
            Your transformation starts today.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            <a
              href="https://wa.me/919876543210?text=I'm%20interested%20in%20a%20free%20trial"
              className="btn-hero-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
              Book Free Trial
            </a>
            <button className="btn-hero-secondary" onClick={() => {
              const el = document.querySelector('#features')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}>
              <FaPlay /> See Programs
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.3 }}
          >
            {[
              { n: '500+', label: 'Active Members' },
              { n: '20+', label: 'Expert Trainers' },
              { n: '50+', label: 'Weekly Classes' },
              { n: '8yr', label: 'In Business' },
            ].map((s, i) => (
              <div key={i} className="hero-stat">
                <strong>{s.n}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        className="scroll-cue"
        onClick={handleScroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Scroll down"
      >
        <FaArrowDown />
      </motion.button>
    </section>
  )
}

export default Hero