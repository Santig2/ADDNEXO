import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Centralización total',
    desc: 'Un solo sistema para toda tu operación. Sin silos de información, sin fricciones entre departamentos.',
  },
  {
    icon: '🤖',
    title: 'Automatización crítica',
    desc: 'Los procesos repetitivos corren solos. Tu equipo se enfoca en lo que realmente agrega valor.',
  },
  {
    icon: '🎯',
    title: 'Cero errores humanos',
    desc: 'Reducción drástica de errores de transcripción y cálculo que cuestan dinero y tiempo cada día.',
  },
  {
    icon: '📊',
    title: 'Decisiones con datos',
    desc: 'Reportes financieros y operativos en tiempo real para liderar con información, no con intuición.',
  },
  {
    icon: '🔍',
    title: 'Trazabilidad completa',
    desc: 'Cada producto, factura y despacho tiene un historial completo. Nunca más pierdas información crítica.',
  },
  {
    icon: '📈',
    title: 'Escalabilidad operativa',
    desc: 'El sistema crece con tu negocio. Agrega módulos y usuarios según las necesidades de tu empresa.',
  },
  {
    icon: '⏱️',
    title: 'Mayor productividad',
    desc: 'Menos tiempo en tareas manuales, más tiempo en estrategia. Tu equipo hace más con menos esfuerzo.',
  },
  {
    icon: '🔒',
    title: 'Control financiero total',
    desc: 'Visibilidad completa sobre ingresos, egresos y cuentas por cobrar. Finanzas siempre bajo control.',
  },
]

function Benefits() {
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
    gsap.from(sectionRef.current.querySelectorAll('.benefits__item'), {
      opacity: 0,
      y: 30,
      stagger: 0.08,
      duration: 0.6,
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
    <section className="benefits" id="beneficios" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag section-tag--lime">{t('benefits.badge')}</span>
          <h2 className="section-title section-title--white">
            El impacto real en<br />tu operación
          </h2>
          <p className="section-subtitle section-subtitle--muted">
            Empresas que implementan el sistema reportan resultados concretos en las primeras semanas.
          </p>
        </div>

        <div className="benefits__grid">
          {BENEFITS.map((b, i) => (
            <div key={i} className="benefits__item">
              <span className="benefits__icon">{b.icon}</span>
              <h3 className="benefits__title">{b.title}</h3>
              <p className="benefits__desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
