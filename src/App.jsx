import { useEffect, useState } from 'react';
import { empresa, passeios, galeria, whatsMsg } from './data/site.js';

const wa = (t) => whatsMsg(t || 'Olá! Quero informações sobre os passeios da Danceliz Adventure.');

function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolado, setRolado] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 24);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <header className={rolado || aberto ? 'header rolado' : 'header'}>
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

function ComoFunciona() {
  const passos = [
    ['1', 'Chame no WhatsApp', 'Conte as datas da viagem e quantas pessoas vão. Respondemos todos os dias, das 8h às 20h.'],
    ['2', 'Monte o roteiro', 'Indicamos os melhores circuitos para a época e organizamos passeios, transfers e hospedagem.'],
    ['3', 'Confirme e embarque', 'Reserva confirmada direto com a agência, sem intermediário. É só chegar e viver os Lençóis.'],
  ];
  return (
    <section className="secao" id="como-funciona">
      <p className="kicker escuro">Como funciona</p>
      <h2>Reservar é <span>simples</span></h2>
      <div className="passos">
        {passos.map(([n, t, d]) => (
          <div className="passo" key={n}><strong>{n}</strong><h3>{t}</h3><p>{d}</p></div>
        ))}
      </div>
    </section>
  );
}

function Galeria() {
  const [ampliada, setAmpliada] = useState(null);
  return (
    <section className="secao escura" id="galeria">
      <p className="kicker">Galeria</p>
      <h2>Os Lençóis <span>te esperam</span></h2>
      <div className="galeria">
        {galeria.map((src) => (
          <button key={src} onClick={() => setAmpliada(src)} aria-label="Ampliar foto">
            <img src={src} alt="Paisagem dos Lençóis Maranhenses" loading="lazy" />
          </button>
        ))}
      </div>
      {ampliada && (
        <div className="lightbox" onClick={() => setAmpliada(null)}>
          <img src={ampliada} alt="Foto ampliada" />
          <span>Toque para fechar</span>
        </div>
      )}
    </section>
  );
}

function Contato() {
  return (
    <section className="contato" id="contato">
      <img className="contato-bg" src="/images/lagoa-bonita.webp" alt="" />
      <div className="hero-veu" />
      <div className="contato-conteudo">
        <img className="contato-logo" src="/images/logo-danceliz.webp" alt="Danceliz Adventure" />
        <h2>Pronto para viver<br />os <span>Lençóis?</span></h2>
        <p>{empresa.endereco}<br />{empresa.horario}<br />{empresa.telefone}</p>
        <div className="hero-botoes">
          <a className="btn btn-laranja grande" href={wa()} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
          <a className="btn btn-vidro grande" href={empresa.instagramUrl} target="_blank" rel="noreferrer">{empresa.instagram}</a>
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
        <Sobre />
        <Passeios />
        <ComoFunciona />
        <Galeria />
        <Contato />
      </main>
      <footer>
        <img src="/images/logo-danceliz.webp" alt="Danceliz Adventure" />
        <p>Danceliz Adventure · {empresa.endereco} · {empresa.telefone}</p>
        <p className="miudo">Sua aventura começa aqui — Barreirinhas/MA, Lençóis Maranhenses.</p>
      </footer>
      <a className="whats-flutuante" href={wa()} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.4 7.1L4 29l7.2-2.3c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2 1 1-3.1-.2-.3a9.7 9.7 0 0 1-1.5-5.1C7.5 10.6 11.3 6.8 16 6.8s8.5 3.8 8.5 8.5-3.8 9.5-8.5 9.5zm4.7-7.1c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a7.7 7.7 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9a13.4 13.4 0 0 0 5.2 4.6c1.9.9 2.3.9 3.1.8.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3z"/></svg>
      </a>
    </>
  );
}
