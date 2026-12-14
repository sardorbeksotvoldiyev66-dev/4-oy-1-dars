import { useState } from 'react'
import './App.css'
import heroImg from './assets/python-book.jpg'
import stackImg from './assets/sale-img.jpg'

const NAV = ['Bosh sahifa', 'Kitoblar', 'Aksiyalar', 'Biz haqimizda']

const FEATS = [
  { icon: '⚙', title: 'Oson buyurtma qilish', text: "Akademnashr saytidan kitobni bir necha bosqichda buyurtma qiling. To'lov va yetkazib berish qulay usullarda." },
  { icon: '⚡', title: 'Tez yetkazib berish', text: "Buyurtmalar tasdiqlangandan so'ng, butun O'zbekiston bo'ylab tez va ishonchli yetkaziladi." },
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
        <a href="#bosh-sahifa" style={{ textDecoration: 'none' }}><Logo /></a>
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
              <div className="ico" aria-hidden="true">{f.icon}</div>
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
              <li style={{ fontWeight: 700, color: 'var(--text)' }}>{title}</li>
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