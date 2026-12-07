import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import './responsive.css';
import './sir.css';

const ArrowUpRight = () => <span aria-hidden="true">↗</span>;
const Menu = () => <span aria-hidden="true" className="icon">☰</span>;
const X = () => <span aria-hidden="true" className="icon">×</span>;
const Phone = () => <span aria-hidden="true">☎</span>;
const Mail = () => <span aria-hidden="true">✉</span>;
const MapPin = () => <span aria-hidden="true">⌖</span>;
const services = ['Lawn mowing', 'Garden tidy ups', 'Weed spraying', 'Green waste removal', 'Tree cutting', 'Handyman services'];
const work = [
  ['sir-work-01.png','01 · GARDEN CARE','Narrow garden tidy-up'],
  ['sir-work-02.png','02 · LAWN MOWING','Front lawn maintenance'],
  ['sir-work-03.png','03 · HEDGE CARE','Hedges and garden borders'],
  ['sir-work-04.png','04 · LAWN CARE','Clean, even lawn finish'],
  ['sir-work-05.png','05 · GARDEN CARE','Outdoor spaces kept neat'],
  ['sir-work-06.png','06 · LAWN MAINTENANCE','Large lawn maintenance'],
];

function App() {
  const [open, setOpen] = React.useState(false);
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };
  return <div className="site sir-site">
    <header className="nav"><button className="brand logo-brand" onClick={() => scrollTo('home')} aria-label="Sir Trimalot home"><img src="/assets/sir-trimalot-logo.png" alt="Sir Trimalot Lawn Care and Maintenance logo"/></button><nav className={open ? 'nav-links open' : 'nav-links'}>{['home','about','services','work','contact'].map((id) => <button key={id} onClick={() => scrollTo(id)}>{id}</button>)}</nav><button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button><button className="nav-cta" onClick={() => scrollTo('contact')}>FREE QUOTE <ArrowUpRight/></button></header>
    <main>
      <section id="home" className="hero sir-hero"><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=2400&q=90" alt="Well maintained green garden lawn"/><div className="hero-overlay"/><div className="hero-copy"><p className="eyebrow light">SIR TRIMALOT · AUCKLAND</p><h1>Making Auckland<br/><em>yards look their best.</em></h1><p className="hero-sub">Reliable, professional lawn mowing and garden care.</p><button className="light-button" onClick={() => scrollTo('contact')}>CALL FOR A QUOTE <ArrowUpRight/></button></div><div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div></section>
      <section id="about" className="intro split-section"><div><p className="eyebrow">SIR TRIMALOT LAWN CARE & MAINTENANCE</p><h2>Quality work.<br/><em>Every time.</em></h2></div><div className="body-copy"><p>Sir Trimalot is Auckland’s locally owned lawn mowing and garden care service, helping outdoor spaces stay tidy, healthy and ready to enjoy.</p><p>From regular mowing and garden tidy ups to weed spraying, green waste removal and tree cutting, we bring reliable care to every job.</p><p>Fast quotes, dependable service and a practical approach to keeping your yard looking its best.</p><button className="outline-button" onClick={() => scrollTo('services')}>VIEW OUR SERVICES <ArrowUpRight/></button></div></section>
      <section id="services" className="services split-section"><div className="service-image"><img src="/assets/sir-work-06.png" alt="Sir Trimalot lawn care work"/></div><div className="dark-panel"><p className="eyebrow light">LAWN MOWING & GARDEN CARE</p><h2>Care for every<br/><em>corner of your yard.</em></h2><p>Simple, dependable outdoor maintenance for homes and gardens across Auckland.</p><div className="service-list">{services.map((s,i)=><div key={s}><span>{String(i+1).padStart(2,'0')}</span>{s}</div>)}</div><button className="light-button" onClick={() => scrollTo('contact')}>GET A FAST QUOTE <ArrowUpRight/></button></div></section>
      <section id="work" className="projects"><div className="section-heading"><div><p className="eyebrow">RECENT WORK</p><h2>Real yards.<br/><em>Properly cared for.</em></h2></div><p>Recent lawn and garden work completed by Sir Trimalot in Auckland.</p></div><div className="project-grid">{work.map(([image,eyebrow,title])=><article key={image}><img src={`/assets/${image}`} alt={title}/><div><p className="eyebrow">{eyebrow}</p><h3>{title}</h3><button onClick={() => scrollTo('contact')}>ASK ABOUT YOUR YARD <ArrowUpRight/></button></div></article>)}</div></section>
      <section id="contact" className="contact split-section"><div><p className="eyebrow">FAST QUOTES · LOCAL SERVICE</p><h2>Let’s make your<br/><em>yard look its best.</em></h2><p className="contact-note">Call or text for a fast quote and reliable lawn mowing or garden care in Auckland.</p><div className="contact-details"><a href="tel:+64211996320"><Phone/>+64 21 199 6320</a><a href="mailto:ghaithaltabbaa@gmail.com"><Mail/>ghaithaltabbaa@gmail.com</a><span><MapPin/>Auckland, New Zealand</span></div></div><form onSubmit={(e)=>{e.preventDefault(); alert('Thanks — Sir Trimalot will be in touch soon.')}}><label>Name<input required placeholder="Your name"/></label><label>Phone or email<input required placeholder="Your contact details"/></label><label>What does your yard need?<textarea required rows="5" placeholder="Lawn mowing, tidy up, tree cutting..."></textarea></label><button className="outline-button" type="submit">SEND ENQUIRY <ArrowUpRight/></button></form></section>
    </main>
    <footer><div className="footer-brand"><img src="/assets/sir-trimalot-logo.png" alt="Sir Trimalot logo"/></div><p>Reliable, professional lawn mowing and garden care. Locally owned and serving Auckland.</p><div className="footer-links"><button onClick={() => scrollTo('about')}>ABOUT</button><button onClick={() => scrollTo('services')}>SERVICES</button><button onClick={() => scrollTo('work')}>RECENT WORK</button><button onClick={() => scrollTo('contact')}>CONTACT</button></div><small>© {new Date().getFullYear()} Sir Trimalot Lawn Care & Maintenance</small></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
