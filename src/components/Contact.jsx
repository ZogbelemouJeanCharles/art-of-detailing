import { FaInstagram, FaFacebook, FaTiktok } from 'react-icons/fa'
import { motion } from 'framer-motion'

function Contact() {
  return (
    <section id="contact" className="section contact">
      <motion.div
        className="contact-box"
        initial={{ opacity: 0, y: 42, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <span className="section-kicker">Klaar voor een frisse wagen?</span>

        <h2>Boek je afspraak</h2>

        <p>
          Bel of stuur via WhatsApp voor een afspraak in Lochristi of op locatie.
        </p>

        <a className="contact-phone" href="tel:+32471654161">
          +32 471 65 41 61
        </a>

        <div className="socials">
          <a href="https://instagram.com/Art.of.detailings" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://facebook.com/profile.php?id=61563456560857" target="_blank" rel="noreferrer" aria-label="Facebook">
            <FaFacebook />
          </a>
          <a href="https://tiktok.com/@Art.of.detailings" target="_blank" rel="noreferrer" aria-label="TikTok">
            <FaTiktok />
          </a>
          <span>@Art.of.detailings</span>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
