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
        videoPlaceholder: 'VIDEO DE PRESENTACIÓN',
        slides: [
          { label: "Dashboard operativo principal" },
          { label: "Panel de operaciones e inventario" },
          { label: "Módulo de administración y reportes" },
          { label: "Vista de la plataforma pública" }
        ]
      },
      stats: {
        headline: 'La plataforma que transforma cómo operan las empresas',
        items: [
          { label: 'Módulos integrados' },
          { label: 'Procesos automatizados' },
          { label: 'Trazabilidad End-to-End' },
          { label: 'Datos en tiempo real' }
        ]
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
        badge: '¿Te suena familiar?',
        title1: 'Los problemas que',
        title2: 'estamos resolviendo',
        subtitle: 'Muchas empresas operan con estos problemas a diario sin saber que existe una mejor forma. Nosotros la construimos.',
        cta: 'Quiero resolverlos →',
        items: [
          'Descontrol total del inventario y la mercancía',
          'Dependencia excesiva e ineficiente de Excel',
          'Errores en facturación y cálculos manuales',
          'Sin seguimiento real a pagos y cobros',
          'Pérdida de información histórica clave',
          'Falta de trazabilidad en los despachos',
          'Procesos lentos que frenan el crecimiento',
          'Decisiones tomadas sin datos reales',
          'Duplicidad y contradicción de información',
          'Errores humanos de transcripción costosos'
        ]
      },
      howItWorks: {
        badge: 'Proceso',
        title1: 'De la implementación',
        title2: 'a los resultados en 3 pasos',
        subtitle: 'Diseñado para que cualquier empresa pueda adoptar el sistema rápidamente, sin meses de configuración ni consultoría costosa.',
        steps: [
          {
            title: 'Centraliza tu información',
            desc: 'Importa tus datos actuales y conecta todos tus procesos: inventario, clientes, proveedores y productos en una sola plataforma.',
            tag: 'Configuración inicial'
          },
          {
            title: 'Automatiza tus procesos',
            desc: 'El sistema genera facturas, actualiza el stock, registra pagos y emite alertas automáticamente. Tú te enfocas en crecer.',
            tag: 'Automatización'
          },
          {
            title: 'Decide con datos reales',
            desc: 'Accede a reportes financieros, trazabilidad de despachos y análisis operativo en tiempo real para tomar mejores decisiones.',
            tag: 'Análisis y control'
          }
        ]
      },
      benefits: {
        badge: 'Beneficios',
        title1: 'El impacto real en',
        title2: 'tu operación',
        subtitle: 'Empresas que implementan el sistema reportan resultados concretos en las primeras semanas.',
        items: [
          {
            title: 'Centralización total',
            desc: 'Un solo sistema para toda tu operación. Sin silos de información, sin fricciones entre departamentos.'
          },
          {
            title: 'Automatización crítica',
            desc: 'Los procesos repetitivos corren solos. Tu equipo se enfoca en lo que realmente agrega valor.'
          },
          {
            title: 'Cero errores humanos',
            desc: 'Reducción drástica de errores de transcripción y cálculo que cuestan dinero y tiempo cada día.'
          },
          {
            title: 'Decisiones con datos',
            desc: 'Reportes financieros y operativos en tiempo real para liderar con información, no con intuición.'
          },
          {
            title: 'Trazabilidad completa',
            desc: 'Cada producto, factura y despacho tiene un historial completo. Nunca más pierdas información crítica.'
          },
          {
            title: 'Escalabilidad operativa',
            desc: 'El sistema crece con tu negocio. Agrega módulos y usuarios según las necesidades de tu empresa.'
          },
          {
            title: 'Mayor productividad',
            desc: 'Menos tiempo en tareas manuales, más tiempo en estrategia. Tu equipo hace más con menos esfuerzo.'
          },
          {
            title: 'Control financiero total',
            desc: 'Visibilidad completa sobre ingresos, egresos y cuentas por cobrar. Finanzas siempre bajo control.'
          }
        ]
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
        ctaPrimary: 'Ir al Formulario'
      },
      footer: {
        tagline: 'ADDNEXO ERP: El sistema ligero para centralizar, automatizar y optimizar toda la operación de tu empresa (Inventario, Ventas y Facturación).',
        col1: 'Plataforma',
        col2: 'Empresa',
        col3: 'Legal',
        links: {
          features: 'Características',
          modules: 'Módulos',
          howItWorks: 'Cómo funciona',
          benefits: 'Beneficios',
          about: 'Acerca de ADD Strategic',
          contact: 'Contacto',
          demo: 'Solicitar Demo',
          privacy: 'Política de Privacidad',
          terms: 'Términos de Uso'
        },
        copyright1: 'Todos los derechos reservados.'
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
        videoPlaceholder: 'PRESENTATION VIDEO',
        slides: [
          { label: "Main operational dashboard" },
          { label: "Operations and inventory panel" },
          { label: "Administration and reports module" },
          { label: "Public platform view" }
        ]
      },
      stats: {
        headline: 'The platform that transforms how companies operate',
        items: [
          { label: 'Integrated modules' },
          { label: 'Automated processes' },
          { label: 'End-to-End traceability' },
          { label: 'Real-time data' }
        ]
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
        badge: 'Sound familiar?',
        title1: 'The problems we',
        title2: 'are solving',
        subtitle: 'Many companies operate with these problems daily without knowing there is a better way. We built it.',
        cta: 'I want to solve them →',
        items: [
          'Total lack of inventory and merchandise control',
          'Excessive and inefficient reliance on Excel',
          'Errors in billing and manual calculations',
          'No real tracking of payments and collections',
          'Loss of key historical information',
          'Lack of traceability in shipments',
          'Slow processes that hinder growth',
          'Decisions made without real data',
          'Duplication and contradiction of information',
          'Costly human transcription errors'
        ]
      },
      howItWorks: {
        badge: 'Process',
        title1: 'From implementation',
        title2: 'to results in 3 steps',
        subtitle: 'Designed so any company can adopt the system quickly, without months of setup or costly consulting.',
        steps: [
          {
            title: 'Centralize your information',
            desc: 'Import your current data and connect all your processes: inventory, clients, suppliers, and products on a single platform.',
            tag: 'Initial setup'
          },
          {
            title: 'Automate your processes',
            desc: 'The system generates invoices, updates stock, registers payments, and issues alerts automatically. You focus on growing.',
            tag: 'Automation'
          },
          {
            title: 'Decide with real data',
            desc: 'Access financial reports, shipment traceability, and real-time operational analysis to make better decisions.',
            tag: 'Analysis and control'
          }
        ]
      },
      benefits: {
        badge: 'Benefits',
        title1: 'The real impact on',
        title2: 'your operations',
        subtitle: 'Companies that implement the system report concrete results in the first weeks.',
        items: [
          {
            title: 'Total centralization',
            desc: 'A single system for your entire operation. No information silos, no friction between departments.'
          },
          {
            title: 'Critical automation',
            desc: 'Repetitive processes run on their own. Your team focuses on what really adds value.'
          },
          {
            title: 'Zero human errors',
            desc: 'Drastic reduction of transcription and calculation errors that cost money and time every day.'
          },
          {
            title: 'Data-driven decisions',
            desc: 'Real-time financial and operational reports to lead with information, not intuition.'
          },
          {
            title: 'Complete traceability',
            desc: 'Every product, invoice, and shipment has a complete history. Never lose critical information again.'
          },
          {
            title: 'Operational scalability',
            desc: 'The system grows with your business. Add modules and users according to your company\'s needs.'
          },
          {
            title: 'Higher productivity',
            desc: 'Less time on manual tasks, more time on strategy. Your team does more with less effort.'
          },
          {
            title: 'Total financial control',
            desc: 'Complete visibility over income, expenses, and accounts receivable. Finances always under control.'
          }
        ]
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
        ctaPrimary: 'Go to Form'
      },
      footer: {
        tagline: 'ADDNEXO ERP: The lightweight system to centralize, automate, and optimize your entire company operation (Inventory, Sales, and Billing).',
        col1: 'Platform',
        col2: 'Company',
        col3: 'Legal',
        links: {
          features: 'Features',
          modules: 'Modules',
          howItWorks: 'How it works',
          benefits: 'Benefits',
          about: 'About ADD Strategic',
          contact: 'Contact',
          demo: 'Request Demo',
          privacy: 'Privacy Policy',
          terms: 'Terms of Use'
        },
        copyright1: 'All rights reserved.'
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
