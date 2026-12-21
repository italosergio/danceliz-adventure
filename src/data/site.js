export const WHATS = 'https://wa.me/5598988268878';
export const whatsMsg = (t) => `${WHATS}?text=${encodeURIComponent(t)}`;
export const empresa = {
  nome: 'Danceliz Adventure',
  lema: 'Sua aventura começa aqui',
  endereco: 'Av. Brasília, 100 — Barreirinhas/MA',
  telefone: '(98) 98826-8878',
  horario: 'Todos os dias, das 8h às 20h',
  instagram: '@dancelizadventurebarreirinhas',
  instagramUrl: 'https://www.instagram.com/dancelizadventurebarreirinhas/',
};
export const passeios = [
  { nome: 'Lagoa Azul', img: '/images/lagoa-azul.webp', tag: 'Clássico dos Lençóis', texto: 'O circuito mais pedido de Barreirinhas: dunas brancas, lagoa cristalina para banho e o pôr do sol fechando o dia no Parque Nacional.' },
  { nome: 'Lagoa Bonita', img: '/images/lagoa-bonita.webp', tag: 'Pôr do sol', texto: 'Subida pela duna e vista panorâmica das lagoas emendadas. Para quem quer a foto — e o banho — mais bonitos da viagem.' },
  { nome: 'Rio Preguiças & Caburé', img: '/images/rio-preguicas.webp', tag: 'Passeio de lancha', texto: 'Navegação pelo Rio Preguiças com paradas em Vassouras e Mandacaru, até a faixa de areia de Caburé, entre o rio e o mar.' },
  { nome: 'Farol Preguiças — Mandacaru', img: '/images/farol-mandacaru.webp', tag: 'Parada do circuito', texto: 'Suba no farol de Mandacaru e veja de cima os Pequenos Lençóis, o rio e o oceano no mesmo enquadramento.' },
  { nome: 'Quadriciclo nos Pequenos Lençóis', img: '/images/hero-quadriciclos-dunas.webp', tag: 'Aventura', texto: 'Trilha de quadriciclo e UTV por dunas, lagoas e praia, passando por Caburé e pelo parque eólico. Adrenalina com segurança, em família ou com amigos.' },
  { nome: 'Atins', img: '/images/atins.webp', tag: 'Expedição', texto: 'O vilarejo onde o rio encontra o mar: lagoas, praia deserta e aquele ritmo tranquilo que só Atins tem.' },
  { nome: 'Santo Amaro & Circuito Betânia', img: '/images/santo-amaro.webp', tag: 'Expedição', texto: 'O lado mais preservado do Parque: lagoas imensas, rio e dunas a perder de vista, com roteiro guiado pela equipe local.' },
  { nome: 'Travessia & roteiros personalizados', img: '/images/travessia.webp', tag: 'Sob medida', texto: 'Expedições e roteiros montados para o seu grupo, no seu tempo: experiências, transfers e hospedagem organizados num só contato.' },
];
export const galeria = [
  '/images/dunas-lagoas-aereo.webp', '/images/lagoa-azul.webp', '/images/por-do-sol-rio.webp',
  '/images/farol-mandacaru.webp', '/images/hero-quadriciclos-dunas.webp', '/images/atins.webp',
  '/images/lagoa-bonita.webp', '/images/rio-preguicas.webp',
];
