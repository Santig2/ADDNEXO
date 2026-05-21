import { useTranslation } from 'react-i18next'
const FOOTER_LINKS = {
  Plataforma: [
    { label: 'Características', href: '/#caracteristicas' },
    { label: 'Módulos', href: '/#modulos' },
    { label: 'Cómo funciona', href: '/#como-funciona' },
    { label: 'Beneficios', href: '/#beneficios' },
  ],
  Empresa: [
    { label: 'Acerca de ADD Strategic', href: '#' },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Solicitar Demo', href: '/contacto' },
  ],
  Legal: [
    { label: 'Política de Privacidad', href: '#' },
    { label: 'Términos de Uso', href: '#' },
  ],
}

function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="footer">
      <div className="container footer__inner">

        <div className="footer__brand">
          <a href="https://addstrategic.com" className="footer__logo">
            <img src="/addstrategic-blanco.png" alt="ADDNEXO by ADD Strategic" />
          </a>
          <p className="footer__tagline">
            ADDNEXO ERP: El sistema ligero para centralizar, automatizar y optimizar toda la operación de tu empresa (Inventario, Ventas y Facturación).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
            <a href="https://addstrategic.com" target="_blank" rel="noreferrer" className="footer__email">
              addstrategic.com
            </a>
            <a href="mailto:addstrategicbusiness@gmail.com" className="footer__email">
              addstrategicbusiness@gmail.com
            </a>
            <a href="https://wa.me/17542549069" target="_blank" rel="noreferrer" className="footer__email">
              +1 754 254 9069
            </a>
            <a href="https://instagram.com/addstrategic" target="_blank" rel="noreferrer" className="footer__email">
              Instagram: @addstrategic
            </a>
          </div>
        </div>

        <div className="footer__links">
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="footer__col">
              <h4 className="footer__col-title">{group}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer__link">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} <a href="https://addstrategic.com" target="_blank" rel="noreferrer">ADDSTRATEGIC LLC</a> - Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
