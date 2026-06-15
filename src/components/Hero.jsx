import { motion } from 'framer-motion'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />

      <div className="hero-content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Premium car detailing in Lochristi
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Uw wagen opnieuw strak, zuiver en beschermd.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Professionele interieur- en exterieurreiniging, wax, sealants en motorruimtereiniging
          in Lochristi of op locatie.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.a href="#contact" className="hero-btn" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            Boek je afspraak
          </motion.a>
          <a href="#services" className="ghost-btn">
            Bekijk diensten
          </a>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <span>Interieur</span>
          <span>Exterieur</span>
          <span>Aan huis mogelijk</span>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
