import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 10, suffix: '+', label: 'Módulos integrados' },
  { value: 100, suffix: '%', label: 'Procesos automatizados' },
  { value: 99, suffix: '%', label: 'Trazabilidad End-to-End' },
  { value: 24, suffix: '/7', label: 'Datos en tiempo real' },
]

function Stats() {
  const { t } = useTranslation()
  const sectionRef = useRef(null)
  const numRefs = useRef([])

  useEffect(() => {
    let ctx = gsap.context(() => {
    numRefs.current.forEach((el, i) => {
      if (!el) return
      const target = STATS[i].value
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate() {
              el.textContent = Math.round(obj.val)
            },
          })
        },
      })
    })

    gsap.from(sectionRef.current.querySelectorAll('.stats__item'), {
      opacity: 0,
      y: 30,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, sectionRef);
    return () => ctx.revert();
  }, [])

  return (
    <section className="stats" ref={sectionRef}>
      <p className="stats__headline">La plataforma que transforma cómo operan las empresas</p>
      <div className="stats__grid">
        {STATS.map((s, i) => (
          <div key={i} className="stats__item">
            <div className="stats__number">
              <span ref={(el) => (numRefs.current[i] = el)}>{s.value}</span>
              {s.suffix}
            </div>
            <div className="stats__label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
