import { Injectable } from '@angular/core';
import {
  BenefitContent,
  CtaContent,
  FooterLink,
  HeroContent,
  IntegrationContent,
  NavItem,
  PricingPlan,
  ServiceItem,
  StatItem,
} from '../models/landing.models';

@Injectable({
  providedIn: 'root',
})
export class LandingDataService {
  readonly brandName = 'Gabriel Palomino';

  readonly navigation: readonly NavItem[] = [
    { label: 'Servicios', href: '#services' },
    { label: 'Beneficios', href: '#benefits' },
    { label: 'Precios', href: '#pricing' },
    { label: 'Integraciones', href: '#integrations' },
  ];

  readonly hero: HeroContent = {
    badge: 'Angular freelancer indie',
    headline: 'Diseno y desarrollo landing pages que convierten visitas en clientes.',
    subtext:
      'Trabajo contigo de punta a punta: estrategia, UX/UI, desarrollo y optimizacion para conversion.',
    primaryAction: { label: 'Agendar llamada', href: '#contacto' },
    secondaryAction: { label: 'Ver servicios', href: '#services' },
    socialProofValue: '4.9/5',
    socialProofLabel:
      'Rating promedio en proyectos para startups, SaaS y marcas personales.',
  };

  readonly stats: readonly StatItem[] = [
    {
      label: 'Proyectos entregados',
      value: '70+',
      description: 'Lanzamientos en producto digital, marketing y validacion de ideas.',
    },
    {
      label: 'Clientes recurrentes',
      value: '96%',
      description: 'Relaciones de largo plazo con equipos que iteran rapido.',
    },
    {
      label: 'Mejora en conversion',
      value: '2.4x',
      description: 'Promedio en landings optimizadas para objetivos de negocio.',
    },
    {
      label: 'Tiempo de entrega',
      value: '< 14d',
      description: 'Sprints cortos con entregables semanales y roadmap claro.',
    },
  ];

  readonly services: readonly ServiceItem[] = [
    {
      icon: 'LP',
      title: 'Landing pages premium',
      description: 'Arquitectura de conversion, copy asistido y diseno de alto impacto.',
    },
    {
      icon: 'UX',
      title: 'UX/UI para productos',
      description: 'Flujos simples, interfaz clara y componentes listos para escalar.',
    },
    {
      icon: 'NG',
      title: 'Desarrollo Angular',
      description: 'Aplicaciones standalone, arquitectura por features y codigo mantenible.',
    },
    {
      icon: 'SEO',
      title: 'Performance y SEO',
      description: 'Core Web Vitals, estructura tecnica y contenido orientado a busqueda.',
    },
    {
      icon: 'DS',
      title: 'Design system base',
      description: 'Tokens y componentes reutilizables para crecer sin romper consistencia.',
    },
    {
      icon: 'AN',
      title: 'Analytics y optimizacion',
      description: 'Eventos, embudos y mejoras continuas guiadas por datos reales.',
    },
  ];

  readonly benefits: BenefitContent = {
    eyebrow: 'Por que trabajar conmigo',
    title: 'Proceso claro, entregables reales y foco total en negocio.',
    description:
      'No solo entrego pantallas: construyo activos digitales que puedes iterar, medir y escalar.',
    image: {
      src: 'https://picsum.photos/seed/freelancer-workspace/1200/900',
      alt: 'Freelancer trabajando en un setup profesional',
    },
    items: [
      'Roadmap por etapas desde dia uno.',
      'Comunicacion directa sin capas ni burocracia.',
      'Codigo limpio, modular y listo para crecer.',
      'Documentacion breve para handoff y continuidad.',
      'Soporte post-lanzamiento para mejoras clave.',
    ],
  };

  readonly pricing: readonly PricingPlan[] = [
    {
      name: 'Starter',
      price: '$1,200',
      period: 'pago unico',
      description: 'Ideal para validar oferta o lanzar una marca personal.',
      features: [
        'Landing de 1 pagina',
        'Copy estructurado',
        'Responsive mobile-first',
        'Setup basico de analytics',
      ],
      ctaLabel: 'Elegir Starter',
      highlighted: false,
    },
    {
      name: 'Growth',
      price: '$2,400',
      period: 'pago unico',
      description: 'Para equipos que necesitan conversion y escalabilidad desde el inicio.',
      features: [
        'Landing + secciones avanzadas',
        'Sistema UI reutilizable',
        'Integraciones con herramientas',
        'Optimizacion de performance',
        '2 semanas de soporte',
      ],
      ctaLabel: 'Elegir Growth',
      highlighted: true,
      badge: 'Mas elegido',
    },
    {
      name: 'Scale Partner',
      price: '$3,900',
      period: 'mensual',
      description: 'Acompanamiento continuo para iteracion, experimentos y nuevas features.',
      features: [
        'Roadmap mensual',
        'Nuevas paginas y componentes',
        'A/B testing y mejoras de conversion',
        'Soporte prioritario',
        'Reuniones semanales',
      ],
      ctaLabel: 'Hablar de Scale',
      highlighted: false,
    },
  ];

  readonly integrations: IntegrationContent = {
    eyebrow: 'Integraciones',
    title: 'Conecto tu landing con el stack que ya usa tu equipo.',
    description:
      'Implemento flujos simples para que marketing, ventas y producto trabajen con datos sincronizados.',
    points: [
      'Notion, Trello y Linear para gestion.',
      'Slack, Discord y correo para notificaciones.',
      'HubSpot, MailerLite o ConvertKit para leads.',
      'GA4 y eventos personalizados para decisiones.',
    ],
    image: {
      src: 'https://picsum.photos/seed/integrations-dashboard/1200/900',
      alt: 'Dashboard con herramientas conectadas',
    },
  };

  readonly cta: CtaContent = {
    title: 'Listo para lanzar una landing profesional que venda por ti?',
    supportingText:
      'Reservemos una llamada de 20 minutos y definimos alcance, tiempos y proximo sprint.',
    action: {
      label: 'Reservar llamada',
      href: 'mailto:hola@gabrielpalomino.dev',
    },
  };

  readonly footerLinks: readonly FooterLink[] = [
    { label: 'Servicios', href: '#services' },
    { label: 'Precios', href: '#pricing' },
    { label: 'Integraciones', href: '#integrations' },
    { label: 'Contacto', href: '#contacto' },
  ];
}
