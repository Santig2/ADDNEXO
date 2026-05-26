import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ICONS = ['⚡', '🤖', '🎯', '📊', '🔍', '📈', '⏱️', '🔒'];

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
            {t('benefits.title1')}<br />{t('benefits.title2')}
          </h2>
          <p className="section-subtitle section-subtitle--muted">
            {t('benefits.subtitle')}
          </p>
        </div>

        <div className="benefits__grid">
          {t('benefits.items', { returnObjects: true }).map((b, i) => (
            <div key={i} className="benefits__item">
              <span className="benefits__icon">{ICONS[i]}</span>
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
