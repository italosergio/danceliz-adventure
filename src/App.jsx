import { useState } from 'react';
import { whatsMsg } from './data/site.js';

const wa = (t) => whatsMsg(t || 'Olá! Quero informações sobre os passeios da Danceliz Adventure.');

function Header() {
  const [aberto, setAberto] = useState(false);
  return (
    <header className="header">
      <a className="marca" href="#inicio">
        <img src="/images/logo-danceliz.webp" alt="Logo Danceliz Adventure" />
        <span>DANCELIZ<em>ADVENTURE</em></span>
      </a>
      <button className="hamb" aria-label="Abrir menu" onClick={() => setAberto(!aberto)}><i /><i /><i /></button>
      <nav className={aberto ? 'menu aberto' : 'menu'}>
        <a href="#sobre" onClick={() => setAberto(false)}>Sobre</a>
        <a href="#passeios" onClick={() => setAberto(false)}>Passeios</a>
        <a href="#como-funciona" onClick={() => setAberto(false)}>Como funciona</a>
        <a href="#galeria" onClick={() => setAberto(false)}>Galeria</a>
        <a href="#contato" onClick={() => setAberto(false)}>Contato</a>
        <a className="btn btn-laranja" href={wa()} target="_blank" rel="noreferrer">Reservar no WhatsApp</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <img className="hero-bg" src="/images/dunas-lagoas-aereo.webp" alt="Dunas e lagoas dos Lençóis Maranhenses" />
      <div className="hero-veu" />
      <div className="hero-conteudo">
        <p className="kicker">Barreirinhas · Lençóis Maranhenses</p>
        <h1>Sua aventura<br />começa <span>aqui.</span></h1>
        <p className="hero-texto">Experiências, transfers, hospedagem, expedições e roteiros personalizados
          no portal de entrada do Parque Nacional dos Lençóis — dunas, lagoas cristalinas
          e o Rio Preguiças conduzindo até o mar.</p>
        <div className="hero-botoes">
          <a className="btn btn-laranja grande" href={wa()} target="_blank" rel="noreferrer">Montar meu roteiro</a>
          <a className="btn btn-vidro grande" href="#passeios">Ver passeios</a>
        </div>
        <div className="hero-selos">
          <span>★ 5,0 · 19 avaliações</span><span>Aberto todos os dias · 8h–20h</span><span>Equipe local de Barreirinhas</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
      </main>
    </>
  );
}
