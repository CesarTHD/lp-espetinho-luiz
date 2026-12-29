import { useEffect, useRef, useState } from 'react'
import { Trash2, X } from 'lucide-react'
import { payments, sauces } from '../config/menu'
import { money, orderMessage, plural, type OrderApi } from '../lib/order'
import { Stepper } from './Stepper'
import { WhatsAppIcon } from './ui/Icon'
import { useWhatsApp } from './ui/WhatsAppProvider'

export function OrderDialog({ api, open, onClose }: { api: OrderApi; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const whatsapp = useWhatsApp()
  const [name, setName] = useState('')
  const [payment, setPayment] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    const d = ref.current
    if (open && !d?.open) d?.showModal()
    if (!open && d?.open) d.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const send = () => {
    ref.current?.close()
    whatsapp.open(orderMessage(api, { name, payment, note }))
  }

  return (
    <dialog
      ref={ref}
      className="pedido"
      aria-labelledby="pedido-titulo"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (api.count) send()
        }}
      >
        <header>
          <h2 id="pedido-titulo">Seu pedido</h2>
          <button type="button" className="icone" aria-label="Fechar pedido" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </header>

        <div className="pedido-corpo">
          {api.count === 0 && <p className="vazio">A grelha está vazia. Escolha um espetinho no cardápio.</p>}
          <ul className="pedido-itens">
            {api.lines.map((l) => (
              <li key={l.id}>
                <span>
                  <strong>{l.name}</strong>
                  {l.price !== null && <small>{money(l.price * l.qty)}</small>}
                </span>
                <Stepper name={l.name} qty={l.qty} onAdd={(d) => api.add(l.id, d)} />
              </li>
            ))}
          </ul>

          <fieldset>
            <legend>Molhos</legend>
            <div className="opcoes">
              {sauces.map((s) => (
                <label key={s.id}>
                  <input type="checkbox" checked={api.order.sauces.includes(s.id)} onChange={() => api.toggleSauce(s.id)} />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Pagamento</legend>
            <div className="opcoes">
              {payments.map((p) => (
                <label key={p}>
                  <input type="radio" name="pagamento" checked={payment === p} onChange={() => setPayment(p)} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="campo" htmlFor="nome">
            Seu nome
            <input id="nome" value={name} maxLength={60} autoComplete="given-name" onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="campo" htmlFor="obs">
            Observação
            <textarea id="obs" rows={2} value={note} maxLength={300} placeholder="Ex.: carne bem passada" onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>

        <footer>
          <p>
            <strong>{plural(api.count)}</strong>
            {api.total !== null ? <span>{money(api.total)}</span> : <span>Valor confirmado pelo WhatsApp</span>}
          </p>
          <button type="submit" className="botao zap" disabled={!api.count}>
            <WhatsAppIcon strokeWidth={2} /> Enviar pelo WhatsApp
          </button>
          {api.count > 0 && (
            <button type="button" className="limpar" onClick={api.clear}>
              <Trash2 aria-hidden /> Limpar pedido
            </button>
          )}
        </footer>
      </form>
    </dialog>
  )
}
