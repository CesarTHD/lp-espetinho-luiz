import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { site } from '../../config/site'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { WhatsAppIcon } from './Icon'

interface Props {
  message: string | null
  onClose: () => void
}

/** Aviso exibido no modo demonstração no lugar do redirecionamento ao WhatsApp. */
export function DemoModal({ message, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const isOpen = message !== null

  useEffect(() => {
    if (!isOpen) return
    const previous = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Fechar aviso"
            tabIndex={-1}
            className="absolute inset-0 bg-primary/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-surface/95 p-8 text-primary shadow-2xl backdrop-blur-2xl sm:p-10"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-accent)_30%,transparent)_0%,transparent_70%)]" aria-hidden />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full p-2 text-primary/60 transition hover:bg-primary/5 hover:text-primary"
              aria-label="Fechar"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>

            <p className="eyebrow text-accent-deep">Modo demonstração</p>
            <h2 id="demo-title" className="mt-4 text-[1.6rem] leading-snug">
              Aqui o visitante seria direcionado ao WhatsApp.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink">
              Nesta versão de apresentação nenhuma mensagem é enviada. No site oficial, o botão abrirá
              uma conversa com <strong className="font-medium text-primary">{site.contact.whatsapp.display}</strong>{' '}
              com o texto:
            </p>
            <blockquote className="mt-5 border-l border-accent pl-4 max-h-52 overflow-y-auto text-base leading-relaxed whitespace-pre-line text-primary">
              {message}
            </blockquote>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={onClose} className="btn-primary">
                Entendi
              </button>
              {site.demo.allowRealLinkFromModal && (
                <a
                  href={buildWhatsAppUrl(message ?? undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-2 py-3 text-xs tracking-wide text-ink underline-offset-4 hover:text-primary hover:underline"
                >
                  <WhatsAppIcon className="size-4" />
                  Testar link real
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
