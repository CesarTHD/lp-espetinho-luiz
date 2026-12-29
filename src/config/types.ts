/**
 * Tipos do template. Toda informação específica do cliente vive em
 * `site.ts` (dados institucionais) e `menu.ts` (cardápio).
 * Nenhum componente deve conter dados do cliente diretamente.
 */

export interface ThemeColors {
  /** Cor principal (escura) — fundos escuros e textos de título */
  primary: string
  /** Variação mais clara da cor principal */
  primarySoft: string
  /** Cor de destaque (detalhes, linhas, textos sobre fundo escuro) */
  accent: string
  /** Destaque mais escuro — textos na cor de destaque sobre fundo claro (contraste AA) */
  accentDeep: string
  white: string
  /** Fundo claro das seções claras */
  surface: string
  /** Cinza para textos corridos */
  muted: string
}

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
  /** CSS object-position, ex.: "50% 20%" */
  position?: string
}

export interface SiteConfig {
  name: string
  /** Nome curto exibido no logotipo tipográfico */
  shortName: string
  tagline: string
  slogan: string

  brand: {
    /** Emblema (fundo transparente) usado no cabeçalho e rodapé */
    emblem: ImageAsset
    /** Logo completo original (referência) */
    logo: ImageAsset
  }

  contact: {
    whatsapp: {
      /** Apenas dígitos, com DDI + DDD. Ex.: 5561993169810 */
      number: string
      display: string
      defaultMessage: string
    }
    instagram: { handle: string; url: string }
    website?: { display: string; url: string }
    email?: string | null
    /** Preencher somente após confirmação do cliente */
    address?: string | null
    /** Preencher somente após confirmação do cliente */
    openingHours?: string[] | null
    /** URL de incorporação do Google Maps (iframe src) — após confirmação */
    mapEmbedUrl?: string | null
    /** Link "Como chegar" (Google Maps) — após confirmação */
    directionsUrl?: string | null
  }

  legal: {
    /** Ex.: "Responsável técnico: Nome — Registro 00000". Preencher após validação. */
    technicalResponsible?: string | null
    /** Outras linhas obrigatórias (CNPJ, registros etc.) */
    extraLines?: string[]
  }

  seo: {
    title: string
    description: string
    /** URL pública final, sem barra no fim. Pode ser sobrescrita por VITE_SITE_URL */
    siteUrl: string
    ogImage: string
    locale: string
    themeColor: string
    /** true = noindex/nofollow (protótipo). Pode ser sobrescrito por VITE_NOINDEX */
    noindex: boolean
  }

  demo: {
    /** true = botões de WhatsApp abrem aviso de demonstração. Sobrescrito por VITE_DEMO_MODE */
    enabled: boolean
    /** Exibe, no aviso, um botão para abrir o link real de forma consciente */
    allowRealLinkFromModal: boolean
    /** Linha discreta no rodapé durante a demonstração */
    footerNotice: string
  }

  theme: { colors: ThemeColors }
}

export type Category = 'bovino' | 'frango' | 'suino' | 'queijo'

export interface Skewer {
  id: string
  name: string
  description: string
  category: Category
  /** Em reais, ex.: 9.5. Enquanto for null, o preço não aparece no site. */
  price: number | null
  isNew?: boolean
}

export interface Sauce {
  id: string
  name: string
}
