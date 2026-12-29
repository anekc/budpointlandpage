'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../components/LanguageContext'
import { AccentButton, SiteFooter, SiteHeader, APP_STORE_URL } from '../components/SiteChrome'
import {
  AccountSplitsCard,
  BalanceCard,
  BudgetCard,
  ConversionCard,
  PeriodCard,
  SharedCard,
  SplitMathCard,
  TransactionsCard,
} from '../components/NocturnoUI'
import { APPLE_LOGO, PhoneHero } from '../components/PhoneHero'
import { track } from '../components/track'

const EASE = [0.22, 1, 0.36, 1] as const

const copy = {
  en: {
    hero: {
      eyebrow: 'Personal finance for iPhone',
      title: ['Know where your money went.', 'Before the month ends.'],
      body: 'Budpoint is an iPhone app that shows what you’ve spent, what’s left and where it’s all going. Set up a budget in minutes, and when you pay for other people, only your share counts.',
      cta: 'Get it free on the App Store',
      secondary: 'See how it works',
      meta: 'For iPhone · iOS 17 or later · Free on the App Store',
    },
    chapters: [
      {
        label: 'Dashboard',
        title: 'The whole month on one screen.',
        body: 'Open the app and know in seconds whether you’re on track: what you’ve spent, how many days are left, and which account the money is coming from. So you can tell if that purchase fits this month, or can wait.',
        points: ['Your month starts on the day you choose, like payday', 'Spending by account and by person', 'Every account’s balance in one place', 'Seven sections you can show, hide and reorder'],
      },
      {
        label: 'Transactions',
        title: 'Logging an expense takes seconds.',
        body: 'Add it by hand in a few taps, or let it come in on its own: set it up once, and purchases from your bank’s alerts or Apple Pay show up in Budpoint, waiting for you to confirm them.',
        points: ['Income, expenses and transfers between your accounts', 'Fixed bills like rent or Spotify log themselves every period', 'Bank alerts: when your bank’s app notifies you about a purchase, Budpoint logs it, physical card and online included (iOS 27)', 'Spent in another currency? It converts to yours at that day’s rate', 'Pro: see how many hours of work each expense cost you'],
      },
      {
        label: 'Budgets & goals',
        title: 'A plan that splits your income for you.',
        body: 'A budget just means deciding ahead of time how much goes where, so the end of the month holds no surprises. Pick a rule like 50/30/20, Budpoint splits what comes in, and you see what’s left in each bucket as you spend.',
        points: ['On $5,600 a month: $2,800 for needs, $1,680 for wants, $1,120 for savings', 'Category budgets that update with every expense', 'Savings goals tied to your real accounts', 'Spending without a category shows up on its own, so nothing hides'],
      },
      {
        label: 'Shared',
        title: 'Split the bill. Skip the spreadsheet.',
        body: 'Paid for everyone’s dinner? Log the full check and split it. Only your share hits your balance, and everyone gets theirs through their Budpoint code: they accept it and it lands in their app.',
        points: ['Pay for others without throwing off your budget', 'See who owes you and who you owe', 'Mark it paid when they pay you back, and settle up from your card balances', 'Split by amount or by percentage', 'Pro: sharing needs Pro on your side or theirs'],
      },
    ],
    howTitle: 'How Budpoint works.',
    how: [
      { t: 'Add your accounts', d: 'Checking, credit cards, cash. Enter today’s balance and you’re set. We never ask for your bank password.' },
      { t: 'Log what comes and goes', d: 'By hand in a few taps, automatically from your bank’s alerts or Apple Pay, or by importing a file from your bank (Pro).' },
      { t: 'Understand your money', d: 'Your dashboard and budgets show what you’ve spent, what’s left and where to cut back.' },
    ],
    moreTitle: 'And the details you’ll use every day.',
    more: [
      { t: 'Purchases that log themselves', d: 'Set it up once with Apple’s Shortcuts. Purchases arrive from your bank’s alerts (iOS 27) or Apple Pay, ready to confirm.', i: 'bolt' },
      { t: 'Card settle-up', d: 'Pay off your cards from your own accounts, and log what friends pay you back, card by card. Every balance stays right.', i: 'scale' },
      { t: 'CSV import with drafts', d: 'Pro: don’t start from zero. Bring your history from a spreadsheet and review each row before it’s saved.', i: 'table' },
      { t: 'iCloud backup & sync', d: 'Pro: new phone? Sign in to iCloud and everything comes back. Your backup lives in your own private iCloud, not on our servers.', i: 'cloud' },
      { t: 'Widgets', d: 'See what’s left of your budget from the Home Screen, and log an expense, income or transfer in one tap.', i: 'grid' },
      { t: 'Other currencies', d: 'Traveling, or splitting with someone abroad? Budpoint converts the expense at that day’s rate, keeps the original amount, and lets you match what your bank charged.', i: 'swap' },
    ],
    pricingTitle: 'Simple pricing.',
    pricingBody: 'Start free. Upgrade when you need more accounts, more people or iCloud sync.',
    plans: [
      { name: 'Free', price: '$0', per: '', note: 'Forever', features: ['2 accounts', '15 categories', '2 people for splits', '3 budgets per period', '3 savings goals', 'Recurring entries', 'Widgets'] },
      { name: 'Monthly', price: '$5.99', per: '/mo', note: '7-day free trial', features: ['Everything unlimited', 'iCloud backup & sync', 'Shared expenses', 'CSV import and export', 'Hours of work per expense', 'PDF report of what each person owes you'] },
      { name: 'Annual', price: '$39.99', per: '/yr', note: '14-day free trial', badge: 'Save 44%', features: ['Everything in Monthly', 'About $3.33 a month'] },
    ],
    priceNote: 'Prices in US dollars on the US App Store. In other countries, the App Store shows the price for your region.',
    faqTitle: 'Questions',
    faq: [
      { q: 'Where do I get Budpoint?', a: 'On the App Store, for iPhone with iOS 17 or later. It’s free to download, and Pro is optional.' },
      { q: 'How do I cancel Pro?', a: 'Pro is an App Store subscription, so Apple handles it. On your iPhone, go to Settings ▸ your name ▸ Subscriptions, choose Budpoint and cancel. You keep Pro until the end of the period you already paid for.' },
      { q: 'Does Budpoint connect to my bank?', a: 'No. Nothing asks for your bank password. Purchases come in through your bank app’s alerts (iOS 27), Apple Pay, CSV import (Pro), or by hand.' },
      { q: 'Which banks work with bank alerts?', a: 'Any bank whose app notifies you about purchases can work, in English or Spanish, but each bank words its alerts differently. If Budpoint isn’t sure about one, it asks you to review it. If yours isn’t recognized, write to us.' },
      { q: 'Who can see my data?', a: 'Your finances live on your iPhone and, if you turn on iCloud sync (Pro), in your own private iCloud. If you sign in to share expenses, our servers keep only what sharing needs: your name and Budpoint code, your connections and the expenses you share. Anonymous usage stats never include financial data, and you can turn them off.' },
      { q: 'Can I use it with my partner or roommates?', a: 'Yes. Each person uses their own Budpoint and you send each other shared expenses with your Budpoint codes.' },
    ],
    ctaTitle: 'Try Budpoint today.',
    ctaBody: 'Budpoint is free on the App Store. Download it, set up your budget in minutes, and tell us what you think.',
    storeCta: 'Download on the App Store',
    storeNote: 'Questions or ideas? Write to support@budpoint.app.',
  },
  es: {
    hero: {
      eyebrow: 'Tus finanzas en tu iPhone',
      title: ['Descubre en qué se te va el dinero,', 'antes de que se acabe el mes.'],
      body: 'Budpoint es una app para iPhone que te dice cuánto llevas gastado, cuánto te queda y en qué se te va. Arma tu presupuesto en minutos y, si pagas por otros, solo cuenta lo que de verdad fue tuyo.',
      cta: 'Descárgala gratis en la App Store',
      secondary: 'Mira cómo funciona',
      meta: 'Para iPhone · iOS 17 o posterior · Gratis en la App Store',
    },
    chapters: [
      {
        label: 'Dashboard',
        title: 'Tu mes completo, de un vistazo.',
        body: 'Abres la app y en segundos sabes si vas bien: cuánto llevas gastado, cuántos días le quedan al periodo y de qué cuenta está saliendo el dinero. Así decides si ese gasto cabe este mes o mejor esperas.',
        points: ['Tu mes empieza el día que tú elijas, como tu día de pago', 'Cuánto se ha ido por cada cuenta y por cada persona', 'El saldo de todas tus cuentas en un solo lugar', 'Siete secciones que puedes mostrar, ocultar y ordenar'],
      },
      {
        label: 'Movimientos',
        title: 'Registra un gasto en segundos.',
        body: 'Anótalo a mano en unos toques o deja que llegue solo: lo configuras una vez y las compras que te avisa tu banco, o que pagas con Apple Pay, aparecen en Budpoint esperando que las confirmes.',
        points: ['Ingresos, gastos y transferencias entre tus cuentas', 'Pagos fijos, como la renta o Spotify, que se registran solos cada periodo', 'Alertas del banco: si la app de tu banco te avisa de una compra, Budpoint la anota, también con tarjeta física y en línea (iOS 27)', '¿Gastaste en otra moneda? Se convierte a la tuya con la tasa del día', 'Pro: ve cuántas horas de trabajo te costó cada gasto'],
      },
      {
        label: 'Presupuestos y metas',
        title: 'Tu ingreso, repartido sin hacer cuentas.',
        body: 'Un presupuesto es decidir antes cuánto va a cada cosa, para que el fin de mes no te tome por sorpresa. Elige una regla como la 50/30/20, Budpoint reparte lo que te entra y ves cuánto te queda en cada parte conforme gastas.',
        points: ['Si te entran $42,000: $21,000 para necesidades, $12,600 para gustos y $8,400 para ahorro', 'Presupuestos por categoría que avanzan con cada gasto', 'Metas de ahorro conectadas a tus cuentas', 'Lo que gastas sin categoría aparece aparte, para que no se esconda'],
      },
      {
        label: 'Compartidos',
        title: 'Divide la cuenta sin pelearte con el Excel.',
        body: '¿Pagaste la cena de todos? Regístrala completa y divídela. A tu balance solo entra tu parte, y a cada quien le mandas lo suyo con su código de Budpoint: lo acepta y le aparece en su app.',
        points: ['Paga por otros sin que se te desacomode el presupuesto', 'Ve quién te debe y a quién le debes', 'Marca cuando te pagan y salda desde el saldo de tus tarjetas', 'Divide por monto o por porcentaje', 'Pro: para compartir, tú o la otra persona necesitan Pro'],
      },
    ],
    howTitle: 'Cómo funciona Budpoint.',
    how: [
      { t: 'Agrega tus cuentas', d: 'Tu débito, tus tarjetas, tu efectivo. Pones el saldo de hoy y listo. Nunca te pedimos la contraseña de tu banco.' },
      { t: 'Registra lo que entra y sale', d: 'A mano en unos toques, solo con las alertas de tu banco o Apple Pay, o importando un archivo de tu banco (Pro).' },
      { t: 'Entiende tu dinero', d: 'Tu Dashboard y tus presupuestos te dicen cuánto llevas, cuánto te queda y dónde conviene ajustar.' },
    ],
    moreTitle: 'Y los detalles que vas a usar todos los días.',
    more: [
      { t: 'Compras que se anotan solas', d: 'Lo configuras una vez con Atajos de Apple. Tus compras llegan desde las alertas de tu banco (iOS 27) o Apple Pay, listas para confirmar.', i: 'bolt' },
      { t: 'Cuadre de tarjetas', d: 'Paga tus tarjetas desde tus cuentas y registra lo que otros te reponen, tarjeta por tarjeta. Así cada saldo queda correcto.', i: 'scale' },
      { t: 'Importa tu historial', d: 'Pro: no empieces de cero. Sube un CSV o el estado de cuenta en PDF de BBVA, Banamex, Banorte, Nu o Revolut, y revisa cada movimiento antes de guardarlo.', i: 'table' },
      { t: 'Respaldo en iCloud', d: 'Pro: ¿cambiaste de iPhone? Inicias sesión en iCloud y todo vuelve a su lugar. Tu respaldo vive en tu propio iCloud privado, no en nuestros servidores.', i: 'cloud' },
      { t: 'Widgets', d: 'Ve cuánto te queda del presupuesto desde la pantalla de inicio, y registra un gasto, un ingreso o una transferencia con un toque.', i: 'grid' },
      { t: 'Otras monedas', d: '¿Viajas o divides gastos con alguien en otro país? Budpoint convierte el gasto con la tasa del día, guarda el monto original y te deja ajustarlo a lo que cobró tu banco.', i: 'swap' },
    ],
    pricingTitle: 'Precios claros.',
    pricingBody: 'Empieza gratis. Cuando necesites más cuentas, más personas o sincronizar con iCloud, pásate a Pro.',
    plans: [
      { name: 'Gratis', price: '$0', per: '', note: 'Siempre gratis', features: ['2 cuentas', '15 categorías', '2 personas para dividir gastos', '3 presupuestos por periodo', '3 metas de ahorro', 'Pagos recurrentes', 'Widgets'] },
      { name: 'Mensual', price: '$59', per: 'MXN/mes', note: '7 días gratis para probar', features: ['Todo sin límites', 'Respaldo y sincronización en iCloud', 'Gastos compartidos', 'Importa CSV y estados de cuenta en PDF, exporta a CSV', 'Horas de trabajo por gasto', 'Reporte PDF de lo que te debe cada quien'] },
      { name: 'Anual', price: '$399', per: 'MXN/año', note: '14 días gratis para probar', badge: 'Ahorras 44%', features: ['Todo lo del plan mensual', 'Te sale en $33 al mes'] },
    ],
    priceNote: 'Precios en pesos mexicanos en la App Store de México. En otros países, la App Store muestra el precio de tu región.',
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Dónde descargo Budpoint?', a: 'En la App Store, para iPhone con iOS 17 o posterior. Descargarla es gratis y Pro es opcional.' },
      { q: '¿Cómo cancelo Pro?', a: 'Pro es una suscripción de la App Store, así que la administra Apple. En tu iPhone, ve a Ajustes ▸ tu nombre ▸ Suscripciones, elige Budpoint y cancela. Sigues con Pro hasta que termine el periodo que ya pagaste.' },
      { q: '¿Necesito conectar mi banco?', a: 'No, y nunca te vamos a pedir la contraseña de tu banco. Tus compras llegan con las alertas de la app de tu banco (iOS 27), con Apple Pay, importando un CSV o un PDF de tu banco (Pro), o las registras a mano.' },
      { q: '¿Con qué bancos funcionan las alertas?', a: 'Puede funcionar con cualquier banco cuya app te avise de tus compras, en español o en inglés, pero cada banco escribe sus avisos a su manera. Si Budpoint no está seguro de uno, te pide que lo revises. Si el tuyo no se reconoce, escríbenos.' },
      { q: '¿Quién puede ver mi información?', a: 'Tus finanzas se guardan en tu iPhone y, si activas la sincronización con iCloud (Pro), en tu propio iCloud privado. Si inicias sesión para compartir gastos, en nuestros servidores solo queda lo necesario para eso: tu nombre y tu código de Budpoint, tus conexiones y los gastos que compartes. Las estadísticas de uso son anónimas, nunca incluyen datos financieros y puedes apagarlas.' },
      { q: '¿Puedo usarlo con mi pareja o con mis roomies?', a: 'Sí. Cada quien tiene su Budpoint y se mandan los gastos compartidos con su código.' },
    ],
    ctaTitle: 'Pruébala desde hoy.',
    ctaBody: 'Budpoint es gratis en la App Store. Descárgala, arma tu presupuesto en minutos y cuéntanos qué te parece.',
    storeCta: 'Descargar en la App Store',
    storeNote: '¿Dudas o ideas? Escríbenos a support@budpoint.app.',
  },
}

const icons: Record<string, string> = {
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
  scale: 'M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7Zm14 0-3 7a3 3 0 0 0 6 0l-3-7ZM8 21h8',
  table: 'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm0 5h18M9 10v11',
  cloud: 'M7 18a4 4 0 0 1-.9-7.9A5 5 0 0 1 15.9 8 4.5 4.5 0 0 1 17 18H7Zm5-7v5m0 0-2-2m2 2 2-2',
  swap: 'M4 8h16m0 0-4-4m4 4-4 4M20 16H4m0 0 4-4m-4 4 4 4',
  grid: 'M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm12.5 0v7M13 16.5h7',
}

function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

const chapterCards = [AccountSplitsCard, TransactionsCard, BudgetCard, SharedCard]
const chapterCompanions = [PeriodCard, BalanceCard, null, SplitMathCard]

export default function Home() {
  const { lang } = useLanguage()
  const c = copy[lang]

  // One pricing_view per page load, when the plans actually reach the screen
  const pricingRef = useRef<HTMLElement>(null)
  const pricingSeen = useInView(pricingRef, { once: true, amount: 0.3 })
  useEffect(() => {
    if (pricingSeen) track('pricing_view', { lang })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once, with the language at that moment
  }, [pricingSeen])

  // Mobile Safari restores the old scroll offset on reload, but the animated hero
  // changes height while loading, so it lands mid-page. Always start at the top
  // unless the link points at a section.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    if (!location.hash) window.scrollTo(0, 0)
  }, [])

  // Scroll to the chapters without leaving #features in the URL, so a later
  // reload or shared link opens at the hero
  const toFeatures = (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="nb min-h-screen overflow-x-clip">
      <SiteHeader />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 pt-14 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-28">
        <div>
          <Reveal><div className="nb-label">{c.hero.eyebrow}</div></Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-[42px] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[68px]">
              {c.hero.title[0]}{' '}
              <span style={{ color: 'var(--muted)' }}>{c.hero.title[1]}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>{c.hero.body}</p>
          </Reveal>
          <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AccentButton href={APP_STORE_URL} event={{ name: 'appstore_click', props: { placement: 'hero', lang } }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="-mt-0.5"><path d={APPLE_LOGO} /></svg>
              {c.hero.cta}
            </AccentButton>
            <a href="#features" onClick={toFeatures} className="group inline-flex items-center gap-1.5 text-[15px] font-medium">
              {c.hero.secondary}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </Reveal>
          <Reveal delay={0.24}><p className="mt-8 text-sm" style={{ color: 'var(--muted)' }}>{c.hero.meta}</p></Reveal>
        </div>

        <PhoneHero lang={lang} />
      </section>

      {/* Chapters */}
      <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6">
        {c.chapters.map((ch, i) => {
          const Card = chapterCards[i]
          const Companion = chapterCompanions[i]
          const flip = i % 2 === 1
          return (
            <div key={ch.label} className="grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24" style={{ borderTop: '1px solid var(--stroke)' }}>
              <Reveal className={flip ? 'lg:order-2' : ''}>
                <div className="nb-label flex items-center gap-3">
                  <span className="nb-num" style={{ color: 'var(--accent-text)' }}>0{i + 1}</span>
                  {ch.label}
                </div>
                <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">{ch.title}</h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>{ch.body}</p>
                <ul className="mt-7 space-y-3">
                  {ch.points.map(p => (
                    <li key={p} className="flex gap-3 text-[15px]">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className={`mx-auto w-full max-w-[420px] space-y-3 ${flip ? 'lg:order-1' : ''}`}>
                {Companion && <Companion lang={lang} />}
                <Card lang={lang} />
                {Card === TransactionsCard && <ConversionCard lang={lang} />}
              </Reveal>
            </div>
          )
        })}
      </section>

      {/* How it works */}
      <section id="how" className="py-20 lg:py-28" style={{ borderTop: '1px solid var(--stroke)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal><h2 className="max-w-xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">{c.howTitle}</h2></Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
            {c.how.map((step, i) => (
              <li key={step.t}>
                <Reveal delay={i * 0.06} className="nb-card h-full p-6">
                  <span className="nb-num grid h-9 w-9 place-items-center rounded-full text-[15px] font-semibold" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>{i + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{step.t}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{step.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* More */}
      <section className="py-20 lg:py-28" style={{ borderTop: '1px solid var(--stroke)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal><h2 className="max-w-xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">{c.moreTitle}</h2></Reveal>
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.more.map((m, i) => (
              <Reveal key={m.t} delay={(i % 3) * 0.06}>
                <div className="nb-card h-full p-6">
                  <div className="grid h-9 w-9 place-items-center rounded-[10px]" style={{ background: 'var(--track)' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={icons[m.i]} /></svg>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{m.t}</h3>
                  <p className="mt-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{m.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" ref={pricingRef} className="py-20 lg:py-28" style={{ borderTop: '1px solid var(--stroke)' }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-[44px]">{c.pricingTitle}</h2>
            <p className="mt-4 max-w-lg text-lg" style={{ color: 'var(--muted)' }}>{c.pricingBody}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
            {c.plans.map((p, i) => {
              const featured = i === 2
              return (
                <Reveal key={p.name} delay={i * 0.06}>
                  <div className="nb-card relative flex h-full flex-col p-6" style={featured ? { borderColor: 'var(--accent)', boxShadow: '0 0 0 1px var(--accent)' } : undefined}>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{p.name}</span>
                      {'badge' in p && p.badge && (
                        <span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>{p.badge}</span>
                      )}
                    </div>
                    <div className="mt-5 flex items-baseline gap-1">
                      <span className="nb-num text-4xl font-semibold">{p.price}</span>
                      <span style={{ color: 'var(--muted)' }}>{p.per}</span>
                    </div>
                    <div className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>{p.note}</div>
                    <ul className="mt-6 space-y-2.5 text-[15px]">
                      {p.features.map(f => (
                        <li key={f} className="flex gap-2.5">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] shrink-0" aria-hidden><path d="m5 12 5 5L20 7" /></svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <p className="mt-6 text-sm" style={{ color: 'var(--muted)' }}>{c.priceNote}</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-28" style={{ borderTop: '1px solid var(--stroke)' }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <Reveal><h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-[44px]">{c.faqTitle}</h2></Reveal>
          <div>
            {c.faq.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <details className="group py-5" style={{ borderBottom: '1px solid var(--stroke)' }}>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg transition-transform group-open:rotate-45" style={{ background: 'var(--track)' }}>+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="join" className="px-4 pb-20 sm:px-6 lg:pb-28">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[28px] px-6 py-14 sm:px-12 sm:py-20" style={{ background: 'var(--cta-bg)', border: '1px solid var(--stroke)', color: '#F2F3F5' }}>
            <div className="nb-dots pointer-events-none absolute inset-0 opacity-40" style={{ ['--stroke' as string]: '#2A2D36' }} />
            <div className="relative">
              <div className="mx-auto max-w-xl text-center">
                <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">{c.ctaTitle}</h2>
                <p className="mx-auto mt-4 max-w-md text-lg" style={{ color: '#9BA1AD' }}>{c.ctaBody}</p>
                <div className="mt-8"><AccentButton href={APP_STORE_URL} event={{ name: 'appstore_click', props: { placement: 'cta', lang } }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="-mt-0.5"><path d={APPLE_LOGO} /></svg>
                  {c.storeCta}
                </AccentButton></div>
                <p className="mx-auto mt-4 max-w-md text-sm" style={{ color: '#9BA1AD' }}>{c.storeNote}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  )
}
