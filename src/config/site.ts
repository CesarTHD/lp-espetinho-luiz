import type { SiteConfig } from './types'

/**
 * ============================================================
 *  DADOS DO CLIENTE — edite aqui para personalizar o site.
 * ============================================================
 *
 * Este arquivo é importado também pelo vite.config.ts (meta tags),
 * portanto deve conter apenas dados (sem imports de imagens/JSX).
 */
export const site: SiteConfig = {
  name: "Espetinho's Luiz CWB",
  shortName: 'Luiz CWB',
  tagline: 'Umbará, Curitiba/PR',
  slogan: 'Sabor e qualidade em cada espetinho!',

  brand: {
    emblem: { src: '/images/logo.webp', alt: "Logo do Espetinho's Luiz CWB", width: 300, height: 300 },
    logo: { src: '/images/logo.webp', alt: "Logo do Espetinho's Luiz CWB", width: 300, height: 300 },
  },

  contact: {
    whatsapp: {
      // Apenas dígitos: DDI + DDD + número
      number: '5541995125711',
      display: '(41) 99512-5711',
      defaultMessage: 'Olá, Luiz! Quero pedir uns espetinhos.',
    },
    instagram: { handle: '@luizabreucwb', url: 'https://www.instagram.com/luizabreucwb/' },
    email: null,
    address: 'Rua Benedito Cordeiro, 837, Umbará, Curitiba/PR',
    openingHours: null, // ex.: ['Terça a domingo, 18h às 23h'] (confirmar com o Luiz)
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=' +
      encodeURIComponent('Rua Benedito Cordeiro, 837, Umbará, Curitiba - PR'),
  },

  legal: { technicalResponsible: null, extraLines: [] },

  seo: {
    title: "Espetinho's Luiz CWB | Cardápio de espetinhos no Umbará, Curitiba",
    description:
      'Carne, frango, porco, kafta, coração e queijo coalho na brasa, com seis molhos. Monte seu pedido e envie pelo WhatsApp. Umbará, Curitiba/PR.',
    siteUrl: '', // definir quando houver domínio (ou use VITE_SITE_URL)
    ogImage: '/og-image.jpg',
    locale: 'pt_BR',
    themeColor: '#110D0C',
    noindex: true, // protótipo: não indexar
  },

  demo: {
    enabled: true,
    allowRealLinkFromModal: true,
    footerNotice: 'Protótipo demonstrativo. Site não oficial.',
  },

  theme: {
    colors: {
      primary: '#110D0C',
      primarySoft: '#2A201C',
      accent: '#FFE11A',
      accentDeep: '#C4121A',
      white: '#FFFFFF',
      surface: '#FFF6E6',
      muted: '#6B5A50',
    },
  },
}
