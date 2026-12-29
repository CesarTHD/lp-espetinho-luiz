import { useState } from 'react'
import { Check, CreditCard, MapPin, Plus, ShoppingBag } from 'lucide-react'
import { OrderDialog } from './components/OrderDialog'
import { Stepper } from './components/Stepper'
import { InstagramIcon, WhatsAppIcon } from './components/ui/Icon'
import { WhatsAppProvider, useWhatsApp } from './components/ui/WhatsAppProvider'
import { categories, posts, sauces, skewers } from './config/menu'
import { site } from './config/site'
import type { Category, Skewer } from './config/types'
import { isDemo } from './lib/flags'
import { money, plural, useOrder, type OrderApi } from './lib/order'

export default function App() {
  return (
    <WhatsAppProvider>
      <Page />
    </WhatsAppProvider>
  )
}

function Page() {
  const api = useOrder()
  const [open, setOpen] = useState(false)
  const { emblem } = site.brand
  return (
    <>
      <a href="#cardapio" className="pular">Pular para o cardápio</a>
      <header className="topo">
        <a href="#inicio" className="marca">
          <img src={emblem.src} alt="" width={56} height={56} />
          <span>
            Espetinho's <b>Luiz CWB</b>
          </span>
        </a>
        <nav aria-label="Seções">
          <a href="#cardapio">Espetinhos</a>
          <a href="#molhos">Molhos</a>
          <a href="#onde">Onde estamos</a>
        </nav>
        <button type="button" className="sacola" onClick={() => setOpen(true)} aria-label={`Ver pedido, ${plural(api.count)}`}>
          <ShoppingBag aria-hidden /> <span>Pedido</span> {api.count > 0 && <b>{api.count}</b>}
        </button>
      </header>

      <main>
        <Hero />
        <Menu api={api} />
        <Sauces api={api} />
        <Gallery />
        <Place />
      </main>

      <footer className="rodape">
        <img src={emblem.src} alt={emblem.alt} width={110} height={110} loading="lazy" />
        <p>
          <strong>{site.name}</strong>
          {site.contact.address}
        </p>
        <p>
          <a href={site.contact.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {site.contact.instagram.handle}</a>
          <span>WhatsApp {site.contact.whatsapp.display}</span>
        </p>
        {isDemo && <small>{site.demo.footerNotice}</small>}
      </footer>

      {api.count > 0 && (
        <button type="button" className="barra" onClick={() => setOpen(true)}>
          <b>{api.count}</b>
          <span>{api.count === 1 ? 'espetinho na grelha' : 'espetinhos na grelha'}</span>
          <strong>{api.total !== null ? money(api.total) : 'Ver pedido'}</strong>
        </button>
      )}
      <OrderDialog api={api} open={open} onClose={() => setOpen(false)} />
    </>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <img className="hero-foto" src="/images/hero.webp" alt="Espetinhos de queijo, carne, frango e linguiça assando sobre a brasa" width={1800} height={1200} fetchPriority="high" />
      <div className="faiscas" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ left: `${4 + i * 8.1}%`, animationDelay: `${-((i * 1.7) % 6)}s`, animationDuration: `${5 + ((i * 3) % 4)}s` }} />
        ))}
      </div>
      <div className="hero-faixa" aria-hidden />
      <div className="hero-texto">
        <h1>Sabor e qualidade em cada espetinho!</h1>
        <p>{skewers.length} espetinhos na brasa e {sauces.length} molhos para acompanhar, no Umbará, em Curitiba.</p>
        <div className="acoes">
          <a className="botao amarelo" href="#cardapio">Montar meu pedido</a>
          <a className="botao contorno" href={site.contact.directionsUrl!} target="_blank" rel="noopener noreferrer">
            <MapPin aria-hidden /> Como chegar
          </a>
        </div>
      </div>
    </section>
  )
}

function Menu({ api }: { api: OrderApi }) {
  const [cat, setCat] = useState<Category | null>(null)
  return (
    <section className="cardapio" id="cardapio" aria-labelledby="t-cardapio">
      <div className="miolo">
        <div className="cabeca">
          <h2 id="t-cardapio">Escolha seu espetinho</h2>
          <div className="filtros" role="group" aria-label="Filtrar cardápio">
            <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)}>Todos</button>
            {categories.map((c) => (
              <button type="button" key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>
            ))}
          </div>
        </div>
        <ul className="grelha">
          {skewers.filter((s) => !cat || s.category === cat).map((s) => (
            <Card key={s.id} item={s} qty={api.order.items[s.id] ?? 0} onAdd={(d) => api.add(s.id, d)} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Card({ item, qty, onAdd }: { item: Skewer; qty: number; onAdd: (d: number) => void }) {
  return (
    <li className={qty ? 'cartao na-grelha' : 'cartao'}>
      <div className="cartao-fogo">
        <img src={`/images/cardapio/${item.id}.webp`} alt="" width={1400} height={340} loading="lazy" />
        {item.isNew && <span className="novo">Novo</span>}
      </div>
      <div className="cartao-texto">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          {item.price !== null && <p className="preco">{money(item.price)}</p>}
        </div>
        {qty ? (
          <Stepper name={item.name} qty={qty} onAdd={onAdd} />
        ) : (
          <button type="button" className="adicionar" aria-label={`Adicionar ${item.name}`} onClick={() => onAdd(1)}>
            <Plus aria-hidden /> Adicionar
          </button>
        )}
      </div>
    </li>
  )
}

function Sauces({ api }: { api: OrderApi }) {
  return (
    <section className="molhos" id="molhos" aria-labelledby="t-molhos">
      <div className="miolo">
        <h2 id="t-molhos">Venha conhecer nossos molhos</h2>
        <p>Toque nos que você quer junto com o pedido.</p>
        <ul>
          {sauces.map((s) => {
            const on = api.order.sauces.includes(s.id)
            return (
              <li key={s.id}>
                <button type="button" aria-pressed={on} onClick={() => api.toggleSauce(s.id)}>
                  <span className="pote">
                    <img src={`/images/molhos/${s.id}.webp`} alt="" width={420} height={420} loading="lazy" />
                    {on && <Check aria-hidden strokeWidth={3} />}
                  </span>
                  <strong>{s.name}</strong>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Gallery() {
  const { handle, url } = site.contact.instagram
  return (
    <section className="insta" aria-labelledby="t-insta">
      <div className="miolo">
        <div className="insta-texto">
          <h2 id="t-insta">Bateu a fome?</h2>
          <p>Os espetinhos do Luiz também estão no Instagram. Siga para acompanhar as novidades.</p>
          <a className="botao vermelho" href={url} target="_blank" rel="noopener noreferrer">
            <InstagramIcon strokeWidth={2} /> {handle}
          </a>
        </div>
        <div className="mosaico">
          {posts.map((p) => (
            <img key={p.id} src={`/images/instagram/${p.id}.webp`} alt={p.alt} width={245} height={325} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}

function Place() {
  const whatsapp = useWhatsApp()
  const { directionsUrl, openingHours } = site.contact
  return (
    <section className="onde" id="onde" aria-labelledby="t-onde">
      <div className="miolo">
        <div>
          <h2 id="t-onde">Esperamos por você!</h2>
          <address>
            Rua Benedito Cordeiro, 837
            <span>Umbará, Curitiba/PR</span>
          </address>
          {openingHours?.map((h) => <p key={h}>{h}</p>)}
          <div className="acoes">
            <a className="botao amarelo" href={directionsUrl!} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden /> Como chegar
            </a>
            <button type="button" className="botao contorno" onClick={() => whatsapp.open()}>
              <WhatsAppIcon strokeWidth={2} /> {site.contact.whatsapp.display}
            </button>
          </div>
        </div>
        <div className="pagamento">
          <CreditCard aria-hidden strokeWidth={1.5} />
          <h3>Aceitamos todos os cartões e Pix</h3>
          <p>Crédito e débito: Visa, Mastercard e Elo.</p>
        </div>
      </div>
    </section>
  )
}
