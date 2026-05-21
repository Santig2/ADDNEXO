import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

// =========================================================================
// MOCKUPS DEL SISTEMA (AQUÍ PUEDES CAMBIAR LAS IMÁGENES QUE VAN PASANDO EN EL CARRUSEL)
// =========================================================================
const SLIDES = [
  {
    desktop: "/scs-dashboard-pc.png",
    mobile: "/scs-dasboard1-phone.png",
    label: "Dashboard operativo principal"
  },
  {
    desktop: "/scs-dasboard1-pc.png",
    mobile: "/scs-dasboard2-phone.png",
    label: "Panel de operaciones e inventario"
  },
  {
    desktop: "/scs-dashboard2-pc.png",
    mobile: "/scs-homepage-phone.png",
    label: "Módulo de administración y reportes"
  },
  {
    desktop: "/scs-homepage-pc.png",
    mobile: "/scs-homepage-phone.png",
    label: "Vista de la plataforma pública"
  }
];

function Hero() {
  const { t } = useTranslation()
  const [activeSlide, setActiveSlide] = useState(0)

  const badgeRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctasRef = useRef(null)
  const mockupRef = useRef(null)
  const scrollHintRef = useRef(null)

  // Auto-play interval for the mockup carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const handleIndicatorClick = (idx) => {
    setActiveSlide(idx)
  }

  useEffect(() => {
    let ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from(badgeRef.current,    { opacity: 0, y: 24, duration: 0.6 })
      .from(titleRef.current,    { opacity: 0, y: 50, duration: 0.9 }, '-=0.3')
      .from(subtitleRef.current, { opacity: 0, y: 30, duration: 0.7 }, '-=0.4')
      .from(ctasRef.current,     { opacity: 0, y: 20, duration: 0.6 }, '-=0.35')
      .from(mockupRef.current,   { opacity: 0, y: 80, duration: 1.1 }, '-=0.3')
      .from(scrollHintRef.current, { opacity: 0, duration: 0.5 }, '-=0.1')

    gsap.to(scrollHintRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'sine.inOut',
      delay: 1.5,
    })
  }, mockupRef);
    return () => ctx.revert();
  }, [])
  return (
    <section className="hero" id="inicio">
      <video className="hero__video-bg" autoPlay loop muted playsInline>
        <source src="/addnexov1-og-nwm.mp4" type="video/mp4" />
      </video>
      <div className="hero__bg-overlay" />

      <div className="hero__content">
        <div ref={badgeRef} className="hero__badge">
          <span className="hero__badge-dot" />
          ADDNEXO ERP — La evolución de CIMA
        </div>

        <h1 ref={titleRef} className="hero__title">
          {t('hero.title1')}<br />
          <em className="hero__title-accent">{t('hero.titleAccent')}</em><br />
          {t('hero.title2')}
        </h1>

        <p ref={subtitleRef} className="hero__subtitle">{t('hero.subtitle')}</p>

        <div ref={ctasRef} className="hero__ctas">
          <Link to="/contacto" className="btn btn--lime">{t('hero.ctaPrimary')}</Link>
          <a href="/#como-funciona" className="btn btn--ghost">{t('hero.ctaSecondary')}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <div ref={mockupRef} className="hero__mockup-slider">
        {/* Glow Effects in background */}
        <div className="hero__glow hero__glow--1"></div>
        <div className="hero__glow hero__glow--2"></div>

        {/* Desktop Browser Mockup */}
        <div className="mockup-desktop">
          <div className="mockup-desktop__header">
            <div className="mockup-desktop__dots">
              <span className="dot dot--red"></span>
              <span className="dot dot--yellow"></span>
              <span className="dot dot--green"></span>
            </div>
            <div className="mockup-desktop__address">addnexo.com/app/dashboard</div>
          </div>
          <div className="mockup-desktop__body">
            {SLIDES.map((slide, idx) => (
              <img
                key={idx}
                src={slide.desktop}
                alt={slide.label}
                className={`mockup-image ${idx === activeSlide ? 'active' : ''}`}
                loading={idx === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
        </div>

        {/* Mobile Phone Mockup */}
        <div className="mockup-mobile">
          <div className="mockup-mobile__bezel">
            <div className="mockup-mobile__notch"></div>
            <div className="mockup-mobile__screen">
              {SLIDES.map((slide, idx) => (
                <img
                  key={idx}
                  src={slide.mobile}
                  alt={slide.label}
                  className={`mockup-image ${idx === activeSlide ? 'active' : ''}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="hero__slider-indicators">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={`indicator-dot ${idx === activeSlide ? 'active' : ''}`}
              onClick={() => handleIndicatorClick(idx)}
              aria-label={`Ver slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div ref={scrollHintRef} className="hero__scroll-hint">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
