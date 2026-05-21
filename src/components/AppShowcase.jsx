import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useTranslation } from 'react-i18next'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HIGHLIGHTS = [
  { label: 'Dashboard operativo', desc: 'Vista unificada de todos tus KPIs en un solo panel.' },
  { label: 'Inventario en vivo', desc: 'Stock actualizado al instante con cada movimiento.' },
  { label: 'Facturación express', desc: 'Genera y envía facturas en segundos, no en horas.' },
  { label: 'Reportes listos', desc: 'Exporta reportes financieros con un clic.' },
]

function AppShowcase() {
  const { t } = useTranslation();

  const HIGHLIGHTS = [
    { label: t('showcase.h1Title'), desc: t('showcase.h1Desc') },
    { label: t('showcase.h2Title'), desc: t('showcase.h2Desc') },
    { label: t('showcase.h3Title'), desc: t('showcase.h3Desc') },
    { label: t('showcase.h4Title'), desc: t('showcase.h4Desc') },
  ];
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    let ctx = gsap.context(() => {
    gsap.from(textRef.current, {
      opacity: 0,
      x: -40,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    })
    gsap.from(imageRef.current, {
      opacity: 0,
      x: 60,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    })
    gsap.from(sectionRef.current.querySelectorAll('.showcase__highlight'), {
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 65%',
        once: true,
      },
    })
  }, sectionRef);
    return () => ctx.revert();
  }, [])

  return (
    <section className="showcase" ref={sectionRef}>
      <div className="container showcase__inner">

        <div className="showcase__text" ref={textRef}>
          <span className="section-tag">{t('showcase.badge')}</span>
          <h2 className="section-title">
            {t('showcase.title1')}<br />{t('showcase.title2')}
          </h2>
          <p className="section-subtitle">{t('showcase.subtitle')}</p>
          <ul className="showcase__highlights">
            {HIGHLIGHTS.map((h, i) => (
              <li key={i} className="showcase__highlight">
                <span className="showcase__check">✓</span>
                <div>
                  <strong>{h.label}</strong>
                  <span>{h.desc}</span>
                </div>
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn--dark" style={{ marginTop: '2.5rem', display: 'inline-block' }}>{t('showcase.cta')}</a>
        </div>

        <div className="showcase__image" ref={imageRef}>
          <div className="showcase__image-wrap">
            {/* Desktop Mockup */}
            <div className="showcase__desktop-mockup">
              <div className="showcase__browser-header">
                <div className="showcase__browser-dots">
                  <span className="dot dot--red"></span>
                  <span className="dot dot--yellow"></span>
                  <span className="dot dot--green"></span>
                </div>
                <div className="showcase__browser-address">addnexo.com/app/dashboard</div>
              </div>
              <img
                src="/scs-dashboard-pc.png"
                alt="ADDNEXO ERP Vista de la aplicación"
                onError={(e) => {
                  e.currentTarget.src = '/scs-dasboard1-pc.png';
                }}
              />
            </div>

            {/* Mobile Phone Mockup */}
            <div className="showcase__phone-mockup">
              <div className="showcase__phone-bezel">
                <div className="showcase__phone-notch"></div>
                <div className="showcase__phone-screen">
                  <img
                    src="/scs-dasboard1-phone.png"
                    alt="ADDNEXO ERP Mobile"
                    onError={(e) => {
                      e.currentTarget.src = '/scs-dasboard2-phone.png';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AppShowcase
