import { site } from '../config/site'

const bool = (value: string | undefined, fallback: boolean) =>
  value === undefined || value === '' ? fallback : value === 'true' || value === '1'

/** Modo demonstração: config em site.ts, sobrescrito por VITE_DEMO_MODE. */
export const isDemo = bool(import.meta.env.VITE_DEMO_MODE, site.demo.enabled)
