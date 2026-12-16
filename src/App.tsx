import { useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';

const paths = {
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z M9 12l2 2 4-4',
  search: 'M21 21l-4.4-4.4 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  cart: 'M2 3h3l3 13h11l3-10H6 M10 21h.01 M18 21h.01',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  down: 'm6 9 6 6 6-6', left: 'm12 5-7 7 7 7 M5 12h14', chevron: 'm15 6-6 6 6 6',
  headset: 'M3 14v-2a9 9 0 1 1 18 0v2 M6 12H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1z M18 12h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1z M19 18a4 4 0 0 1-4 4h-3',
  truck: 'M1 4h14v13H1z M15 9h4l3 4v4h-7 M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M21 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  box: 'm3 7 9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7.5 5l9 4',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17 4a4 4 0 0 1 0 8 M22 21v-2a4 4 0 0 0-3-4',
  camera: 'M3 6h13v12H3z M16 10l5-3v10l-5-3', alarm: 'M5 17h14l-2-3V9a5 5 0 1 0-10 0v5z M10 21h4',
  fire: 'M12 22c-5 0-8-4-7-8 1-3 3-4 4-7 1 2 2 3 2 5 3-3 4-6 3-10 4 4 6 8 6 12 0 5-3 8-8 8Z',
  gate: 'M3 21V5h18v16 M3 18h18 M8 5v13 M16 5v13 M12 5v13',
  screen: 'M3 4h18v13H3z M8 21h8 M12 17v4',
  cable: 'M7 3v4 M11 3v4 M5 7h8v4a4 4 0 0 1-8 0z M9 15v3a3 3 0 0 0 6 0v-4a3 3 0 0 1 6 0v5',
  tag: 'M3 3h8l10 10-8 8L3 11z M7.5 7.5h.01', menu: 'M3 6h18 M3 12h18 M3 18h18',
  plus: 'M12 5v14 M5 12h14', minus: 'M5 12h14', close: 'm6 6 12 12 M18 6 6 18',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M12 6v6l4 2',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3.4-2 2a16 16 0 0 0 7 7l2-2 3.5.7a2 2 0 0 1 1.7 2.1Z',
  trash: 'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',
  check: 'm5 12 4 4L19 6', sliders: 'M4 7h16 M4 17h16 M8 4v6 M16 14v6',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17.5 6.5h.01',
  send: 'M22 2 9 15 M22 2l-7 20-6-7-7-6 20-7Z',
};
type IconName = keyof typeof paths;
function Icon({ name, size = 22, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name]} /></svg>;
}

const categories: { id: string; title: string; icon: IconName }[] = [
  { id: 'cctv', title: 'دوربین مداربسته', icon: 'camera' },
  { id: 'intrusion', title: 'دزدگیر اماکن', icon: 'alarm' },
  { id: 'fire', title: 'اعلام حریق', icon: 'fire' },
  { id: 'gate', title: 'جک پارکینگی', icon: 'gate' },
  { id: 'intercom', title: 'مانیتور دربازکن تصویری', icon: 'screen' },
  { id: 'network', title: 'کابل شبکه', icon: 'cable' },
];
type Product = { id: string; name: string; category: number; demoPrice: number | null; available: boolean; brand: string | null; description: string; specs: [string, string][]; warranty: string | null; popularity: number };
// Catalog fixtures: prices and stock are for interaction testing only. Unknown commercial and technical data stays unset.
const products: Product[] = [
  ['bullet-camera', 'دوربین مداربسته بولت', 0, 2450000, true, 'نمونه‌ای از دوربین‌های نظارتی با بدنهٔ بولت برای طراحی یک سیستم نظارت تصویری.'],
  ['alarm-kit', 'کیت دزدگیر اماکن', 1, 3680000, true, 'نمونه‌ای از مجموعهٔ تجهیزات هشدار ورود برای بررسی نیازهای حفاظتی یک فضا.'],
  ['smoke-detector', 'دتکتور دود سقفی', 2, 890000, true, 'نمونه‌ای از تجهیزات تشخیص دود برای بررسی در طراحی سامانهٔ اعلام حریق.'],
  ['gate-motor', 'جک بازویی درب پارکینگ', 3, 11900000, true, 'نمونه‌ای از تجهیزات اتوماسیون درب پارکینگ؛ سازگاری با درب باید پیش از خرید بررسی شود.'],
  ['video-monitor', 'مانیتور دربازکن تصویری', 4, null, false, 'نمونه‌ای از نمایشگر داخلی دربازکن تصویری برای بررسی در کنار پنل ورودی ساختمان.'],
  ['network-cable', 'کابل شبکه با سوکت', 5, 390000, true, 'نمونه‌ای از کابل اتصال تجهیزات شبکه؛ طول و ردهٔ کابل هنوز درج نشده است.'],
].map(([id, name, category, demoPrice, available, description], index) => ({ id, name, category, demoPrice, available, description, brand: null, specs: [], warranty: null, popularity: 100 - index } as Product));

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: 'shield', title: 'تضمین اصالت کالا', text: 'انتخاب مطمئن تجهیزات' },
  { icon: 'truck', title: 'ارسال به سراسر کشور', text: 'هماهنگی ارسال سفارش' },
  { icon: 'headset', title: 'مشاوره تخصصی', text: 'راهنمایی پیش از خرید' },
  { icon: 'users', title: 'فروش عمده و همکاری', text: 'ویژه همکاران و سازمان‌ها' },
];
const nav = [['/', 'خانه'], ['/shop', 'فروشگاه'], ['/wholesale', 'همکاری عمده'], ['/about', 'درباره ما'], ['/contact', 'تماس با ما']];
const number = (value: number) => new Intl.NumberFormat('fa-IR').format(value);
const digits = (str: string) => str.replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) >= 1776 ? c.charCodeAt(0) - 1776 : c.charCodeAt(0) - 1632));
const normalized = (str: string) => digits(str).trim().toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ');
const shopLink = (params: URLSearchParams | Record<string, string> = {}) => {
  const query = new URLSearchParams(params).toString();
  return `#/shop${query ? `?${query}` : ''}`;
};
const productLink = (p: Product) => `#/product/${p.id}`;
const container = 'mx-auto w-full max-w-[1328px] px-5 sm:px-8 lg:px-12';
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#103cb4] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-muted';
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand';
const field = 'min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-muted';
const panel = 'rounded-2xl border border-line bg-white';
const darkButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#5b6d84] bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/15';
const initialRoute = () => window.location.hash.slice(1) || '/';
type Cart = Record<string, number>;

function Logo({ light = false }: { light?: boolean }) {
  return <a href="#/" aria-label="دژگارد، خانه" className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 ${light ? 'text-white' : 'text-ink'}`}>
    <svg aria-hidden="true" width="43" height="46" viewBox="0 0 43 46" fill="none"><path d="M21.5 1 41 8v12c0 11-7.6 19.1-19.5 25C9.6 39.1 2 31 2 20V8L21.5 1Z" fill="#174ddc"/><path d="M13 13h10a8 8 0 0 1 0 16h-8v-6h8a2 2 0 1 0 0-4H13v-6Z" fill="white"/><path d="m14 31 4 3 7-5h-6l-5 2Z" fill="#6de2ff"/></svg>
    <span><strong className="block text-[26px] leading-[1.05] font-black">دژگارد</strong><span lang="en" dir="ltr" className="block pt-1 text-[12px] leading-none font-extrabold tracking-[.13em]">DEZH GARD</span></span>
  </a>;
}

function Picture({ index, alt, className = '', zoom = false }: { index: number; alt: string; className?: string; zoom?: boolean }) {
  return <div className={`relative isolate overflow-hidden bg-[#f0f2f7] ${className}`}>
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-brand"><Icon name={categories[index].icon} size={42} /></div>
    <img src={`./equipment-${index}.webp`} alt={alt} onError={event => { event.currentTarget.hidden = true; }} className={`relative h-full w-full object-contain mix-blend-multiply ${zoom ? 'scale-[1.4]' : ''}`} />
  </div>;
}

function Header({ current, count, account }: { current: string; count: number; account: () => void }) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState<'menu' | 'categories' | null>(null);
  const active = current.startsWith('/product') ? '/shop' : current.split('?')[0];
  const toggle = (value: typeof open) => setOpen(prev => prev === value ? null : value);
  const menus = useRef<HTMLDivElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const catTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => { if (event.target instanceof Node && !menus.current?.contains(event.target)) setOpen(null); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  function submit(event: FormEvent) {
    event.preventDefault();
    setOpen(null);
    window.location.hash = shopLink(search.trim() ? { q: search.trim() } : {});
  }
  return <header ref={menus} onKeyDown={event => { if (event.key === 'Escape' && open) { (open === 'menu' ? menuTrigger : catTrigger).current?.focus(); setOpen(null); } }}>
    <div className="bg-night text-[#dce8f7]">
      <div className={`${container} flex min-h-9 items-center justify-between gap-2 text-sm`}>
        <span className="inline-flex items-center gap-2 py-1.5"><span className="size-1.5 shrink-0 rounded-full bg-cyan-300" /> فروشگاه تخصصی تجهیزات امنیتی و هوشمند</span>
        <a href="#/contact" className="hidden min-h-9 items-center gap-2 hover:text-white sm:flex"><Icon name="headset" size={16} /> مشاوره و پشتیبانی</a>
      </div>
    </div>
    <div className="border-b border-line">
      <div className={`${container} grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 py-3 lg:grid-cols-[auto_minmax(250px,600px)_auto] lg:justify-between lg:gap-x-8 lg:py-[19px]`}>
        <button type="button" ref={menuTrigger} onClick={() => toggle('menu')} aria-label="منوی اصلی" aria-expanded={open === 'menu'} aria-controls="mobile-nav" className={`${secondary} px-2.5 lg:hidden`}><Icon name={open === 'menu' ? 'close' : 'menu'} /></button>
        <Logo />
        <form onSubmit={submit} role="search" className="col-span-3 row-start-2 flex min-w-0 items-center rounded-lg border border-line bg-surface focus-within:ring-2 focus-within:ring-brand lg:col-span-1 lg:row-start-auto ">
          <input aria-label="جستجوی محصولات" value={search} onChange={e => setSearch(e.target.value)} placeholder="جستجو در محصولات دژگارد…" className="min-h-11 min-w-0 flex-1 bg-transparent px-4 text-sm outline-none! placeholder:text-muted" />
          <button aria-label="جستجو" className="grid size-11 shrink-0 place-items-center text-muted hover:text-brand"><Icon name="search" size={20} /></button>
        </form>
        <div className="flex items-center gap-2">
          <button type="button" onClick={account} aria-label="حساب کاربری" className={`${secondary} px-3`}><Icon name="user" size={19} /><span className="hidden sm:inline">ورود / ثبت‌نام</span></button>
          <a href="#/cart" aria-label={`سبد خرید، ${number(count)} کالا`} className="relative grid size-11 place-items-center rounded-lg bg-[#eaf0ff] text-brand hover:bg-[#dce7ff]"><Icon name="cart" size={22} /><span className="absolute -end-1.5 -top-1.5 grid min-h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{number(count)}</span></a>
        </div>
      </div>
    </div>
    <div className="relative z-20">
      <div className={`${container} hidden min-h-[56px] items-center gap-8 lg:flex`}>
        <button type="button" ref={catTrigger} aria-expanded={open === 'categories'} aria-controls="desktop-categories" onClick={() => toggle('categories')} className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-[#eaf0ff] px-3.5 text-sm font-extrabold text-brand"><Icon name="grid" size={17} /> دسته‌بندی محصولات <Icon name="down" size={15} /></button>
        <nav aria-label="منوی اصلی" className="flex flex-1 items-center gap-7">
          {nav.map(([url, label]) => <a href={`#${url}`} key={url} onClick={() => setOpen(null)} aria-current={active === url ? 'page' : undefined} className={`flex min-h-[56px] items-center border-b-2 pt-0.5 text-sm font-bold hover:text-brand ${active === url ? 'border-brand text-brand' : 'border-transparent text-muted'}`}>{label}</a>)}
        </nav>
        <a href="#/contact" className="flex min-h-11 items-center gap-2 text-sm font-bold text-muted hover:text-brand"><Icon name="phone" size={16} /> تماس با کارشناسان</a>
      </div>
      {open === 'categories' && <div className={`${container} pointer-events-none absolute inset-x-0 top-full hidden lg:block`}><div id="desktop-categories" className={`${panel} pointer-events-auto w-64 p-2 shadow-xl`}>{categories.map(c => <a key={c.id} onClick={() => setOpen(null)} href={shopLink({ cat: c.id })} className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm hover:bg-surface hover:text-brand"><Icon name={c.icon} size={19} />{c.title}</a>)}</div></div>}
      {open === 'menu' && <nav id="mobile-nav" aria-label="منوی موبایل" className="absolute inset-x-0 top-full max-h-[65vh] overflow-y-auto border-y border-line bg-white px-5 py-2 shadow-xl lg:hidden">{nav.map(([url, label]) => <a key={url} onClick={() => setOpen(null)} href={`#${url}`} aria-current={active === url ? 'page' : undefined} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-bold ${active === url ? 'bg-surface text-brand' : ''}`}>{label}</a>)}<div className="mt-2 border-t border-line pt-2">{categories.map(c => <a key={c.id} onClick={() => setOpen(null)} href={shopLink({ cat: c.id })} className="flex min-h-11 items-center gap-2 px-3 text-sm"><Icon name={c.icon} size={18} />{c.title}</a>)}</div></nav>}
    </div>
  </header>;
}

function SectionHeading({ label, title, link }: { label: string; title: string; link?: string }) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div><div className="mb-1.5 flex items-center gap-2 text-sm font-extrabold text-brand"><span className="h-0.5 w-5 rounded-full bg-brand" />{label}</div><h2 className="text-[26px] leading-tight font-black sm:text-[32px]">{title}</h2></div>
    {link && <a href={link} className={`${secondary} text-brand`}>مشاهده همه <Icon name="left" size={17} /></a>}
  </div>;
}

function Price({ value }: { value: number | null }) {
  return value === null ? <span className="text-sm font-bold text-muted">نیاز به استعلام</span> : <span className="text-lg font-extrabold">{number(value)} <span className="text-sm font-medium text-muted">تومان</span></span>;
}
function Stock({ available }: { available: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${available ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}><span className="size-1.5 rounded-full bg-current" />{available ? 'موجود در دمو' : 'ناموجود در دمو'}</span>;
}
function ProductCard({ product: p, add }: { product: Product; add: (p: Product, quantity?: number) => void }) {
  return <article className={`${panel} flex min-w-0 flex-col overflow-hidden p-3 transition-shadow hover:shadow-lg`}>
    <div className="relative">
      <a className="block rounded-xl" href={productLink(p)}><Picture index={p.category} alt={p.name} className="h-39 rounded-xl sm:h-44" /></a>
      <div className="pointer-events-none absolute start-2 top-2"><Stock available={p.available} /></div>
    </div>
    <div className="flex flex-1 flex-col px-1 pt-3">
      <span className="text-sm text-muted">{categories[p.category].title}</span>
      <a className="flex min-h-11 items-center font-extrabold hover:text-brand" href={productLink(p)}>{p.name}</a>
      <div className="mt-auto pt-1">
        {p.demoPrice !== null && <span className="block text-sm text-muted">قیمت نمونه</span>}
        <Price value={p.demoPrice} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
        <a href={productLink(p)} className={`${secondary} flex-1 px-2`}>جزئیات</a>
        <button type="button" className={`${primary} flex-1 px-2`} disabled={!p.available || p.demoPrice === null} onClick={() => add(p)} aria-label={`افزودن ${p.name} به سبد`}><Icon name="cart" size={17} /> افزودن</button>
      </div>
    </div>
  </article>;
}

function Home({ add }: { add: (p: Product, quantity?: number) => void }) {
  return <>
    <section className="relative isolate overflow-hidden bg-[#08111e] text-white">
      <img src="./security-hero.webp" alt="" fetchPriority="high" onError={e => { e.currentTarget.hidden = true; }} className="absolute inset-0 -z-20 h-full w-full object-cover object-[25%_center] max-md:h-[230px] max-md:object-[left_48%] md:object-center" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#08111e_50%,transparent_85%)] md:bg-[linear-gradient(270deg,#08111e_6%,rgba(8,17,30,.94)_28%,rgba(8,17,30,0)_65%)]" />
      <div className={`${container} flex min-h-[440px] items-center pt-[170px] pb-10 md:py-12`}>
        <div className="max-w-[570px]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#42637f] bg-[#13253a] px-3 py-1.5 text-sm font-bold text-[#a6eaff]"><span className="size-1.5 rounded-full bg-cyan-300" /> مرجع تخصصی تجهیزات حفاظتی و هوشمند</div>
          <h1 className="text-[39px] leading-[1.25] font-black tracking-tight sm:text-[53px] lg:text-[64px]">امنیت هوشمند،<br /><span className="text-[#65dbff]">انتخاب مطمئن</span></h1>
          <p className="mt-4 max-w-[435px] text-[15px] leading-8 text-[#d7e3f1] sm:text-base">از دوربین مداربسته تا تجهیزات هوشمند ساختمان؛ در دژگارد برای خانه، محل کار و پروژه‌های حرفه‌ای، راهکار مناسب را پیدا کنید.</p>
          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            <a href={shopLink()} className={`${primary} min-h-12`}>مشاهده محصولات <Icon name="left" size={19} /></a>
            <a href="#/wholesale" className={`${darkButton} min-h-12`}>درخواست همکاری عمده</a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-0.5 bg-[linear-gradient(90deg,transparent,#2576f0_35%,#58deff_53%,transparent_80%)]" />
    </section>
    <div className="border-b border-line bg-[#f7f9fc]">
      <div className={`${container} grid grid-cols-2 gap-x-2 gap-y-5 py-5 lg:grid-cols-4 lg:gap-x-0 lg:py-6`}>
        {benefits.map((b, i) => <div key={b.title} className={`flex min-w-0 items-center gap-2.5 sm:gap-3 ${i ? 'lg:border-s lg:border-line lg:ps-5' : ''}`}>
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e9efff] text-brand sm:size-11"><Icon name={b.icon} size={22} /></span>
          <div><h2 className="text-sm leading-5 font-extrabold sm:text-base">{b.title}</h2><p className="mt-0.5 text-sm leading-5 text-muted">{b.text}</p></div>
        </div>)}
      </div>
    </div>
    <section className={`${container} py-10 lg:py-12`}>
      <SectionHeading label="جستجو بر اساس نیاز شما" title="دسته‌بندی محصولات" link={shopLink()} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {categories.map((c, index) => <a key={c.id} href={shopLink({ cat: c.id })} className={`${panel} group flex min-w-0 flex-col items-center overflow-hidden p-2 text-center transition-colors hover:border-brand`}>
          <Picture index={index} alt="" className="h-30 w-full rounded-xl sm:h-33" />
          <span className="-mt-4 z-10 grid size-8 place-items-center rounded-lg border border-line bg-white text-brand"><Icon name={c.icon} size={17} /></span>
          <span className="flex min-h-12 items-center justify-center gap-1 px-1 text-sm font-extrabold group-hover:text-brand">{c.title}</span>
        </a>)}
      </div>
    </section>
    <section className="border-y border-line bg-surface">
      <div className={`${container} py-11 lg:py-14`}>
        <SectionHeading label="پیشنهاد دژگارد" title="محصولات منتخب" link={shopLink()} />
        <div className="grid grid-cols-1 gap-4 min-[450px]:grid-cols-2 lg:grid-cols-4">{products.slice(0, 4).map(p => <ProductCard key={p.id} product={p} add={add} />)}</div>
      </div>
    </section>
    <section className={`${container} py-11 lg:py-14`}>
      <SectionHeading label="یک انتخاب حرفه‌ای" title="چرا دژگارد؟" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {([['tag', 'قیمت رقابتی', 'انتخاب متناسب با بودجهٔ پروژه'], ['shield', 'کیفیت محصولات', 'تمرکز بر اصالت و تناسب کالا'], ['headset', 'مشاوره تخصصی', 'راهنمایی برای انتخاب تجهیزات'], ['users', 'همکاری عمده', 'مسیر خرید ویژهٔ همکاران'], ['phone', 'پشتیبانی مشتریان', 'راهنمایی خرید و پیگیری سفارش']] as [IconName, string, string][]).map(([icon, title, text]) => <div className={`${panel} p-4`} key={title}><Icon name={icon} className="mb-2 text-brand" /><h3 className="font-extrabold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted">{text}</p></div>)}
      </div>
      <div className="relative isolate mt-8 overflow-hidden rounded-2xl bg-night p-6 text-white sm:p-10">
        <Icon name="shield" size={205} className="pointer-events-none absolute -end-4 -bottom-11 -z-10 rotate-12 text-[#20344e]" />
        <p className="mb-2 text-sm font-bold text-[#8ee4ff]">ویژه شرکت‌ها، نصابان و پیمانکاران</p>
        <h2 className="text-2xl font-black sm:text-4xl">تأمین تجهیزات برای پروژه‌های شما</h2>
        <p className="mt-3 max-w-xl leading-7 text-[#dce8f7]">دسته‌های کالایی موردنیاز پروژه را مشخص کنید و مسیر دریافت پیشنهاد همکاری عمده را بررسی کنید.</p>
        <a href="#/wholesale" className={`${primary} mt-5`}>درخواست همکاری عمده <Icon name="left" size={18} /></a>
      </div>
      <div className={`${panel} mt-5 flex flex-wrap items-center justify-between gap-4 bg-surface p-5`}><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e9efff] text-brand"><Icon name="headset" /></span><div><h2 className="font-extrabold">برای انتخاب تجهیزات نیاز به راهنمایی دارید؟</h2><p className="text-sm leading-6 text-muted">پرسش خود را با بخش پشتیبانی در میان بگذارید.</p></div></div><a href="#/contact" className={secondary}>ارتباط با پشتیبانی <Icon name="left" size={17} /></a></div>
    </section>
  </>;
}

function Page({ title, intro, children, crumbs }: { title: string; intro?: string; children: ReactNode; crumbs?: [string, string][] }) {
  return <div className="min-h-[60vh] bg-surface">
    <div className={`${container} pt-4 pb-12`}>
      <nav aria-label="مسیر صفحه" className="mb-3 flex flex-wrap items-center gap-x-1.5 text-sm text-muted"><a href="#/" className="inline-flex min-h-11 items-center hover:text-brand">خانه</a>{crumbs?.map(([link, label]) => <span key={link} className="inline-flex items-center gap-1.5"><Icon name="chevron" size={13} /><a href={link} className="inline-flex min-h-11 items-center hover:text-brand">{label}</a></span>)}<Icon name="chevron" size={13} /><span aria-current="page" className="font-bold text-ink">{title}</span></nav>
      <h1 className="text-3xl leading-snug font-black sm:text-4xl">{title}</h1>
      {intro && <p className="mt-2 max-w-3xl text-sm leading-7 text-muted sm:text-base">{intro}</p>}
      <div className="mt-6">{children}</div>
    </div>
  </div>;
}
function Empty({ icon, title, text, action }: { icon: IconName; title: string; text: string; action?: ReactNode }) {
  return <div className={`${panel} grid justify-items-center px-4 py-12 text-center`}><span className="mb-3 grid size-14 place-items-center rounded-2xl bg-[#eaf0ff] text-brand"><Icon name={icon} size={27} /></span><h2 className="text-xl font-black">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p>{action && <div className="mt-4">{action}</div>}</div>;
}
function Shop({ query, add }: { query: string; add: (p: Product, quantity?: number) => void }) {
  const params = new URLSearchParams(query);
  const q = params.get('q') || '';
  const cat = params.get('cat') || '';
  const brand = params.get('brand') || '';
  const stock = params.get('stock') || '';
  const sort = params.get('sort') || 'popular';
  const low = params.get('low') || '';
  const high = params.get('high') || '';
  const [limit, setLimit] = useState(4);
  const [filterOpen, setFilterOpen] = useState(false);
  const brands = [...new Set(products.flatMap(p => p.brand ? [p.brand] : []))];
  const category = categories.find(c => c.id === cat);
  function update(key: string, value: string) {
    const next = new URLSearchParams(query);
    if (value) next.set(key, value); else next.delete(key);
    setLimit(4);
    window.location.hash = shopLink(next);
  }
  const min = low && Number.isFinite(Number(low)) ? Number(low) : null;
  const max = high && Number.isFinite(Number(high)) ? Number(high) : null;
  const invalid = min !== null && max !== null && min > max;
  const matches = products.filter(p => {
    const searchable = normalized([p.name, p.description, p.brand, categories[p.category].title].join(' '));
    return !invalid && (!q || normalized(q).split(/\s+/).every(word => searchable.includes(word))) && (!cat || categories[p.category].id === cat) && (!brand || (brand === 'unknown' ? !p.brand : brand === p.brand)) && (!stock || p.available === (stock === 'available')) &&
      ((min === null && max === null) || (p.demoPrice !== null && (min === null || p.demoPrice >= min) && (max === null || p.demoPrice <= max)));
  }).sort((a, b) => {
    if (sort !== 'low' && sort !== 'high') return b.popularity - a.popularity;
    if (a.demoPrice === null) return b.demoPrice === null ? 0 : 1;
    if (b.demoPrice === null) return -1;
    return sort === 'high' ? b.demoPrice - a.demoPrice : a.demoPrice - b.demoPrice;
  });
  return <Page title={category?.title ?? 'فروشگاه'} intro="تجهیزات حفاظتی و هوشمند موردنیاز خود را پیدا کنید. قیمت‌ها و وضعیت موجودی در این نسخه نمونه هستند.">
    <div className="grid items-start gap-5 lg:grid-cols-[246px_minmax(0,1fr)]">
      <aside className={`${panel} p-4`}>
        <div className="flex items-center justify-between gap-2"><h2 className="flex items-center gap-2 font-extrabold"><Icon name="sliders" size={19} className="text-brand" /> فیلتر محصولات</h2><button type="button" aria-expanded={filterOpen} aria-controls="shop-filters" className={`${secondary} px-3 lg:hidden`} onClick={() => setFilterOpen(!filterOpen)}>{filterOpen ? 'بستن' : 'نمایش'} <Icon name="down" size={14} /></button></div>
        <div id="shop-filters" className={`${filterOpen ? 'grid' : 'hidden'} mt-4 gap-4 lg:grid`}>
          <label className="grid gap-1.5 text-sm font-bold">دسته‌بندی<select value={cat} onChange={e => update('cat', e.target.value)} className={field}><option value="">همه دسته‌ها</option>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
          <label className="grid gap-1.5 text-sm font-bold">برند<select value={brand} onChange={e => update('brand', e.target.value)} className={field}><option value="">همه برندها</option><option value="unknown">برند ثبت نشده</option>{brands.map(b => <option key={b}>{b}</option>)}</select></label>
          <label className="grid gap-1.5 text-sm font-bold">موجودی<select value={stock} onChange={e => update('stock', e.target.value)} className={field}><option value="">همه وضعیت‌ها</option><option value="available">موجود در دمو</option><option value="unavailable">ناموجود در دمو</option></select></label>
          <form key={`${low}:${high}`} onSubmit={e => { e.preventDefault(); const values = new FormData(e.currentTarget); const next = new URLSearchParams(query); for (const name of ['low', 'high']) { const v = String(values.get(name) || ''); if (v) next.set(name, v); else next.delete(name); } setLimit(4); window.location.hash = shopLink(next); }} className="grid gap-2 border-t border-line pt-3">
            <p className="text-sm font-bold">محدوده قیمت نمونه (تومان)</p>
            <label className="grid gap-1 text-sm text-muted">از<input name="low" type="number" min="0" step="1" defaultValue={low} className={field} placeholder="بدون حداقل" /></label>
            <label className="grid gap-1 text-sm text-muted">تا<input name="high" type="number" min="0" step="1" defaultValue={high} className={field} placeholder="بدون حداکثر" /></label>
            <button className={secondary}>اعمال قیمت</button>
            {invalid && <p role="alert" className="text-sm text-red-800">حداکثر قیمت باید از حداقل کمتر نباشد.</p>}
          </form>
          {query && <a className={`${secondary} text-brand`} href={shopLink()} onClick={() => setLimit(4)}>پاک کردن فیلترها</a>}
        </div>
      </aside>
      <div className="min-w-0">
        <div className={`${panel} mb-4 flex flex-wrap items-center gap-3 p-3`}>
          <form key={q} role="search" onSubmit={e => { e.preventDefault(); update('q', String(new FormData(e.currentTarget).get('q') || '').trim()); }} className="flex min-w-0 flex-1 basis-56 gap-2"><input name="q" aria-label="جستجو در فروشگاه" placeholder="نام یا نوع محصول…" defaultValue={q} className={`${field} min-w-0`} /><button aria-label="جستجو در فروشگاه" className={`${secondary} px-3 text-brand`}><Icon name="search" size={18} /></button></form>
          <label className="flex min-w-0 items-center gap-2 text-sm font-bold">ترتیب<select className={field} value={sort} onChange={e => update('sort', e.target.value === 'popular' ? '' : e.target.value)}><option value="popular">محبوب‌ترین</option><option value="low">کمترین قیمت</option><option value="high">بیشترین قیمت</option></select></label>
        </div>
        <p aria-live="polite" className="mb-3 break-words text-sm text-muted">{number(matches.length)} محصول{q && <> برای «<bdi>{q}</bdi>»</>}</p>
        {matches.length ? <><div className="grid gap-4 min-[450px]:grid-cols-2 xl:grid-cols-3">{matches.slice(0, limit).map(p => <ProductCard key={p.id} product={p} add={add} />)}</div>{matches.length > limit && <div className="mt-5 text-center"><button type="button" className={secondary} onClick={() => setLimit(limit + 4)}>نمایش محصولات بیشتر <Icon name="down" size={17} /></button></div>}</> : <Empty icon="search" title="محصولی پیدا نشد" text="عبارت جستجو یا فیلترهای انتخاب‌شده را تغییر دهید." action={<a className={secondary} href={shopLink()}>مشاهده همه محصولات</a>} />}
      </div>
    </div>
  </Page>;
}

function Quantity({ value, change, name }: { value: number; change: (quantity: number) => void; name: string }) {
  return <div role="group" aria-label={`تعداد ${name}`} className="inline-flex shrink-0 items-center rounded-lg border border-line bg-white">
    <button type="button" aria-label={`افزایش تعداد ${name}`} disabled={value >= 99} onClick={() => change(value + 1)} className="grid size-11 place-items-center rounded-lg text-brand hover:bg-surface disabled:text-muted"><Icon name="plus" size={17} /></button>
    <output aria-live="polite" className="min-w-7 text-center text-sm font-extrabold">{number(value)}</output>
    <button type="button" aria-label={`کاهش تعداد ${name}`} disabled={value <= 1} onClick={() => change(value - 1)} className="grid size-11 place-items-center rounded-lg text-brand hover:bg-surface disabled:text-muted"><Icon name="minus" size={17} /></button>
  </div>;
}

function Details({ product: p, add }: { product: Product; add: (p: Product, quantity?: number) => void }) {
  const [zoom, setZoom] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const category = categories[p.category];
  return <Page title={p.name} crumbs={[[shopLink(), 'فروشگاه'], [shopLink({ cat: category.id }), category.title]]}>
    <div className="grid gap-5 md:grid-cols-2">
      <div className={`${panel} p-4`}>
        <Picture index={p.category} alt={zoom ? `نمای نزدیک ${p.name}` : p.name} zoom={zoom} className="h-63 rounded-xl sm:h-76" />
        <div role="group" aria-label="نمای تصاویر محصول" className="mt-3 flex flex-wrap gap-2">{[false, true].map(value => <button key={String(value)} type="button" aria-pressed={zoom === value} className={`${secondary} ${zoom === value ? 'border-brand text-brand' : ''}`} onClick={() => setZoom(value)}>{value ? 'نمای نزدیک' : 'نمای کامل'}</button>)}</div>
        <p className="mt-2 text-sm text-muted">تصویر نمونه است و مدل نهایی کالا را نشان نمی‌دهد.</p>
      </div>
      <div className={`${panel} p-5 sm:p-7`}>
        <Stock available={p.available} />
        <p className="my-4 leading-8 text-muted">{p.description}</p>
        <div className="my-4 rounded-xl bg-surface p-4">{p.demoPrice !== null && <div className="mb-1 text-sm text-muted">قیمت نمونه — قابل استناد برای خرید واقعی نیست</div>}<Price value={p.demoPrice} /></div>
        {p.available && p.demoPrice !== null ? <div className="flex flex-wrap items-center gap-3"><Quantity value={quantity} change={setQuantity} name={p.name} /><button className={primary} type="button" onClick={() => add(p, quantity)}><Icon name="cart" size={19} /> افزودن به سبد خرید</button></div> : <a href="#/contact" className={primary}><Icon name="headset" size={19} /> راهنمای استعلام کالا</a>}
        <p className="mt-4 border-t border-line pt-3 text-sm leading-7 text-muted">این فروشگاه نسخه آزمایشی است. قیمت نهایی، موجودی، شیوه ارسال و شرایط گارانتی باید پیش از خرید واقعی تأیید شوند.</p>
      </div>
    </div>
    <div className={`${panel} mt-5 p-5 sm:p-7`}>
      <h2 className="text-xl font-black">مشخصات فنی و گارانتی</h2>
      <dl className="mt-3 divide-y divide-line text-sm">{[['دسته‌بندی', category.title], ['برند', p.brand ?? 'ثبت نشده'], ...(p.specs.length ? p.specs : [['مشخصات فنی', 'اطلاعات تأییدشده هنوز ثبت نشده است.']]), ['گارانتی', p.warranty ?? 'شرایط گارانتی هنوز اعلام نشده است.']].map(([key, value]) => <div key={key} className="grid grid-cols-[minmax(90px,1fr)_2fr] gap-3 py-3"><dt className="font-bold">{key}</dt><dd className="text-muted">{value}</dd></div>)}</dl>
    </div>
    <section className="mt-9"><SectionHeading label="ادامه بررسی" title="محصولات مرتبط" /><div className="grid gap-4 min-[450px]:grid-cols-2 lg:grid-cols-3">{products.filter(item => item.id !== p.id).slice(0, 3).map(item => <ProductCard key={item.id} product={item} add={add} />)}</div></section>
  </Page>;
}

function Summary({ cart, checkout }: { cart: Cart; checkout?: boolean }) {
  const total = products.reduce((sum, p) => sum + (p.demoPrice ?? 0) * (cart[p.id] ?? 0), 0);
  return <aside className={`${panel} p-5`}>
    <h2 className="text-xl font-black">خلاصه سفارش نمونه</h2>
    <ul className="my-3 divide-y divide-line text-sm">{products.filter(p => cart[p.id]).map(p => <li key={p.id} className="flex justify-between gap-2 py-2"><span className="text-muted">{p.name} × {number(cart[p.id])}</span><b className="shrink-0">{number((p.demoPrice ?? 0) * cart[p.id])}</b></li>)}</ul>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-3 text-sm"><span>جمع کالاها</span><Price value={total} /></div>
    <div className="flex flex-wrap justify-between gap-2 py-2 text-sm text-muted"><span>هزینه ارسال</span><span>در دمو محاسبه نمی‌شود</span></div>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm font-extrabold"><span>مبلغ کل نمونه</span><Price value={total} /></div>
    {!checkout && <a href="#/checkout" className={`${primary} mt-4 w-full`}>ادامه به تسویه حساب <Icon name="left" size={17} /></a>}
  </aside>;
}
function CartPage({ cart, change }: { cart: Cart; change: (id: string, quantity: number) => void }) {
  const selected = products.filter(p => cart[p.id]);
  return <Page title="سبد خرید" intro="تعداد کالاها را بررسی کنید و سپس به تسویه حساب آزمایشی بروید.">
    {!selected.length ? <Empty icon="cart" title="سبد خرید شما خالی است" text="برای شروع، کالاهای موردنیاز خود را در فروشگاه پیدا کنید." action={<a className={primary} href={shopLink()}>مشاهده محصولات <Icon name="left" size={17} /></a>} /> :
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div><div className={`${panel} divide-y divide-line px-4`}>{selected.map(p => <article key={p.id} className="flex flex-wrap items-center gap-3 py-4 sm:gap-4">
          <a href={productLink(p)} className="rounded-lg"><Picture index={p.category} alt={p.name} className="size-18 rounded-lg" /></a>
          <div className="min-w-28 flex-1"><a href={productLink(p)} className="flex min-h-11 items-center font-extrabold hover:text-brand">{p.name}</a><p className="text-sm text-muted">{number(p.demoPrice ?? 0)} تومان / عدد (نمونه)</p></div>
          <Quantity name={p.name} value={cart[p.id]} change={quantity => change(p.id, quantity)} />
          <button aria-label={`حذف ${p.name} از سبد`} type="button" onClick={() => change(p.id, 0)} className={`${secondary} px-3 text-red-800`}><Icon name="trash" size={19} /></button>
        </article>)}</div><a href={shopLink()} className={`${secondary} mt-4`}>ادامه خرید <Icon name="left" size={17} /></a></div>
        <Summary cart={cart} />
      </div>}
  </Page>;
}

type FormField = { name: string; label: string; type?: 'text' | 'tel' | 'textarea' | 'category'; hint?: string; auto?: string; min?: number };
const nameField: FormField = { name: 'name', label: 'نام و نام خانوادگی', auto: 'name', min: 3 };
const phoneField: FormField = { name: 'phone', label: 'شماره موبایل', type: 'tel', hint: 'نمونه قالب: ۰۹۱۲۱۲۳۴۵۶۷', auto: 'tel' };

function DemoForm({ fields, submitLabel, success, checkout = false }: { fields: FormField[]; submitLabel: string; success: string; checkout?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const value = String(data.get(f.name) || '').trim();
      if (!value) next[f.name] = `${f.label} را وارد یا انتخاب کنید.`;
      else if (f.type === 'tel' && !/^09\d{9}$/.test(digits(value).replace(/[\s-]/g, ''))) next[f.name] = 'شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.';
      else if (f.min && value.length < f.min) next[f.name] = `دست‌کم ${number(f.min)} نویسه وارد کنید.`;
    }
    if (checkout && !data.get('payment')) next.payment = 'یک روش آزمایشی انتخاب کنید.';
    setErrors(next);
    setDone(!Object.keys(next).length);
    if (Object.keys(next).length) {
      const first = form.current?.elements.namedItem(Object.keys(next)[0]);
      if (first instanceof HTMLElement) first.focus();
      else form.current?.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
    } else {
      e.currentTarget.reset();
      requestAnimationFrame(() => result.current?.focus());
    }
  }
  return <form ref={form} noValidate onSubmit={submit} className="grid gap-4" onChange={() => { if (done) setDone(false); }}>
    {fields.map(f => {
      const common = { name: f.name, id: `form-${f.name}`, required: true, 'aria-invalid': !!errors[f.name], 'aria-describedby': errors[f.name] ? `error-${f.name}` : f.hint ? `hint-${f.name}` : undefined, className: `${field} ${errors[f.name] ? 'border-red-700' : ''}` };
      return <div key={f.name} className="grid gap-1.5">
        <label className="text-sm font-bold" htmlFor={common.id}>{f.label}</label>
        {f.type === 'textarea' ? <textarea {...common} rows={3} /> : f.type === 'category' ? <select {...common} defaultValue=""><option value="" disabled>یک دسته انتخاب کنید</option>{categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}<option value="mixed">چند دسته / نیاز به مشاوره</option></select> : <input {...common} type={f.type ?? 'text'} dir={f.type === 'tel' ? 'ltr' : undefined} autoComplete={f.auto} />}
        {errors[f.name] ? <p id={`error-${f.name}`} className="text-sm text-red-800">{errors[f.name]}</p> : f.hint && <p id={`hint-${f.name}`} className="text-sm text-muted">{f.hint}</p>}
      </div>;
    })}
    {checkout && <>
      <div className="rounded-lg bg-surface p-3 text-sm leading-7 text-muted"><strong className="text-ink">اطلاعات ارسال:</strong> نشانی فقط برای بررسی فرم استفاده می‌شود. مرسوله‌ای ارسال نمی‌شود.</div>
      <fieldset aria-describedby={errors.payment ? 'payment-error' : undefined} className="grid gap-2">
        <legend className="mb-2 text-sm font-bold">روش پرداخت آزمایشی</legend>
        {['پرداخت آنلاین — بدون انتقال به درگاه', 'پرداخت در محل — فقط نمایش فرایند'].map((label, index) => <label key={label} className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm"><input type="radio" name="payment" value={index} required aria-invalid={!!errors.payment} className="accent-brand" />{label}</label>)}
        {errors.payment && <p id="payment-error" className="text-sm text-red-800">{errors.payment}</p>}
      </fieldset>
    </>}
    <button className={`${primary} justify-self-start`}><Icon name={checkout ? 'check' : 'send'} size={17} />{submitLabel}</button>
    {done && <div ref={result} tabIndex={-1} role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-7 text-emerald-900">{success}</div>}
  </form>;
}

function Checkout({ cart }: { cart: Cart }) {
  return <Page title="تسویه حساب آزمایشی" intro="این صفحه به درگاه بانکی متصل نیست. از اطلاعات نمونه استفاده کنید؛ هیچ سفارش یا پرداخت واقعی ثبت نمی‌شود." crumbs={[[ '#/cart', 'سبد خرید' ]]}>
    {!Object.keys(cart).length ? <Empty icon="cart" title="کالایی برای تسویه وجود ندارد" text="پیش از تکمیل فرم، یک محصول به سبد اضافه کنید." action={<a href={shopLink()} className={primary}>بازگشت به فروشگاه</a>} /> :
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]"><div className={`${panel} p-5 sm:p-7`}><h2 className="mb-4 text-xl font-extrabold">اطلاعات گیرنده</h2><DemoForm checkout fields={[nameField, phoneField, { name: 'city', label: 'شهر', auto: 'address-level2', min: 2 }, { name: 'address', label: 'نشانی ارسال', type: 'textarea', auto: 'street-address', min: 10 }]} submitLabel="بررسی سفارش نمونه" success="اطلاعات نمونه معتبر بود. سفارش ثبت نشد، پرداختی انجام نشد و سبد خرید بدون تغییر باقی ماند." /></div><Summary cart={cart} checkout /></div>}
  </Page>;
}

function Wholesale() {
  return <Page title="همکاری عمده" intro="تأمین تجهیزات حفاظتی و هوشمند برای شرکت‌ها، سازمان‌ها، پیمانکاران و نصابان. دسته‌های موردنیازتان را برای بررسی همکاری مشخص کنید.">
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="grid gap-4">
        <div className="rounded-2xl bg-night p-6 text-white"><p className="mb-1 text-sm font-bold text-[#8ee4ff]">دژگارد برای کسب‌وکارها</p><h2 className="text-2xl font-black">از انتخاب تجهیزات تا برنامه‌ریزی تأمین</h2><ul className="mt-4 space-y-2 text-sm leading-7 text-[#dce8f7]">{['راهنمایی در انتخاب تجهیزات متناسب با پروژه', 'بررسی نیازهای سفارش عمده و ترکیب کالاها', 'هماهنگی شرایط تأمین پس از استعلام'].map(item => <li key={item} className="flex items-center gap-2"><Icon name="check" size={17} className="text-[#8ee4ff]" />{item}</li>)}</ul></div>
        <div className={`${panel} p-5`}><h2 className="font-extrabold">دسته‌های کالایی قابل بررسی</h2><div className="mt-3 grid gap-2 sm:grid-cols-2">{categories.map(c => <a key={c.id} className={`${secondary} justify-start text-right`} href={shopLink({ cat: c.id })}><Icon name={c.icon} size={18} className="text-brand" />{c.title}</a>)}</div></div>
        <div className={`${panel} p-5`}><h2 className="font-extrabold">ارتباط با بخش همکاری</h2><p className="mt-1 text-sm text-muted">شماره تماس همکاری عمده هنوز درج نشده است.</p><a href="#/contact" className={`${secondary} mt-3`}>اطلاعات تماس و پشتیبانی <Icon name="left" size={17} /></a></div>
      </div>
      <div className={`${panel} p-5 sm:p-7`}><h2 className="text-xl font-black">فرم درخواست همکاری</h2><p className="mt-1 mb-4 text-sm leading-7 text-muted">این فرم آزمایشی است. اطلاعات ارسال یا ذخیره نمی‌شود.</p><DemoForm fields={[{ name: 'company', label: 'نام شرکت یا مجموعه', auto: 'organization', min: 2 }, nameField, phoneField, { name: 'category', label: 'دسته کالای موردنیاز', type: 'category' }, { name: 'project', label: 'شرح پروژه یا اقلام موردنیاز', type: 'textarea', min: 10 }]} submitLabel="بررسی درخواست آزمایشی" success="اطلاعات فرم معتبر بود. هیچ استعلامی ارسال یا ذخیره نشده است." /></div>
    </div>
  </Page>;
}
function Contact() {
  return <Page title="تماس با ما" intro="برای پرسش درباره انتخاب تجهیزات، خرید و همکاری عمده، از مسیرهای پشتیبانی دژگارد استفاده کنید.">
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className={`${panel} p-5 sm:p-7`}><h2 className="text-xl font-black">فرم تماس</h2><p className="mt-1 mb-4 text-sm leading-7 text-muted">نسخه آزمایشی: پیام شما ارسال یا ذخیره نمی‌شود.</p><DemoForm fields={[nameField, phoneField, { name: 'message', label: 'متن پیام', type: 'textarea', min: 10 }]} submitLabel="بررسی پیام آزمایشی" success="پیام نمونه معتبر بود. هیچ پیامی ارسال یا ذخیره نشده است." /></div>
      <div className={`${panel} grid gap-4 p-5 sm:p-7`}>
        {([['phone', 'شماره تماس', 'شماره تماس هنوز درج نشده است.'], ['pin', 'نشانی', 'نشانی مجموعه هنوز درج نشده است.'], ['clock', 'ساعت کاری', 'ساعات کاری هنوز اعلام نشده است.']] as [IconName, string, string][]).map(([icon, label, value]) => <div key={label} className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#eaf0ff] text-brand"><Icon name={icon} size={20} /></span><div><h2 className="font-extrabold">{label}</h2><p className="text-sm text-muted">{value}</p></div></div>)}
        <div className="grid min-h-43 place-content-center justify-items-center gap-2 rounded-xl border border-dashed border-[#a9bad4] bg-[linear-gradient(#dce5f4_1px,transparent_1px),linear-gradient(90deg,#dce5f4_1px,transparent_1px)] bg-[size:24px_24px] p-4 text-center text-brand"><Icon name="pin" size={30} /><span className="rounded bg-white px-2 py-1 text-sm font-bold">نقشه پس از ثبت نشانی در دسترس است</span></div>
      </div>
    </div>
  </Page>;
}
function About() {
  return <Page title="درباره دژگارد" intro="دژگارد فروشگاهی تخصصی برای انتخاب تجهیزات امنیتی، نظارتی و هوشمند ساختمان است.">
    <div className="grid items-start gap-5 md:grid-cols-2">
      <article className={`${panel} p-6`}><h2 className="text-2xl font-black">تجهیزات متناسب با نیاز شما</h2><p className="mt-3 leading-8 text-muted">تمرکز دژگارد بر ساده‌کردن انتخاب تجهیزات است؛ از خرید برای یک خانه یا فروشگاه تا بررسی نیازهای یک پروژه ساختمانی. مشتریان می‌توانند دسته‌های کالا را مرور کنند و اطلاعات، سازگاری و شرایط تأمین را قبل از خرید بررسی کنند.</p><a className={`${primary} mt-5`} href={shopLink()}>مشاهده فروشگاه <Icon name="left" size={17} /></a></article>
      <article className="rounded-2xl bg-night p-6 text-white"><Icon name="users" className="mb-3 text-[#8ee4ff]" size={28} /><h2 className="text-2xl font-black">همراه خریداران و همکاران حرفه‌ای</h2><p className="mt-3 leading-8 text-[#dce8f7]">مسیر همکاری عمده برای نصابان، پیمانکاران و سازمان‌هایی طراحی شده که برای یک یا چند پروژه به تجهیزات نیاز دارند.</p><a className={`${darkButton} mt-5`} href="#/wholesale">بررسی همکاری عمده <Icon name="left" size={17} /></a></article>
    </div>
  </Page>;
}

function Footer({ social }: { social: (name: string) => void }) {
  return <footer className="bg-night text-[#dce8f7]">
    <div className={`${container} grid gap-6 py-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
      <div><Logo light /><p className="mt-3 max-w-[280px] text-sm leading-7">فروشگاه تخصصی تجهیزات حفاظتی، نظارتی و هوشمند، برای خریداران و همکاران حرفه‌ای.</p><div className="mt-3 flex gap-2">{([['instagram', 'اینستاگرام'], ['send', 'تلگرام']] as [IconName, string][]).map(([icon, label]) => <button key={icon} type="button" onClick={() => social(label)} aria-label={`وضعیت پیوند ${label}`} className={`${darkButton} px-3`}><Icon name={icon} size={18} /></button>)}</div></div>
      <div><h2 className="mb-2 font-extrabold text-white">دسته‌بندی محصولات</h2><ul>{categories.map(c => <li key={c.id}><a className="inline-flex min-h-11 items-center text-sm hover:text-white" href={shopLink({ cat: c.id })}>{c.title}</a></li>)}</ul></div>
      <div><h2 className="mb-2 font-extrabold text-white">خدمات مشتریان</h2><ul>{[['/cart', 'سبد خرید'], ['/wholesale', 'همکاری عمده'], ['/about', 'درباره دژگارد'], ['/contact', 'تماس و پشتیبانی']].map(([url, label]) => <li key={url}><a className="inline-flex min-h-11 items-center text-sm hover:text-white" href={`#${url}`}>{label}</a></li>)}</ul></div>
      <div><h2 className="mb-3 font-extrabold text-white">راه‌های ارتباطی</h2><p className="mb-2 flex gap-2 text-sm leading-6"><Icon name="phone" size={17} className="mt-1 text-[#8ee4ff]" />شماره تماس: هنوز درج نشده</p><p className="flex gap-2 text-sm leading-6"><Icon name="pin" size={17} className="mt-1 text-[#8ee4ff]" />نشانی: هنوز درج نشده</p></div>
    </div>
    <div className="border-t border-[#314058]"><div className={`${container} flex flex-wrap justify-between gap-2 py-4 text-sm`}><p>© {new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())} دژگارد. همه حقوق محفوظ است.</p><p>نسخه نمایشی؛ بدون خرید و پرداخت واقعی</p></div></div>
  </footer>;
}

function Modal({ modal, onClose }: { modal: string | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && modal && !el.open) el.showModal();
    if (el && !modal && el.open) el.close();
  }, [modal]);
  return <dialog ref={dialog} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="modal-title" className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-ink shadow-2xl backdrop:bg-night/70">
    {modal && <div className="p-5 sm:p-6"><div className="mb-3 flex items-center justify-between gap-3"><h2 id="modal-title" className="text-xl font-black">{modal === 'account' ? 'حساب کاربری دژگارد' : modal}</h2><button type="button" autoFocus aria-label="بستن پنجره" onClick={onClose} className={`${secondary} px-3`}><Icon name="close" size={20} /></button></div>
      {modal === 'account' ? <><p className="mb-4 text-sm leading-7 text-muted">ورود و ثبت‌نام واقعی در این نسخه فعال نیست. برای مرور محصولات و بررسی فرایند خرید نمونه نیازی به حساب کاربری ندارید.</p><a href={shopLink()} onClick={onClose} className={primary}>ادامه به فروشگاه <Icon name="left" size={17} /></a></> : <p className="text-sm leading-7 text-muted">پیوند رسمی {modal} هنوز درج نشده است. برای اطلاعات بیشتر به <a className="inline-flex min-h-11 items-center font-bold text-brand underline" href="#/contact" onClick={onClose}>صفحه تماس</a> مراجعه کنید.</p>}
    </div>}
  </dialog>;
}

export default function App() {
  const [route, setRoute] = useState(initialRoute);
  const [cart, setCart] = useState<Cart>({});
  const [modal, setModal] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ text: string; cart: boolean } | null>(null);
  const routeRef = useRef(route);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const [pathname, query = ''] = route.split('?');
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  useEffect(() => {
    const sync = () => {
      const next = initialRoute();
      if (routeRef.current.split('?')[0] !== next.split('?')[0]) setNotice(null);
      routeRef.current = next;
      setRoute(next);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);
  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 4800);
    return () => window.clearTimeout(timeout);
  }, [notice]);
  function add(p: Product, quantity = 1) {
    if (!p.available || p.demoPrice === null) return;
    if ((cart[p.id] ?? 0) + quantity > 99) {
      setNotice({ text: 'حداکثر تعداد هر کالا در سبد ۹۹ عدد است.', cart: true });
      return;
    }
    setCart(prev => ({ ...prev, [p.id]: Math.min(99, (prev[p.id] ?? 0) + quantity) }));
    setNotice({ text: `${p.name} به سبد خرید اضافه شد.`, cart: true });
  }
  function change(id: string, quantity: number) {
    setCart(prev => {
      const next = { ...prev };
      if (quantity > 0) next[id] = Math.min(99, quantity); else delete next[id];
      return next;
    });
    if (!quantity) setNotice({ text: 'کالا از سبد خرید حذف شد.', cart: false });
  }
  const p = products.find(product => pathname === `/product/${product.id}`);
  const page = pathname === '/' ? <Home add={add} /> :
    pathname === '/shop' ? <Shop query={query} add={add} /> :
    pathname === '/cart' ? <CartPage cart={cart} change={change} /> :
    pathname === '/checkout' ? <Checkout cart={cart} /> :
    pathname === '/wholesale' ? <Wholesale /> :
    pathname === '/about' ? <About /> :
    pathname === '/contact' ? <Contact /> :
    p ? <Details key={p.id} product={p} add={add} /> :
    <Page title="صفحه پیدا نشد"><Empty icon="search" title="این نشانی در فروشگاه وجود ندارد" text="از صفحه اصلی یا فهرست فروشگاه ادامه دهید." action={<a href="#/" className={primary}>صفحه اصلی</a>} /></Page>;
  return <>
    <a href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">رفتن به محتوای اصلی</a>
    <Header current={route} count={count} account={() => setModal('account')} />
    <main id="main-content" ref={main} tabIndex={-1} className="outline-none">{page}</main>
    <Footer social={setModal} />
    <div aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-3 z-30 sm:inset-x-auto sm:start-5 sm:bottom-5">{notice && <div className="pointer-events-auto flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-line bg-white p-2 ps-3 text-sm font-bold shadow-xl"><span>{notice.text}</span>{notice.cart && <a className={`${secondary} text-brand`} href="#/cart" onClick={() => setNotice(null)}>مشاهده سبد</a>}<button type="button" aria-label="بستن اعلان" onClick={() => setNotice(null)} className="grid size-11 place-items-center rounded-lg hover:bg-surface"><Icon name="close" size={18} /></button></div>}</div>
    <Modal modal={modal} onClose={() => setModal(null)} />
  </>;
}
