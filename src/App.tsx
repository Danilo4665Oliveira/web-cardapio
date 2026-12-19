import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const glyphs = {
  flame: 'M12 22c-4.4 0-7.5-3-7.5-7 0-3 1.6-5.6 3.5-7 .1 2.2 1.2 3 2.1 3.3C10.1 7 13.6 5.1 13 2c3.8 2.4 6.5 7.6 6.5 12.2 0 4.6-3 7.8-7.5 7.8Zm0 0c-2.1 0-3.5-1.4-3.5-3.3 0-1.7 1.1-3 2.1-3.8.1 1 .6 1.5 1.1 1.7.7-1.3 1.1-2.4.9-3.7 1.8 1.5 2.9 3.7 2.9 5.7 0 2-1.4 3.4-3.5 3.4Z',
  home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  menu: 'M4 3v5a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 1-5 4-5 8h5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  star: 'm12 2 3 6.1 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z',
  pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0Zm-5.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  chevron: 'm6 9 6 6 6-6',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  close: 'm6 6 12 12M18 6 6 18',
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
}

type IconName = keyof typeof glyphs
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={glyphs[name]} /></svg>
}

const categories = ['Entradas', 'Petiscos', 'Porções', 'Pratos Principais', 'Hambúrgueres', 'Espetinhos', 'Bebidas', 'Cervejas', 'Drinks', 'Sobremesas'] as const
type Category = typeof categories[number]
type Extra = { name: string; price: number }
type Product = { id: string; name: string; category: Category; description: string; price: number; badge?: string; extras?: Extra[] }
const menu: Product[] = [
  { id: 'frango', name: 'Frango Crocante', category: 'Petiscos', description: 'Iscas de frango empanadas, limão fresco e maionese da casa.', price: 3290, badge: 'MAIS PEDIDO', extras: [{ name: 'Maionese da casa', price: 350 }, { name: 'Molho barbecue', price: 400 }] },
  { id: 'burger', name: 'Brasa Burger', category: 'Hambúrgueres', description: 'Dois burgers na brasa, cheddar derretido, salada e molho da casa no brioche.', price: 3690, badge: 'ESPECIAL DA CASA', extras: [{ name: 'Bacon crocante', price: 650 }, { name: 'Cheddar extra', price: 500 }, { name: 'Burger extra', price: 990 }] },
  { id: 'batata', name: 'Batata Brasa', category: 'Porções', description: 'Batatas douradas com cheddar cremoso, bacon crocante e cebolinha.', price: 3490, extras: [{ name: 'Bacon crocante', price: 650 }, { name: 'Cheddar extra', price: 500 }] },
  { id: 'bolinho', name: 'Bolinho de Costela', category: 'Entradas', description: 'Costela desfiada e casquinha crocante, servida com molho da casa.', price: 2790, extras: [{ name: 'Molho da casa', price: 350 }] },
  { id: 'prato', name: 'Picanha na Brasa', category: 'Pratos Principais', description: 'Picanha fatiada, arroz soltinho e farofa da casa.', price: 6290, extras: [{ name: 'Farofa extra', price: 600 }, { name: 'Arroz extra', price: 700 }] },
  { id: 'espeto', name: 'Espetinho de Carne', category: 'Espetinhos', description: 'Cubos de carne bovina grelhados com pimentões coloridos.', price: 1590, extras: [{ name: 'Farofa extra', price: 600 }] },
  { id: 'pastel', name: 'Pastéis de Queijo', category: 'Petiscos', description: 'Minipastéis dourados e crocantes recheados com queijo.', price: 2490 },
  { id: 'cola', name: 'Refrigerante Cola', category: 'Bebidas', description: 'Refrigerante de cola gelado, servido com gelo.', price: 790, extras: [{ name: 'Limão', price: 100 }] },
  { id: 'cerveja', name: 'Chopp Pilsen', category: 'Cervejas', description: 'Chopp claro e leve, servido bem gelado. 400 ml.', price: 1490 },
  { id: 'caipi', name: 'Caipirinha Clássica', category: 'Drinks', description: 'Cachaça, limão fresco, açúcar e gelo.', price: 2390 },
  { id: 'gin', name: 'Gin Tônica da Casa', category: 'Drinks', description: 'Gin, água tônica, limão e alecrim.', price: 2990 },
  { id: 'brownie', name: 'Brownie da Casa', category: 'Sobremesas', description: 'Brownie de chocolate com sorvete de baunilha e calda de chocolate.', price: 2290, extras: [{ name: 'Bola de sorvete extra', price: 600 }] },
]

const money = (cents: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100)
type Page = 'home' | 'menu'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark'
const control = 'grid size-11 shrink-0 place-items-center rounded-xl hover:bg-paper'

function Brand() {
  return <span className="flex items-center gap-3 text-left"><span className="grid size-11 place-items-center rounded-xl bg-brand text-white shadow-sm"><Icon name="flame" size={26} /></span><span><span className="block font-display text-[29px] leading-[.86] font-extrabold uppercase tracking-wide">Brasa &amp; Bar</span><span className="mt-1 block text-xs font-bold tracking-[.17em] uppercase text-muted">Bar &amp; Restaurante</span></span></span>
}

function Photo({ id, alt, className = '', eager = false }: { id: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={alt || 'Foto indisponível'} className={`grid place-items-center bg-[#30221d] text-white ${className}`}><Icon name="flame" size={34} /></div> : <img src={`${import.meta.env.BASE_URL}menu/${id}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} onError={() => setFailed(true)} />
}

function ProductCard({ product, onOpen, eager }: { product: Product; onOpen: () => void; eager: boolean }) {
  return <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-stroke bg-white shadow-[0_3px_10px_#37201306]">
    <div className="relative overflow-hidden">
      <Photo id={product.id} alt={product.name} eager={eager} className="aspect-[1.83] w-full group-hover:scale-[1.025] motion-safe:transition-transform" />
      {product.badge && <span className={`absolute top-3 left-3 rounded-md px-2 py-1 text-xs font-extrabold tracking-wide ${product.id === 'frango' ? 'bg-brand text-white' : 'bg-[#fff0d9] text-[#703813]'}`}>{product.badge}</span>}
    </div>
    <div className="flex flex-1 flex-col p-4">
      <p className="text-sm font-bold text-brand">{product.category}</p>
      <h3 className="mt-1 text-xl leading-tight font-extrabold tracking-tight">{product.name}</h3>
      <p className="mt-1.5 mb-3 flex-1 text-sm leading-relaxed text-muted">{product.description}</p>
      <div className="flex items-center justify-between gap-2"><span className="text-lg font-extrabold text-brand">{money(product.price)}</span><button aria-label={`Ver detalhes de ${product.name}`} aria-haspopup="dialog" onClick={onOpen} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#fbeae5] px-3 text-sm font-bold text-brand after:absolute after:inset-0 hover:bg-[#f8dcd6] focus-visible:after:rounded-[18px] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-brand">Detalhes <Icon name="arrow" size={16} /></button></div>
    </div>
  </article>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const previous = document.activeElement as HTMLElement | null
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = old; dialog.close(); if (previous?.isConnected) previous.focus() }
  }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) close() }} className="fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none overflow-y-auto rounded-t-3xl bg-white text-ink sm:inset-0 sm:m-auto sm:w-[min(94vw,560px)] sm:rounded-3xl">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-stroke bg-white px-5 py-2 sm:px-6"><h2 id="modal-title" className="text-xl font-extrabold">{title}</h2><button autoFocus aria-label="Fechar" onClick={close} className={control}><Icon name="close" /></button></div>
    {children}
  </dialog>
}

function ProductDetails({ product }: { product: Product }) {
  return <>
    <Photo id={product.id} alt={product.name} eager className="aspect-[2] w-full" />
    <div className="space-y-5 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
      <div><p className="text-sm font-bold text-brand">{product.category}</p><p className="mt-1.5 leading-relaxed text-muted">{product.description}</p><p className="mt-2 text-xl font-extrabold text-brand">{money(product.price)}</p></div>
      {product.extras && <div className="rounded-xl bg-paper px-4 py-3"><h3 className="font-extrabold">Adicionais disponíveis</h3>
        <ul className="mt-1 divide-y divide-stroke">{product.extras.map(extra => <li key={extra.name} className="flex justify-between gap-3 py-2.5 text-sm"><span>{extra.name}</span><strong className="shrink-0">+ {money(extra.price)}</strong></li>)}</ul>
      </div>}
    </div>
  </>
}

const navigation: { id: Page; name: string; icon: IconName }[] = [
  { id: 'home', name: 'Início', icon: 'home' }, { id: 'menu', name: 'Cardápio', icon: 'menu' },
]

function restaurantHours() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date())
  const day = parts.find(part => part.type === 'weekday')?.value
  const hour = Number(parts.find(part => part.type === 'hour')?.value)
  return day !== 'Mon' && hour >= 17
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [category, setCategory] = useState<Category | 'Todos'>('Todos')
  const [product, setProduct] = useState<Product | null>(null)
  const [open, setOpen] = useState(restaurantHours)
  const categoryRef = useRef<HTMLDivElement>(null)
  const [moreCategories, setMoreCategories] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setOpen(restaurantHours()), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    const list = categoryRef.current
    if (!list) return
    const update = () => setMoreCategories(list.scrollLeft + list.clientWidth < list.scrollWidth - 2)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(list)
    list.addEventListener('scroll', update)
    return () => { observer.disconnect(); list.removeEventListener('scroll', update) }
  }, [page])

  function navigate(target: Page) {
    setPage(target)
    setCategory('Todos')
    categoryRef.current?.scrollTo({ left: 0 })
    window.scrollTo({ top: 0 })
  }

  const nav = (mobile: boolean) => navigation.map(item => {
    const active = page === item.id
    return <button key={item.id} onClick={() => navigate(item.id)} aria-current={active ? 'page' : undefined} className={`${mobile ? 'flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 text-sm' : 'flex min-h-12 w-full items-center gap-3 rounded-xl px-3.5 text-sm'} font-bold ${active ? 'bg-[#fbeae5] text-brand' : 'text-muted hover:bg-paper hover:text-ink'}`}><Icon name={item.icon} size={20} />{item.name}</button>
  })
  const shown = category === 'Todos' ? (page === 'home' ? menu.slice(0, 3) : menu) : menu.filter(item => item.category === category)
  return <>
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[228px] flex-col border-r border-stroke bg-white p-5 lg:flex xl:w-[248px] xl:p-6">
      <button onClick={() => navigate('home')} className="mt-2 min-h-11"><Brand /></button>
      <div className="mt-12 mb-3 px-3.5 text-xs font-extrabold tracking-[.16em] text-muted">NAVEGAÇÃO</div>
      <nav aria-label="Navegação principal" className="space-y-1">{nav(false)}</nav>
      <div className="mt-auto rounded-2xl border border-stroke bg-paper p-3.5"><div className="flex items-center gap-2 text-sm font-extrabold"><span className={`size-2 rounded-full ${open ? 'bg-[#248047]' : 'bg-[#956715]'}`} />{open ? 'Aberto agora' : 'Fechado agora'}</div><p className="mt-1.5 text-sm leading-snug text-muted">Ter–Dom · 17h às 00h</p></div>
      <p className="mt-4 text-center text-xs font-semibold tracking-wider text-muted">BRASA &amp; BAR</p>
    </aside>

    <div className="min-h-screen lg:pl-[228px] xl:pl-[248px]">
      <header className="sticky top-0 z-20 border-b border-stroke bg-paper/95 backdrop-blur">
        <div className="mx-auto flex min-h-[70px] max-w-[1350px] items-center justify-between gap-3 px-4 sm:px-8 xl:px-9">
          <button onClick={() => navigate('home')} className="min-h-11 lg:hidden"><Brand /></button>
          <p className="hidden items-center gap-2.5 text-xs font-extrabold tracking-[.17em] text-muted lg:flex"><span className="h-0.5 w-5 bg-brand" /> CARDÁPIO DIGITAL</p>
          <span className="flex items-center gap-2 rounded-full border border-stroke bg-white px-2.5 py-1.5 text-sm font-bold"><span className={`size-2 shrink-0 rounded-full ${open ? 'bg-[#248047]' : 'bg-[#956715]'}`} />{open ? 'Aberto' : 'Fechado'}</span>
        </div>
      </header>

      <main className="mx-auto max-w-[1350px] px-4 pt-5 pb-28 sm:px-8 sm:pt-7 lg:pb-12 xl:px-9">
        {page === 'home' && <>
          <section className="relative isolate flex min-h-[280px] items-center overflow-hidden rounded-[24px] bg-[#241611] text-white sm:min-h-[356px]">
            <Photo id="hero" alt="" eager className="absolute inset-0 -z-20 size-full object-[63%_54%] sm:object-[center_55%]" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#180e0af7_0%,#180e0ad4_34%,#180e0a35_75%),linear-gradient(0deg,#180e0a66,transparent_60%)] sm:bg-[linear-gradient(90deg,#180e0aeb_0%,#180e0aa6_37%,transparent_75%)]" />
            <div className="w-full px-6 py-8 sm:px-10 lg:px-12">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#271711]/75 px-3 py-1.5 text-xs font-extrabold tracking-[.15em] uppercase"><Icon name="flame" size={15} className="text-[#ff795c]" /> Bar &amp; Restaurante</div>
              <h1 className="font-display text-[clamp(3rem,6.4vw,6.1rem)] leading-[.85] font-extrabold uppercase tracking-[-.015em]">Sabor de bar.<br /><span className="text-[#ff694e]">Alma de brasa.</span></h1>
              <p className="mt-4 max-w-[22rem] text-sm leading-relaxed font-medium text-[#fff2e7] sm:text-base">Comida de verdade, drinks gelados e bons momentos à mesa.</p>
              <button onClick={() => navigate('menu')} className={`${primary} mt-5 bg-[#c42e23] px-5`}>Explorar cardápio <Icon name="arrow" size={17} /></button>
            </div>
          </section>
          <div className="mt-4 grid grid-cols-2 gap-1 rounded-2xl border border-stroke bg-white p-2 shadow-[0_3px_10px_#37201306] sm:grid-cols-3 sm:divide-x sm:divide-stroke sm:py-3">
            <Info icon="star" title="4,9 de 5" detail="Avaliação da casa" gold />
            <Info icon="clock" title="17h às 00h" detail="Terça a domingo" />
            <div className="hidden sm:block"><Info icon="pin" title="Atendimento" detail="No local, retirada e delivery" /></div>
          </div>
        </>}

          <section aria-labelledby="categories-title" className={page === 'home' ? 'mt-7' : 'mt-4'}>
            <div className="mb-3 flex items-center gap-2.5"><Icon name="grid" size={18} className="text-brand" /><h2 id="categories-title" className="text-xl font-extrabold tracking-tight">Categorias</h2></div>
            <div className="relative">
              <div ref={categoryRef} className={`flex min-w-0 gap-2.5 overflow-x-auto py-1 pl-1 [scrollbar-width:none] ${moreCategories ? 'pr-14' : 'pr-1'}`}>
                {(['Todos', ...categories] as const).map(item => <button key={item} aria-pressed={category === item} onClick={event => { setCategory(item); event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }} className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 text-sm font-bold ${category === item ? 'border-brand bg-brand text-white' : 'border-stroke bg-white hover:border-brand hover:text-brand'}`}>{item === 'Todos' && <Icon name="grid" size={15} />}{item}</button>)}
              </div>
              {moreCategories && <div className="absolute inset-y-0 right-0 flex items-center bg-[linear-gradient(90deg,transparent,#f8f7f4_32%)] pl-3"><button aria-label="Mostrar mais categorias" className="grid size-11 place-items-center rounded-xl border border-stroke bg-white hover:text-brand" onClick={() => categoryRef.current?.scrollBy({ left: 280, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><Icon name="chevron" size={18} className="-rotate-90" /></button></div>}
            </div>
          </section>
          <section aria-labelledby="products-title" className="mt-7">
            <div className="mb-4 flex items-end justify-between gap-3">
              <div><div className="flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-brand uppercase"><Icon name={page === 'home' && category === 'Todos' ? 'flame' : 'menu'} size={16} /> {page === 'home' && category === 'Todos' ? 'Seleção da casa' : 'Cardápio da casa'}</div>
                <h2 id="products-title" className="mt-0.5 font-display text-[2.65rem] leading-none font-extrabold uppercase tracking-[.005em] sm:text-5xl">{category !== 'Todos' ? category : page === 'home' ? 'Destaques da casa' : 'Cardápio completo'}</h2></div>
              {page === 'home' && <button onClick={() => navigate('menu')} className="flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-extrabold text-brand hover:underline"><span className="hidden sm:inline">Ver cardápio</span><span className="sm:hidden">Ver tudo</span><Icon name="arrow" size={17} /></button>}
            </div>
            <div className="grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 xl:grid-cols-3 xl:gap-5">
              {shown.map((item, index) => <ProductCard key={item.id} product={item} eager={index < 3} onOpen={() => setProduct(item)} />)}
            </div>
          </section>
      </main>
    </div>

    <nav aria-label="Navegação inferior" className="fixed inset-x-0 bottom-0 z-30 border-t border-stroke bg-white px-3 pt-1.5 pb-[max(.375rem,env(safe-area-inset-bottom))] shadow-[0_-4px_18px_#3720130c] lg:hidden"><div className="mx-auto grid max-w-md grid-cols-2 gap-2">{nav(true)}</div></nav>
    {product && <Modal title={product.name} close={() => setProduct(null)}><ProductDetails product={product} /></Modal>}
  </>
}

function Info({ icon, title, detail, gold = false }: { icon: IconName; title: string; detail: string; gold?: boolean }) {
  return <div className="flex h-full items-center gap-3 px-2 py-1.5 sm:px-3 xl:px-4"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${gold ? 'bg-[#fff0d7] text-[#92530b]' : 'bg-[#fbeae5] text-brand'}`}><Icon name={icon} size={19} className={gold ? 'fill-current' : ''} /></span><div><p className="text-sm font-extrabold">{title}</p><p className="mt-0.5 text-sm text-muted">{detail}</p></div></div>
}
