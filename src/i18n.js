import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      seo: {
        homeTitle: 'ADDNEXO ERP | Control Total de Inventario y Facturación',
        homeDesc: 'El ERP ligero para centralizar tu inventario (Kardex), facturación digital automática, despachos y reportes financieros. Dile adiós al Excel y automatiza hoy.',
        contactTitle: 'Contacto y Demo Gratis | ADDNEXO ERP',
        contactDesc: 'Ponte en contacto con nuestro equipo y programa una demostración personalizada de ADDNEXO ERP. Comienza a optimizar tu operación hoy.'
      },
      navbar: {
        features: 'Características',
        modules: 'Módulos',
        howItWorks: 'Cómo funciona',
        benefits: 'Beneficios',
        requestDemo: 'Solicitar Demo',
        language: 'EN'
      },
      hero: {
        badge: 'ADDNEXO ERP — La evolución de CIMA',
        title1: 'Centraliza toda tu',
        titleAccent: 'operación y finanzas',
        title2: 'en una sola plataforma',
        subtitle: 'El ERP ligero diseñado para controlar inventario, ventas, despachos y facturación. Elimina el Excel, automatiza procesos críticos y toma decisiones con datos en tiempo real.',
        ctaPrimary: 'Comenzar ahora',
        ctaSecondary: 'Ver cómo funciona',
        videoPlaceholder: 'VIDEO DE PRESENTACIÓN'
      },
      stats: {
        headline: 'Diseñado para empresas que necesitan velocidad y control total',
        s1: '+ Horas semanales ahorradas en procesos manuales',
        s2: '% Reducción en errores de facturación e inventario',
        s3: 'Trazabilidad End-to-End en despachos y entregas',
        s4: '% Control total de flujo de caja y cuentas'
      },
      features: {
        badge: 'Funcionalidades',
        title1: 'Todo lo que tu operación necesita,',
        title2: 'en un solo lugar',
        subtitle: 'Cada módulo está diseñado para conectarse con los demás, creando un flujo operativo completo y sin fricciones.',
        f1Title: 'Gestión de Inventario',
        f1Desc: 'Control de stock en tiempo real con alertas de inventario bajo, historial de movimientos y búsqueda avanzada.',
        f2Title: 'Facturación Automática',
        f2Desc: 'Genera facturas con cálculos y manejo de impuestos automáticos. Exporta a PDF y controla estados de pago.',
        f3Title: 'Ventas y Pipeline',
        f3Desc: 'Gestiona clientes, crea proformas (quotes), y sigue el ciclo de vida completo desde el pedido hasta el despacho.',
        f4Title: 'Despachos y Trazabilidad',
        f4Desc: 'Trazabilidad End-to-End en cada despacho. Sigue el estado de cada entrega desde el almacén hasta el cliente.',
        f5Title: 'Pagos y Cuentas por Cobrar',
        f5Desc: 'Control detallado de pagos pendientes, historial de transacciones y seguimiento de cuentas por cobrar.',
        f6Title: 'Reportes Financieros',
        f6Desc: 'Análisis financiero en tiempo real con reportes exportables. Toma decisiones estratégicas con datos concretos.'
      },
      problems: {
        badge: 'El problema actual',
        title1: 'La gestión fragmentada',
        titleAccent: 'cuesta tiempo y dinero',
        title2: '',
        subtitle: 'Llevar el control en hojas de cálculo o sistemas desconectados genera cuellos de botella que limitan el crecimiento.',
        p1: 'Descontrol de inventario y pérdidas por falta de trazabilidad.',
        p2: 'Uso excesivo e ineficiente de Excel para cálculos complejos.',
        p3: 'Errores humanos en facturación y retrasos en cobranzas.',
        p4: 'Falta de seguimiento riguroso a pagos y flujo de caja.',
        p5: 'Pérdida de información histórica clave para análisis.',
        p6: 'Toma de decisiones lenta por falta de datos en tiempo real.'
      },
      howItWorks: {
        badge: 'Cómo funciona',
        title: '3 pasos para transformar tu operación',
        s1Title: 'Integra tu inventario',
        s1Desc: 'Sube tu catálogo de productos y establece niveles de stock. El Kardex digital comenzará a rastrear cada movimiento de entrada y salida automáticamente.',
        s2Title: 'Centraliza tus ventas',
        s2Desc: 'Registra clientes, genera proformas y conviértelas en facturas con un clic. El inventario se descontará en tiempo real sin cálculos manuales.',
        s3Title: 'Controla y despacha',
        s3Desc: 'Gestiona los estados de los pedidos, asigna despachos y mantén un control financiero estricto de los pagos y cuentas por cobrar.'
      },
      benefits: {
        badge: 'Beneficios',
        title: '¿Por qué elegir ADDNEXO ERP?',
        b1Title: 'Control Absoluto',
        b1Desc: 'Centralización total de la operación. Cero dispersión de datos.',
        b2Title: 'Reducción de Errores',
        b2Desc: 'Automatización inteligente que elimina fallas humanas.',
        b3Title: 'Flujo de Caja Sano',
        b3Desc: 'Seguimiento riguroso de pagos y deudas para mejor liquidez.',
        b4Title: 'Toma de Decisiones',
        b4Desc: 'Reportes y métricas en vivo para decisiones estratégicas.'
      },
      showcase: {
        badge: 'La plataforma',
        title1: 'Diseñada para que',
        title2: 'tu equipo la use desde el día 1',
        subtitle: 'Interfaz intuitiva, flujos claros y sin curva de aprendizaje larga. Tu equipo empieza a operar desde el primer día.',
        h1Title: 'Dashboard operativo',
        h1Desc: 'Vista unificada de todos tus KPIs en un solo panel.',
        h2Title: 'Inventario en vivo',
        h2Desc: 'Stock actualizado al instante con cada movimiento.',
        h3Title: 'Facturación express',
        h3Desc: 'Genera y envía facturas en segundos, no en horas.',
        h4Title: 'Reportes listos',
        h4Desc: 'Exporta reportes financieros con un clic.',
        cta: 'Ver demo en vivo →'
      },
      ctaBanner: {
        eyebrow: '¿Listo para el cambio?',
        title1: 'Deja de operar con Excel.',
        title2: 'Empieza a operar con inteligencia.',
        subtitle: 'Agenda una demo gratuita y descubre cómo el sistema puede transformar tu operación en días, no en meses.',
        ctaPrimary: 'Ir al Formulario',
        note: 'addstrategic.com • @addstrategic'
      },
      footer: {
        tagline: 'ADDNEXO ERP: El sistema ligero para centralizar, automatizar y optimizar toda la operación de tu empresa (Inventario, Ventas y Facturación).',
        col1: 'Plataforma',
        col2: 'Empresa',
        col3: 'Legal',
        about: 'Acerca de ADD Strategic',
        contact: 'Contacto',
        privacy: 'Política de Privacidad',
        terms: 'Términos de Uso',
        copyright1: '© 2026 ADD Strategic Business. Todos los derechos reservados.',
        copyright2: 'Hecho con precisión para empresas que quieren crecer.'
      },
      contact: {
        back: '← Volver al inicio',
        title1: 'Hablemos sobre tu',
        title2: 'operación.',
        desc: 'Déjanos tus datos y un especialista de ADDNEXO se pondrá en contacto contigo para mostrarte cómo podemos transformar tu inventario y facturación.',
        formTitle: 'Solicita una Demo',
        nameLabel: 'Nombre completo',
        namePh: 'Ej. Juan Pérez',
        companyLabel: 'Empresa',
        companyPh: 'Nombre de tu empresa',
        emailLabel: 'Correo electrónico',
        emailPh: 'tucorreo@empresa.com',
        phoneLabel: 'Teléfono / WhatsApp',
        phonePh: '+1 234 567 890',
        messageLabel: '¿Cuál es tu principal desafío actualmente?',
        messagePh: 'Ej. Llevo el inventario en Excel y tengo descuadres...',
        sending: 'Enviando...',
        sent: '¡Mensaje Enviado!',
        submit: 'Enviar Solicitud',
        success: 'Gracias por escribirnos. Nos pondremos en contacto pronto.'
      }
    }
  },
  en: {
    translation: {
      seo: {
        homeTitle: 'ADDNEXO ERP | Total Control of Inventory and Billing',
        homeDesc: 'The lightweight ERP to centralize your inventory (Kardex), automatic invoicing, shipping, and financial reports. Say goodbye to Excel and automate today.',
        contactTitle: 'Contact and Free Demo | ADDNEXO ERP',
        contactDesc: 'Get in touch with our team and schedule a personalized demo of ADDNEXO ERP. Start optimizing your operations today.'
      },
      navbar: {
        features: 'Features',
        modules: 'Modules',
        howItWorks: 'How it works',
        benefits: 'Benefits',
        requestDemo: 'Request Demo',
        language: 'ES'
      },
      hero: {
        badge: 'ADDNEXO ERP — The evolution of CIMA',
        title1: 'Centralize your entire',
        titleAccent: 'operations & finances',
        title2: 'in a single platform',
        subtitle: 'The lightweight ERP designed to control inventory, sales, shipments, and billing. Eliminate Excel, automate critical processes, and make data-driven decisions in real time.',
        ctaPrimary: 'Start now',
        ctaSecondary: 'See how it works',
        videoPlaceholder: 'PRESENTATION VIDEO'
      },
      stats: {
        headline: 'Designed for companies that need speed and total control',
        s1: '+ Weekly hours saved on manual processes',
        s2: '% Reduction in billing and inventory errors',
        s3: 'End-to-End traceability in shipments and deliveries',
        s4: '% Total control of cash flow and accounts'
      },
      features: {
        badge: 'Features',
        title1: 'Everything your operations need,',
        title2: 'in one place',
        subtitle: 'Each module is designed to connect with the others, creating a complete and frictionless operational flow.',
        f1Title: 'Inventory Management',
        f1Desc: 'Real-time stock control with low inventory alerts, movement history, and advanced search.',
        f2Title: 'Automated Billing',
        f2Desc: 'Generate invoices with automatic calculations and tax handling. Export to PDF and track payment statuses.',
        f3Title: 'Sales & Pipeline',
        f3Desc: 'Manage clients, create quotes, and follow the complete lifecycle from order to shipment.',
        f4Title: 'Shipments & Traceability',
        f4Desc: 'End-to-End traceability on every shipment. Track the status of each delivery from the warehouse to the client.',
        f5Title: 'Payments & Accounts Receivable',
        f5Desc: 'Detailed control of pending payments, transaction history, and accounts receivable tracking.',
        f6Title: 'Financial Reports',
        f6Desc: 'Real-time financial analysis with exportable reports. Make strategic decisions with concrete data.'
      },
      problems: {
        badge: 'The current problem',
        title1: 'Fragmented management',
        titleAccent: 'costs time and money',
        title2: '',
        subtitle: 'Keeping track in spreadsheets or disconnected systems creates bottlenecks that limit growth.',
        p1: 'Lack of inventory control and losses due to poor traceability.',
        p2: 'Excessive and inefficient use of Excel for complex calculations.',
        p3: 'Human errors in billing and delays in collections.',
        p4: 'Lack of rigorous tracking of payments and cash flow.',
        p5: 'Loss of key historical information for analysis.',
        p6: 'Slow decision-making due to lack of real-time data.'
      },
      howItWorks: {
        badge: 'How it works',
        title: '3 steps to transform your operations',
        s1Title: 'Integrate your inventory',
        s1Desc: 'Upload your product catalog and set stock levels. The digital Kardex will start tracking every incoming and outgoing movement automatically.',
        s2Title: 'Centralize your sales',
        s2Desc: 'Register clients, generate quotes, and convert them to invoices with one click. Inventory is deducted in real time with no manual math.',
        s3Title: 'Control and ship',
        s3Desc: 'Manage order statuses, assign shipments, and maintain strict financial control over payments and accounts receivable.'
      },
      benefits: {
        badge: 'Benefits',
        title: 'Why choose ADDNEXO ERP?',
        b1Title: 'Absolute Control',
        b1Desc: 'Total centralization of operations. Zero data dispersion.',
        b2Title: 'Error Reduction',
        b2Desc: 'Intelligent automation that eliminates human mistakes.',
        b3Title: 'Healthy Cash Flow',
        b3Desc: 'Rigorous tracking of payments and debts for better liquidity.',
        b4Title: 'Decision Making',
        b4Desc: 'Live reports and metrics for strategic decisions.'
      },
      showcase: {
        badge: 'The platform',
        title1: 'Designed for your team',
        title2: 'to use from day 1',
        subtitle: 'Intuitive interface, clear flows, and no steep learning curve. Your team starts operating from the very first day.',
        h1Title: 'Operational dashboard',
        h1Desc: 'Unified view of all your KPIs in a single panel.',
        h2Title: 'Live inventory',
        h2Desc: 'Stock updated instantly with every movement.',
        h3Title: 'Express billing',
        h3Desc: 'Generate and send invoices in seconds, not hours.',
        h4Title: 'Ready reports',
        h4Desc: 'Export financial reports with a single click.',
        cta: 'See live demo →'
      },
      ctaBanner: {
        eyebrow: 'Ready for a change?',
        title1: 'Stop operating with Excel.',
        title2: 'Start operating with intelligence.',
        subtitle: 'Schedule a free demo and discover how the system can transform your operations in days, not months.',
        ctaPrimary: 'Go to Form',
        note: 'addstrategic.com • @addstrategic'
      },
      footer: {
        tagline: 'ADDNEXO ERP: The lightweight system to centralize, automate, and optimize your entire company operation (Inventory, Sales, and Billing).',
        col1: 'Platform',
        col2: 'Company',
        col3: 'Legal',
        about: 'About ADD Strategic',
        contact: 'Contact',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        copyright1: '© 2026 ADD Strategic Business. All rights reserved.',
        copyright2: 'Built with precision for companies looking to grow.'
      },
      contact: {
        back: '← Back to home',
        title1: 'Let\'s talk about your',
        title2: 'operations.',
        desc: 'Leave us your details and an ADDNEXO specialist will contact you to show you how we can transform your inventory and billing.',
        formTitle: 'Request a Demo',
        nameLabel: 'Full Name',
        namePh: 'e.g. John Doe',
        companyLabel: 'Company',
        companyPh: 'Your company name',
        emailLabel: 'Email address',
        emailPh: 'youremail@company.com',
        phoneLabel: 'Phone / WhatsApp',
        phonePh: '+1 234 567 890',
        messageLabel: 'What is your main challenge currently?',
        messagePh: 'e.g. I keep inventory in Excel and have mismatches...',
        sending: 'Sending...',
        sent: 'Message Sent!',
        submit: 'Submit Request',
        success: 'Thank you for writing to us. We will get in touch soon.'
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false 
    }
  })

export default i18n
