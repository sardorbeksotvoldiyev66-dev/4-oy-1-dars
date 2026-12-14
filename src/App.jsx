import { useState } from 'react'
import './App.css'
import heroImg from './assets/python-book.jpg'
import stackImg from './assets/sale-img.jpg'

const NAV = ['Bosh sahifa', 'Kitoblar', 'Aksiyalar', 'Biz haqimizda']

const icon = (children) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {children}
  </svg>
)

const FEATS = [
  {
    icon: icon(<path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4V3z" />),
    title: 'Oson buyurtma qilish',
    text: "Akademnashr.uz saytidan o'zingizga yoqqan kitobni sodda usulda buyurtma qila olasiz.",
  },
  {
    icon: icon(
      <>
        <path d="M9 3l1.8 4.7L15.5 9.5l-4.7 1.8L9 16l-1.8-4.7L2.5 9.5l4.7-1.8L9 3z" />
        <path d="M18 13l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5z" />
        <path d="M18 3l.7 1.8 1.8.7-1.8.7L18 8l-.7-1.8-1.8-.7 1.8-.7L18 3z" />
      </>
    ),
    title: 'Eng sara kitoblar',
    text: "Trenddagi eng ommabop, turli auditoriyalarga mo'ljallangan har xil janrdagi kitoblarni topa olasiz.",
  },
  {
    icon: icon(<path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />),
    title: 'Tez yetkazib berish',
    text: "O'zbekistonning ixtiyoriy hududiga 3 ish kuni ichida, xalqaro buyurtmalarni 10 ish kuni ichida yetkazib beriladi.",
  },
]

const COLS = [
  ['Kitoblar', 'Dasturlash', 'Matematika', 'Bolalar adabiyoti', 'Biznes'],
  ['Kompaniya', 'Biz haqimizda', 'Hamkorlar', 'Yangiliklar', 'Aloqa'],
  ['Yordam', 'Yetkazib berish', "To'lov usullari", 'Qaytarish', 'Savol-javob'],
]

function Logo() {
  return (
    <span className="logo">
      <i />
      <span>Akadem<b>nashr</b></span>
    </span>
  )
}

function Header({ active, setActive }) {
  return (
    <header>
      <div className="wrap">
        <a href="#bosh-sahifa" className="logo-link"><Logo /></a>
        <nav aria-label="Asosiy menyu">
          {NAV.map((n) => (
            <a
              key={n}
              href="#"
              className={active === n ? 'on' : ''}
              onClick={(e) => { e.preventDefault(); setActive(n) }}
            >
              {n}
            </a>
          ))}
          <button className="btn">Yopishtirish</button>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>Pythonda dasturlash asoslari</h1>
          <p>
            Dasturlash olamiga qadam qo'yishni istaganlar uchun sodda tilda yozilgan
            qo'llanma. Misollar, mashqlar va amaliy loyihalar bilan o'rganing.
          </p>
          <a className="btn" href="#kitoblar">Buyurtma berish</a>
        </div>
        <div className="cover-box">
          <img className="photo" src={heroImg} alt="Pythonda dasturlash asoslari kitobi" />
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why" id="biz">
      <div className="wrap">
        <div className="bar" />
        <h2>Nega aynan Akademnashr?</h2>
        <div className="feats">
          {FEATS.map((f) => (
            <div className="feat" key={f.title}>
              <div className="ico">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Promo() {
  const [done, setDone] = useState(false)
  return (
    <section className="promo" id="aksiyalar">
      <div className="wrap">
        <img className="stack" src={stackImg} alt="Bolalar kitoblari uyumi" />
        <div className="pcard">
          <div>
            <h3>Bolalar kitoblari uchun ajoyib aksiya!</h3>
            <p>
              Hozirgi vaqtda bolalar kitoblari uchun maxsus chegirma. Aksiya davomida{' '}
              <b>30% gacha</b> tejang. Chegirma faqat shu oyda amal qiladi.
            </p>
            <button className="btn" onClick={() => setDone(true)}>
              {done ? 'Chegirma faollashtirildi' : 'Chegirmani olish'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        {COLS.map(([title, ...items]) => (
          <div key={title}>
            <ul>
              <li className="ft-title">{title}</li>
              {items.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}

export default function App() {
  const [active, setActive] = useState('Bosh sahifa')
  return (
    <>
      <Header active={active} setActive={setActive} />
      <main>
        <Hero />
        <Why />
        <Promo />
      </main>
      <Footer />
    </>
  )
}