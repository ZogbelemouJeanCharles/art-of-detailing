import { motion } from 'framer-motion'
import { GiShield } from 'react-icons/gi'
import { FaSoap, FaCarSide } from 'react-icons/fa'

const services = [
  {
    icon: <GiShield />,
    number: '01',
    title: 'Sealants & Wax',
    text: 'Bescherming en diepe glans voor de lak, ideaal om uw wagen langer fris en makkelijker onderhoudbaar te houden.',
    image:
      'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=900&auto=format&fit=crop',
  },
  {
    icon: <FaSoap />,
    number: '02',
    title: 'Dieptereiniging',
    text: 'Een grondige reiniging van interieur, exterieur en motorruimte met aandacht voor de kleine plekken die vaak vergeten worden.',
    image:
      'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=900&auto=format&fit=crop',
  },
  {
    icon: <FaCarSide />,
    number: '03',
    title: 'Polijsten',
    text: 'Lakcorrectie en polijstwerk voor meer diepte, helderheid en een verzorgde uitstraling van uw wagen.',
    image:
      'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=900&auto=format&fit=crop',
  },
]

function Services() {
  return (
    <section id="services" className="services">
      <div className="services-heading">
        <span className="section-kicker">Wat we doen</span>
        <h2 className="section-title services-title">Diensten die uw wagen zichtbaar opwaarderen.</h2>
      </div>

      {services.map((service, index) => (
        <div className={`service-row ${index % 2 === 1 ? 'reverse' : ''}`} key={service.title}>
          <motion.div
            className="service-row-image"
            initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <img src={service.image} alt={service.title} />
          </motion.div>

          <motion.div
            className="service-row-content"
            initial={{ opacity: 0, x: index % 2 === 1 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="service-meta">
              <span>{service.number}</span>
              <div className="service-icon">{service.icon}</div>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </motion.div>
        </div>
      ))}
    </section>
  )
}

export default Services
