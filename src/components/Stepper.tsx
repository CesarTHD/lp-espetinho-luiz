import { Minus, Plus } from 'lucide-react'

export function Stepper({ name, qty, onAdd }: { name: string; qty: number; onAdd: (delta: number) => void }) {
  return (
    <div className="stepper" role="group" aria-label={`Quantidade de ${name}`}>
      <button type="button" aria-label={`Tirar um ${name}`} onClick={() => onAdd(-1)}>
        <Minus aria-hidden />
      </button>
      <output aria-live="polite">{qty}</output>
      <button type="button" aria-label={`Mais um ${name}`} disabled={qty >= 99} onClick={() => onAdd(1)}>
        <Plus aria-hidden />
      </button>
    </div>
  )
}
