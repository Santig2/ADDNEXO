import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    number: '01',
    title: 'Centraliza tu información',
    desc: 'Importa tus datos actuales y conecta todos tus procesos: inventario, clientes, proveedores y productos en una sola plataforma.',
    tag: 'Configuración inicial',
  },
  {
    number: '02',
    title: 'Automatiza tus procesos',
    desc: 'El sistema genera facturas, actualiza el stock, registra pagos y emite alertas automáticamente. Tú te enfocas en crecer.',
    tag: 'Automatización',
  },
  {
    number: '03',
    title: 'Decide con datos reales',
    desc: 'Accede a reportes financieros, trazabilidad de despachos y análisis operativo en tiempo real para tomar mejores decisiones.',
    tag: 'Análisis y control',
  },
]

function HowItWorks() {
  const { t } = useTranslation()
  const sectionRef = useRef(null)

  useEffect(() => {
    let ctx = gsap.context(() => {
    gsap.from(sectionRef.current.querySelector('.section-header'), {
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    })
    gsap.from(sectionRef.current.querySelectorAll('.hiw__step'), {
      opacity: 0,
      y: 50,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        once: true,
      },
    })
  }, sectionRef);
    return () => ctx.revert();
  }, [])

  return (
    <section className="hiw" id="como-funciona" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Proceso</span>
          <h2 className="section-title">De la implementación<br />a los resultados en 3 pasos</h2>
          <p className="section-subtitle">
            Diseñado para que cualquier empresa pueda adoptar el sistema rápidamente, sin meses de configuración ni consultoría costosa.
          </p>
        </div>

        <div className="hiw__steps">
          {STEPS.map((step, i) => (
            <div key={i} className="hiw__step">
              <div className="hiw__step-number">{step.number}</div>
              {i < STEPS.length - 1 && <div className="hiw__connector" aria-hidden="true" />}
              <span className="hiw__step-tag">{step.tag}</span>
              <h3 className="hiw__step-title">{step.title}</h3>
              <p className="hiw__step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
