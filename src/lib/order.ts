import { useEffect, useState } from 'react'
import { sauces, skewers } from '../config/menu'

export interface Order {
  items: Record<string, number>
  sauces: string[]
}
const KEY = 'luizcwb:pedido'
const empty: Order = { items: {}, sauces: [] }

/** Lê o pedido salvo, descartando itens que saíram do cardápio. */
function load(): Order {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Order> | null
    if (!raw) return empty
    const items: Record<string, number> = {}
    for (const { id } of skewers) {
      const n = Math.floor(Number(raw.items?.[id]))
      if (n > 0) items[id] = Math.min(n, 99)
    }
    return { items, sauces: sauces.map((s) => s.id).filter((id) => raw.sauces?.includes(id)) }
  } catch {
    return empty
  }
}

export function useOrder() {
  const [order, setOrder] = useState(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(order))
    } catch {
      /* navegação privada: o pedido só não fica salvo */
    }
  }, [order])

  const add = (id: string, delta: number) =>
    setOrder((o) => {
      const items = { ...o.items }
      const n = Math.min((items[id] ?? 0) + delta, 99)
      if (n > 0) items[id] = n
      else delete items[id]
      return { ...o, items }
    })
  const toggleSauce = (id: string) =>
    setOrder((o) => ({ ...o, sauces: o.sauces.includes(id) ? o.sauces.filter((s) => s !== id) : [...o.sauces, id] }))
  const clear = () => setOrder(empty)

  const lines = skewers.filter((s) => order.items[s.id]).map((s) => ({ ...s, qty: order.items[s.id] }))
  const count = lines.reduce((t, l) => t + l.qty, 0)
  /** Só há total quando todos os itens escolhidos têm preço. */
  const total = lines.length && lines.every((l) => l.price !== null) ? lines.reduce((t, l) => t + l.qty * l.price!, 0) : null
  return { order, lines, count, total, add, toggleSauce, clear }
}
export type OrderApi = ReturnType<typeof useOrder>

export const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export const plural = (n: number) => `${n} ${n === 1 ? 'espetinho' : 'espetinhos'}`

export function orderMessage(o: OrderApi, extra: { name: string; payment: string; note: string }) {
  const chosen = sauces.filter((s) => o.order.sauces.includes(s.id)).map((s) => s.name)
  return [
    'Olá, Luiz! Quero fazer um pedido:',
    '',
    ...o.lines.map((l) => `${l.qty}x ${l.name}`),
    '',
    chosen.length && `Molhos: ${chosen.join(', ')}`,
    o.total !== null && `Total: ${money(o.total)}`,
    extra.payment && `Pagamento: ${extra.payment}`,
    extra.name.trim() && `Nome: ${extra.name.trim()}`,
    extra.note.trim() && `Observação: ${extra.note.trim()}`,
  ]
    .filter((l) => typeof l === 'string')
    .join('\n')
    .trim()
}
