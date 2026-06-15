import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="section about">
      <motion.div
        className="about-text"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-kicker">Over Art of Detailing</span>
        <h2 className="section-title">Detailing voor elke wagen, met oog voor elk detail.</h2>
        <p>
          Art of Detailing is een professioneel cardetailing bedrijf in Lochristi, Oost-Vlaanderen.
          Wij specialiseren ons in dieptereinigingen van interieur en exterieur, motorruimtereiniging,
          sealants en wax. Dat doen we met hoogwaardig materiaal, moderne technieken en dezelfde zorg
          voor elke wagen.
        </p>

        <div className="about-points">
          <span>Lochristi</span>
          <span>Ook op locatie</span>
          <span>Interieur & exterieur</span>
        </div>
      </motion.div>

      <motion.div
        className="about-image"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <img
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=900&auto=format&fit=crop"
          alt="Detailer die een auto polijst"
        />
      </motion.div>
    </section>
  )
}

export default About
