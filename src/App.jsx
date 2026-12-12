import './App.css';

const links = ['Bosh sahifa', 'Kitoblar', 'Aksiyalar', 'Kontaktlar'];

const features = [
  {
    id: 1,
    icon: '🖱️',
    title: 'Oson buyurtma qilish',
    text: "Akademnashr uz saytidan o'zingizga yoqqan kitobni qoldiq usulida buyurtma qila olasiz.",
  },
  {
    id: 2,
    icon: '✨',
    title: 'Eng sara kitoblar',
    text: "Trenddagi eng ommabop, turli auditoriyalarga mo'ljallangan har xil janrdagi kitoblarni topa olasiz.",
  },
  {
    id: 3,
    icon: '⚡',
    title: 'Tez yetkazib berish',
    text: "O'zbekistonning istalgan hududiga 3 ish kunida, xalqaro buyurtmalarni 10 ish kunida yetkazib beriladi.",
  },
];

const columns = [
  ['Kitoblar', 'Darsliklar', 'Yangiliklar', 'Kontaktlar'],
  ['Ilmiy nashrlar', 'Ilmiy-ommabop nashrlar', "Ma'rifiy nashrlar", "Lug'atlar", 'Adabiy-badiiy nashrlar'],
  ["Ko'p so'raladigan savollar", 'Yetkazib berish haqida', "To'lov usullari haqida"],
];

function Logo() {
  return (
    <a href="#" className="logo">
      <span className="logo__icon">A</span>
      Akadem<span className="accent">nashr</span>
    </a>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <nav className="nav">
          {links.map((l, i) => (
            <a
              key={l}
              href="#"
              className={i === 0 ? 'nav__link nav__link--active' : 'nav__link'}
            >
              {l}
            </a>
          ))}
        </nav>
        <button className="btn btn--sm">Ro'yxatdan o'tish</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>Pythonda dasturlash asoslari</h1>
          <p>
            Dasturlash asoslariga oid o'zbek tilidagi ilk eng mukammal qo'llanma.
            Kitobning har bir bo'limi uchun maxsus video darslar va QR kod orqali
            o'tish mumkin.
          </p>
          <button className="btn">Buyurtma berish</button>
        </div>
        <div className="hero__image">
          <img src="/python-book.jpg" alt="Pythonda dasturlash asoslari kitobi" />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="feature">
      <div className="feature__icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Features() {
  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">
          Nega aynan <br /> Akademnashr?
        </h2>
        <div className="features__grid">
          {features.map((f) => (
            <FeatureCard key={f.id} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section className="container">
      <div className="promo">
        <div className="promo__text">
          <h2>Bolalar kitoblari uchun ajoyib aksiya!</h2>
          <p>
            Ertaklar, she'rlar, sarguzasht asarlar, fikrlashni o'stirish uchun
            turli mavzudagi qo'llanmalar va komikslar.
          </p>
          <p>
            Aksiyada kitoblar narxida{' '}
            <span className="accent">30 ta kitobni 300 ming</span> so'mga olish
            imkoniyati mavjud.
          </p>
          <button className="btn btn--sm">Buyurtma berish</button>
        </div>
        <img className="promo__img" src="/sale-img.jpg" alt="Bolalar kitoblari" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <Logo />
          <div className="socials">
            <a href="#">TG</a>
            <a href="#">FB</a>
            <a href="#">IG</a>
          </div>
        </div>
        <hr />
        <div className="footer__cols">
          {columns.map((col, i) => (
            <ul key={i}>
              {col.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Promo />
      </main>
      <Footer />
    </>
  );
}

export default App;