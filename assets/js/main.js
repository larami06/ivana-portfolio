// Edite este array para incluir suas obras. O campo `image` é relativo ao index.html.
const works = [
  { id: 1, title: "A Origem", category: "Escultura", year: "2026  ", technique: "Escultura", dimensions: "80 × 100 cm", description: "Estudo de forma, matéria e presença.", image: "assets/images/A-Origem-Escultura.jpeg", w: 1200, h: 1600 },
  { id: 2, title: "Dança Tropical", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Investigação abstrata sobre cor e gesto.", image: "assets/images/Abstrato-1-Oleo.jpeg", w: 1600, h: 1200 },
  { id: 3, title: "Manuscrito da Névoa Azul", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Composição abstrata em camadas de cor.", image: "assets/images/Abstrato-2-Acrilico.jpeg", w: 1484, h: 1041 },
  { id: 4, title: "Geometria do Entardecer", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Pesquisa de ritmo e matéria na pintura.", image: "assets/images/Abstrato-2-Oleo.jpeg", w: 1600, h: 1124 },
  { id: 5, title: "O Fluindo das Horas", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Formas e contrastes em uma composição aberta.", image: "assets/images/Abstrato-3-Acrilico.jpeg", w: 1224, h: 864 },
  { id: 6, title: "Eclipse em Tons Terrosos", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Camadas densas e gestos em suspensão.", image: "assets/images/Abstrato-3-Oleo.jpeg", w: 1600, h: 1120 },
  { id: 7, title: "Ângulos da Penumbra", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Exploração de textura e profundidade.", image: "assets/images/Abstrato-4-Oleo.jpeg", w: 1297, h: 881 },
  { id: 8, title: "Sol de Meia-Noite Sobre o Deserto", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Estudo de luz e relações cromáticas.", image: "assets/images/Abstrato-5-Oleo.jpeg", w: 1600, h: 1112 },
  { id: 9, title: "Quebra-Cabeça da Terra", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Gestos livres em uma paisagem interior.", image: "assets/images/Abstrato-6-Oleo.jpeg", w: 1600, h: 1094 },
  { id: 10, title: "Sinfonia em Magma e Vinho", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Pesquisa visual sobre equilíbrio e tensão.", image: "assets/images/Abstrato-7-Oleo.jpeg", w: 1600, h: 1086 },
  { id: 11, title: "Fogo Cruzado do Concretismo", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Matéria pictórica e formas em transformação.", image: "assets/images/Abstrato-8-Oleo.jpeg", w: 1600, h: 1086 },
  { id: 12, title: "Sincronia dos Ciclos", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Variação abstrata sobre silêncio e cor.", image: "assets/images/Abstrato-9-Oleo.jpeg", w: 1600, h: 1078 },
  { id: 13, title: "Jardim de Confetes no Vento", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Composição de cores e transparências.", image: "assets/images/Abstrato-Acrilico.jpeg", w: 1338, h: 964 },
  { id: 14, title: "Boca", category: "Escultura", year: "2026", technique: "Escultura", dimensions: "80 × 100 cm", description: "Estudo escultórico de forma e expressão.", image: "assets/images/Boca-Escultura.jpeg", w: 1200, h: 1600 },
  { id: 15, title: "O Olhar de Billie", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Desenho de observação entre sombra e gesto.", image: "assets/images/Desenho-Grafite.jpeg", w: 1200, h: 1600 },
  { id: 16, title: "Dourado da alma", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Pesquisa de linha, volume e silêncio.", image: "assets/images/Desenho-Grafite-2.jpeg", w: 1134, h: 1600 },
  { id: 17, title: "Girassol entre Confusão", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Estudo de figura e presença.", image: "assets/images/Desenho-Grafite-3.jpeg", w: 1090, h: 1600 },
  { id: 18, title: "Cabelos ao Vento Oriental", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Uma pausa entre figura, sombra e gesto.", image: "assets/images/Desenho-Grafite-4.jpeg", w: 1166, h: 1600 },
  { id: 19, title: "Entre os Dedos, o Amor", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Variação sobre luz e contorno.", image: "assets/images/Desenho-Grafite-5.jpeg", w: 1158, h: 1600 },
  { id: 20, title: "A Maçã, a Pera e a Obscuridade", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "60 × 80 cm", description: "Objetos cotidianos tratados como paisagem.", image: "assets/images/Natureza-Morta-2-Oleo.jpeg", w: 1600, h: 1098 },
  { id: 21, title: "Diálogo Silencioso com Cerâmica", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "60 × 80 cm", description: "Estudo de luz sobre formas silenciosas.", image: "assets/images/Natureza-Morta-Oleo.jpeg", w: 1600, h: 1108 },
  { id: 22, title: "Campos de Ouro e Algodão", category: "Aquarela", year: "2026", technique: "Aquarela sobre papel", dimensions: "30 × 42 cm", description: "Camadas transparentes de uma paisagem imaginada.", image: "assets/images/Paisagem-2-Aquarela.jpeg", w: 1188, h: 1600 },
  { id: 23, title: "Silhueta da Palmeira ao Crepúsculo", category: "Guache", year: "2026", technique: "Guache sobre papel", dimensions: "30 × 42 cm", description: "Paisagem construída por massas de cor.", image: "assets/images/Paisagem-2-Guache.jpeg", w: 1084, h: 1600 },
  { id: 24, title: "Céu Violeta Sobre as Águas", category: "Guache", year: "2026", technique: "Guache sobre papel", dimensions: "30 × 42 cm", description: "Uma paisagem entre memória e invenção.", image: "assets/images/Paisagem-3-Guache.jpeg", w: 806, h: 1179 },
  { id: 25, title: "A Cerejeira e a Lua Cheia", category: "Guache", year: "2026", technique: "Acrílico e guache sobre tela", dimensions: "60 × 80 cm", description: "Encontro entre opacidade, gesto e paisagem.", image: "assets/images/Paisagem-Acrilico-Guache.jpeg", w: 1070, h: 1600 },
  { id: 26, title: "A Brisa da Manhã", category: "Aquarela", year: "2026", technique: "Aquarela sobre papel", dimensions: "30 × 42 cm", description: "Uma paisagem conduzida por transparências.", image: "assets/images/Paisagem-Aquarela.jpeg", w: 1084, h: 1600 },
  { id: 27, title: "Calmaria em Luz Amarelada", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Retrato de presença e delicadeza.", image: "assets/images/Retrato-Oleo-2.jpeg", w: 851, h: 1212 },
  { id: 28, title: "Olhar em Verde Xadrez", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Investigação de expressão e luz.", image: "assets/images/Retrato-Oleo-3.jpeg", w: 949, h: 1350 },
  { id: 29, title: "Indigo: Estado de Alma", category: "Guache", year: "2026", technique: "Óleo e guache sobre papel", dimensions: "50 × 70 cm", description: "Retrato construído entre matéria e transparência.", image: "assets/images/Indigo-Estado-de-alma.jpg", w: 923, h: 1280 },
  { id: 30, title: "O Jovem da Jaqueta Preta", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Estudo de figura, cor e intimidade.", image: "assets/images/Retrato-Oleo.jpeg", w: 785, h: 1153 },
  { id: 31, title: "Trilogia de Formas e Luz", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Sequencia-3-Acrilico.jpeg", w: 1399, h: 951 },
  { id: 32, title: "O Voo do Olhar", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Guache-1.jpeg", w: 1593, h: 1600 },
  { id: 33, title: "O Relicário do Coração Atento", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Guache-2.jpeg", w: 1600, h: 1417 },
  { id: 34, title: "Serenidade à Beira-Mar", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/praia.jpeg", w: 1584, h: 1600 },
  { id: 35, title: "Quando o Chão Sustenta", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Quando-o-chao-sustenta.jpeg", w: 1552, h: 1600 },
  { id: 36, title: "Corpo Feminino Fragmentado", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Ruptura-Acrilica.jpeg", w: 1582, h: 1600 },
  { id: 37, title: "Valsa da Primavera", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Flores-Acrilica.jpeg", w: 1404, h: 1600 },
  { id: 38, title: "Arco de penas sobre o verde", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Retrato de presença, adornos e cores vibrantes sobre folhagem.", image: "assets/images/Arco de penas sobre o verde - Oleo.jpeg", w: 999, h: 1280 },
  { id: 39, title: "Faixa de urucum na espreita", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Olhar atento entre sombra, pintura corporal e silêncio.", image: "assets/images/Faixa de urucum na espreita - Oleo.jpeg", w: 958, h: 1280 },
  { id: 40, title: "Judite tensão em claro-escuro", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "60 × 60 cm", description: "Estudo clássico de expressão, luz e contraste dramático.", image: "assets/images/Judite tensão em claro-escuro - Oleo.jpeg", w: 853, h: 822 },
  { id: 41, title: "O brilho sereno da liderança", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Retrato de força serena, cocar e luz suave ao fundo.", image: "assets/images/O brilho sereno da liderança - Oleo.jpeg", w: 1031, h: 1280 },
  { id: 42, title: "Santa Terezinha, o olhar voltado ao alto", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Retrato devocional com rosas e luz dourada.", image: "assets/images/Santa Terezinha, O olhar voltado ao alto Selva pequena - Oleo.jpeg", w: 876, h: 1280 },
  { id: 43, title: "Selva pequena", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Infância, mata e arara em diálogo de cores e luz.", image: "assets/images/Selva pequena - Oleo.jpeg", w: 992, h: 1280 },
  { id: 44, title: "Abrigo da Luz", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "15 × 20 cm", description: "Figura feminina em terracota acolhendo um recipiente.", image: "assets/images/Abrigo da Luz - Cerâmica.jpeg", w: 1040, h: 1300 },
  { id: 45, title: "Barrigudinho", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "15 × 15 cm", description: "Escultura em cerâmica branca de forma orgânica e delicada.", image: "assets/images/Barrigudinho - Cerâmica.jpeg", w: 1059, h: 1324 },
  { id: 46, title: "Fases da Lua", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "20 × 25 cm", description: "Conjunto de peças em cerâmica branca com texturas lunares.", image: "assets/images/Fases da Lua - Cerâmica.jpeg", w: 1200, h: 1500 },
  { id: 47, title: "Miau", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "15 × 15 cm", description: "Escultura minimalista de gato em cerâmica branca.", image: "assets/images/Miau - Cerâmica.jpeg", w: 1200, h: 1600 },
  { id: 48, title: "Panela de Barro", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "12 × 12 cm", description: "Miniatura de panela com tampa em barro queimado.", image: "assets/images/Panela de Barro - Cerâmica.jpeg", w: 1200, h: 1600 },
  { id: 49, title: "Patas de Gato", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "10 × 10 cm", description: "Trio de medalhões em terracota com marcas de patinhas brancas.", image: "assets/images/Patas de Gato - Ceramica.jpeg", w: 1200, h: 1600 },
  { id: 50, title: "Pingo", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "12 × 15 cm", description: "Pequena escultura de cachorro moldada em terracota.", image: "assets/images/Pingo - Cerâmica.jpeg", w: 1088, h: 1360 },
  { id: 51, title: "Placa Cerâmica Nascer do Sol", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "15 × 22 cm", description: "Placa oval em baixo-relevo com sol nascente e montanhas.", image: "assets/images/Placa Cerâmica Nascer do Sol -  Cerâmica.jpeg", w: 1030, h: 1287 },
  { id: 52, title: "Placa de Cerâmica Coruja", category: "Escultura", year: "2026", technique: "Escultura em cerâmica", dimensions: "15 × 18 cm", description: "Placa suspensa em cerâmica branca com figura de coruja.", image: "assets/images/Placa de Cerâmica Coruja - Cerâmica.jpeg", w: 1075, h: 1344 }
];

// Ordem das obras em cada seção (pelo id).
const sections = {'terra': [43, 38, 39, 41], 'retratos': [30, 27, 28, 29, 40, 42], 'abstrato': [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 31], 'aquarela': [22, 26], 'desenhos': [15, 16, 17, 18, 19], 'acrilica': [37, 34, 35, 36, 32, 33], 'paisagens': [25, 23, 24, 20, 21], 'escultura': [1, 14, 44, 45, 46, 47, 48, 49, 50, 51, 52]};

document.documentElement.classList.add("js");
const byId = new Map(works.map((w) => [w.id, w]));

document.querySelectorAll(".grade").forEach((grid) => {
  grid.innerHTML = sections[grid.dataset.section].map((id, i) => {
    const w = byId.get(id);
    return `<article class="cartao reveal" style="--atraso:${(i % 4) * 0.09}s">
      <button type="button" class="obra" data-id="${w.id}" aria-label="Ver detalhes de ${w.title}">
        <span class="quadro"><img src="${w.image}" width="${w.w}" height="${w.h}" alt="${w.title}" loading="lazy" /></span>
        <span class="legenda">${w.title}<small>${w.technique}</small></span>
      </button></article>`;
  }).join("");
});

const revealer = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("visivel"); revealer.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

// Menu: destaca a seção visível durante a rolagem
const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".menu-botao");
const links = [...menu.querySelectorAll("a")];
const progress = document.querySelector(".progresso");
const heroBg = document.querySelector(".destaque-fundo");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  if (!calm && scrollY < innerHeight) heroBg.style.transform = `translateY(${scrollY * 0.12}px)`;
  let current = null;
  links.forEach((a) => { if (document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * 0.4) current = a; });
  if (max > 0 && scrollY >= max - 2) current = links.at(-1);
  links.forEach((a) => a.classList.toggle("ativo", a === current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) { menu.classList.toggle("aberto", open); menuButton.setAttribute("aria-expanded", String(open)); }
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("aberto")));
links.forEach((a) => a.addEventListener("click", (event) => {
  event.preventDefault();
  setMenu(false);
  document.querySelector(a.hash).scrollIntoView({ block: "start" });
}));

// Detalhes da obra
const dialog = document.querySelector(".lightbox");
const image = dialog.querySelector(".lb-imagem img");
let group = [], position = 0;

function show() {
  const w = byId.get(group[position]);
  image.src = w.image; image.alt = w.title;
  dialog.querySelector("#lb-categoria").textContent = `${w.category} · ${w.year.trim()}`;
  dialog.querySelector("#lb-titulo").textContent = w.title;
  dialog.querySelector("#lb-tecnica").textContent = w.technique;
  dialog.querySelector("#lb-descricao").textContent = w.description;
}
function step(n) { position = (position + n + group.length) % group.length; show(); }

document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".obra, .obra-link");
  if (!trigger) return;
  const id = Number(trigger.dataset.id);
  group = Object.values(sections).find((list) => list.includes(id));
  position = group.indexOf(id);
  show(); dialog.showModal();
});
dialog.querySelectorAll("[data-passo]").forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.passo))));
dialog.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
dialog.querySelector(".lb-fechar").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
