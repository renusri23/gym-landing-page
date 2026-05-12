import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaExpand } from 'react-icons/fa'
import '../styles/Gallery.css'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900',
    label: 'Main Training Floor',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=900',
    label: 'Free Weights Area',
    span: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900',
    label: 'Group Class',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900',
    label: 'Cardio Zone',
    span: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=900',
    label: 'Yoga Studio',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=900',
    label: 'CrossFit Rig',
    span: 'normal',
  },
]

const Gallery = () => {
  const [selected, setSelected] = useState(null)

  return (
    <section className="gallery">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Our Facility</p>
          <h2 className="section-title">
            INSIDE THE <span className="accent-text">GYM</span>
          </h2>
          <p className="section-subtitle">World-class equipment. Immaculate spaces.</p>
        </motion.div>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={`gallery-item span-${img.span}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              viewport={{ once: true }}
              onClick={() => setSelected(img)}
            >
              <img src={img.src} alt={img.label} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-label">{img.label}</span>
                <FaExpand className="gallery-expand" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="lightbox-inner"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.label} />
              <div className="lightbox-info">
                <span>{selected.label}</span>
              </div>
              <button
                className="lightbox-close"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery