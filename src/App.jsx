import { useState } from 'react';
import { passeios, whatsMsg } from './data/site.js';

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

function Sobre() {
  return (
    <section className="secao" id="sobre">
      <div className="sobre-grid">
        <div>
          <p className="kicker escuro">Quem somos</p>
          <h2>Agência de turismo de Barreirinhas, <span>feita por quem vive os Lençóis</span></h2>
          <p>A Danceliz Adventure fica em Barreirinhas, portal de entrada do Parque Nacional dos
            Lençóis Maranhenses. Oferecemos todos os passeios do roteiro turístico — e também os
            alternativos, para quem quer sair do óbvio.</p>
          <p>Do clássico Lagoa Azul ao quadriciclo nos Pequenos Lençóis, da lancha pelo Rio
            Preguiças à expedição para Santo Amaro: a gente organiza passeio, transfer e
            hospedagem num roteiro só, do seu jeito.</p>
          <ul className="lista-check">
            <li>Experiências e expedições guiadas</li>
            <li>Transfers e hospedagem organizados</li>
            <li>Roteiros personalizados para seu grupo</li>
            <li>Atendimento direto no WhatsApp, todos os dias</li>
          </ul>
        </div>
        <div className="sobre-foto">
          <img src="/images/por-do-sol-rio.webp" alt="Pôr do sol no Rio Preguiças" />
          <img className="sobre-logo" src="/images/logo-danceliz.webp" alt="Danceliz Adventure" />
        </div>
      </div>
    </section>
  );
}

function Passeios() {
  return (
    <section className="secao escura" id="passeios">
      <p className="kicker">Experiências</p>
      <h2>Passeios para <span>todos os ritmos</span></h2>
      <p className="secao-texto">Escolha o circuito e chame no WhatsApp: confirmamos data, horário de saída
        e o melhor roteiro para o nível das lagoas na sua viagem.</p>
      <div className="cards">
        {passeios.map((p) => (
          <article className="card" key={p.nome}>
            <img src={p.img} alt={p.nome} loading="lazy" />
            <div className="card-corpo">
              <span className="tag">{p.tag}</span>
              <h3>{p.nome}</h3>
              <p>{p.texto}</p>
              <a className="btn btn-laranja" target="_blank" rel="noreferrer"
                 href={wa(`Olá! Quero informações e disponibilidade do passeio ${p.nome}.`)}>Consultar datas</a>
            </div>
          </article>
        ))}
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
        <Sobre />
        <Passeios />
      </main>
    </>
  );
}
