import React from 'react'
import {
  FaFacebookF, FaInstagram, FaTwitter, FaYoutube,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaDumbbell,
  FaWhatsapp, FaArrowRight
} from 'react-icons/fa'
import '../styles/Footer.css'

const Footer = () => {
  const quickLinks = [
    'About Us', 'Careers', 'Blog', 'FAQs',
    'Terms & Conditions', 'Privacy Policy'
  ]

  const programs = [
    'Strength Training', 'CrossFit & HIIT', 'Cardio Zone',
    'Yoga & Mobility', '1-on-1 Coaching', 'Nutrition Plans'
  ]

  return (
    <footer id="contact" className="footer">
      <div className="container">
        {/* Top */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <FaDumbbell />
              <span>ELITE<strong>FITNESS</strong></span>
            </div>
            <p className="footer-tagline">
              Transform your life with elite fitness. Join the community that pushes you to be your best self — every single day.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <a href="#">
                    <FaArrowRight /> {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              {programs.map((p, i) => (
                <li key={i}>
                  <a href="#features">
                    <FaArrowRight /> {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Find Us</h4>
            <div className="footer-contact">
              <div className="contact-row">
                <FaMapMarkerAlt />
                <span>123 Fitness Avenue,<br />Los Angeles, CA 90001</span>
              </div>
              <div className="contact-row">
                <FaPhone />
                <a href="tel:+15551234567">+1 (555) 123-4567</a>
              </div>
              <div className="contact-row">
                <FaEnvelope />
                <a href="mailto:info@elitefitness.com">info@elitefitness.com</a>
              </div>
            </div>

            <div className="footer-hours">
              <h5>Opening Hours</h5>
              <p>Mon – Fri: 5:00 AM – 11:00 PM</p>
              <p>Saturday: 6:00 AM – 10:00 PM</p>
              <p>Sunday: 7:00 AM – 9:00 PM</p>
              <span className="hours-badge">24/7 for Elite Members</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>© 2025 Elite Fitness. All rights reserved.</p>
          <p>Designed for results. Built for champions.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer