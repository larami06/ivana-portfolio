// Edite este array para incluir suas obras. O campo `image` é relativo ao index.html.
const works = [
  { id: 1, title: "A Origem", category: "Escultura", year: "2026  ", technique: "Escultura", dimensions: "80 × 100 cm", description: "Estudo de forma, matéria e presença.", image: "assets/images/A-Origem-Escultura.jpeg", ratio: "4 / 5" },
  { id: 2, title: "Dança Tropical", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Investigação abstrata sobre cor e gesto.", image: "assets/images/Abstrato-1-Oleo.jpeg", ratio: "4 / 5" },
  { id: 3, title: "Manuscrito da Névoa Azul", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Composição abstrata em camadas de cor.", image: "assets/images/Abstrato-2-Acrilico.jpeg", ratio: "4 / 5" },
  { id: 4, title: "Geometria do Entardecer", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Pesquisa de ritmo e matéria na pintura.", image: "assets/images/Abstrato-2-Oleo.jpeg", ratio: "4 / 5" },
  { id: 5, title: "O Fluindo das Horas", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Formas e contrastes em uma composição aberta.", image: "assets/images/Abstrato-3-Acrilico.jpeg", ratio: "4 / 5" },
  { id: 6, title: "Eclipse em Tons Terrosos", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Camadas densas e gestos em suspensão.", image: "assets/images/Abstrato-3-Oleo.jpeg", ratio: "4 / 5" },
  { id: 7, title: "Ângulos da Penumbra", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Exploração de textura e profundidade.", image: "assets/images/Abstrato-4-Oleo.jpeg", ratio: "4 / 5" },
  { id: 8, title: "Sol de Meia-Noite Sobre o Deserto", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Estudo de luz e relações cromáticas.", image: "assets/images/Abstrato-5-Oleo.jpeg", ratio: "4 / 5" },
  { id: 9, title: "Quebra-Cabeça da Terra", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Gestos livres em uma paisagem interior.", image: "assets/images/Abstrato-6-Oleo.jpeg", ratio: "4 / 5" },
  { id: 10, title: "Sinfonia em Magma e Vinho", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Pesquisa visual sobre equilíbrio e tensão.", image: "assets/images/Abstrato-7-Oleo.jpeg", ratio: "4 / 5" },
  { id: 11, title: "Fogo Cruzado do Concretismo", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Matéria pictórica e formas em transformação.", image: "assets/images/Abstrato-8-Oleo.jpeg", ratio: "4 / 5" },
  { id: 12, title: "Sincronia dos Ciclos", category: "Tinta a Óleo", year: "2025", technique: "Tinta a óleo sobre tela", dimensions: "80 × 100 cm", description: "Variação abstrata sobre silêncio e cor.", image: "assets/images/Abstrato-9-Oleo.jpeg", ratio: "4 / 5" },
  { id: 13, title: "Jardim de Confetes no Vento", category: "Tinta Acrílica", year: "2025", technique: "Tinta acrílica sobre tela", dimensions: "80 × 100 cm", description: "Composição de cores e transparências.", image: "assets/images/Abstrato-Acrilico.jpeg", ratio: "4 / 5" },
  { id: 14, title: "Boca", category: "Escultura", year: "2026", technique: "Escultura", dimensions: "80 × 100 cm", description: "Estudo escultórico de forma e expressão.", image: "assets/images/Boca-Escultura.jpeg", ratio: "4 / 5" },
  { id: 15, title: "O Olhar de Billie", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Desenho de observação entre sombra e gesto.", image: "assets/images/Desenho-Grafite.jpeg", ratio: "5 / 4" },
  { id: 16, title: "Dourado da alma", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Pesquisa de linha, volume e silêncio.", image: "assets/images/Desenho-Grafite-2.jpeg", ratio: "5 / 4" },
  { id: 17, title: "Girassol entre Confusão", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Estudo de figura e presença.", image: "assets/images/Desenho-Grafite-3.jpeg", ratio: "5 / 4" },
  { id: 18, title: "Cabelos ao Vento Oriental", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Uma pausa entre figura, sombra e gesto.", image: "assets/images/Desenho-Grafite-4.jpeg", ratio: "5 / 4" },
  { id: 19, title: "Entre os Dedos, o Amor", category: "Desenho", year: "2026", technique: "Grafite sobre papel", dimensions: "50 × 70 cm", description: "Variação sobre luz e contorno.", image: "assets/images/Desenho-Grafite-5.jpeg", ratio: "5 / 4" },
  { id: 20, title: "A Maçã, a Pera e a Obscuridade", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "60 × 80 cm", description: "Objetos cotidianos tratados como paisagem.", image: "assets/images/Natureza-Morta-2-Oleo.jpeg", ratio: "4 / 3" },
  { id: 21, title: "Diálogo Silencioso com Cerâmica", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "60 × 80 cm", description: "Estudo de luz sobre formas silenciosas.", image: "assets/images/Natureza-Morta-Oleo.jpeg", ratio: "4 / 3" },
  { id: 22, title: "Campos de Ouro e Algodão", category: "Aquarela", year: "2026", technique: "Aquarela sobre papel", dimensions: "30 × 42 cm", description: "Camadas transparentes de uma paisagem imaginada.", image: "assets/images/Paisagem-2-Aquarela.jpeg", ratio: "4 / 5" },
  { id: 23, title: "Silhueta da Palmeira ao Crepúsculo", category: "Guache", year: "2026", technique: "Guache sobre papel", dimensions: "30 × 42 cm", description: "Paisagem construída por massas de cor.", image: "assets/images/Paisagem-2-Guache.jpeg", ratio: "4 / 5" },
  { id: 24, title: "Céu Violeta Sobre as Águas", category: "Guache", year: "2026", technique: "Guache sobre papel", dimensions: "30 × 42 cm", description: "Uma paisagem entre memória e invenção.", image: "assets/images/Paisagem-3-Guache.jpeg", ratio: "4 / 5" },
  { id: 25, title: "A Cerejeira e a Lua Cheia", category: "Guache", year: "2026", technique: "Acrílico e guache sobre tela", dimensions: "60 × 80 cm", description: "Encontro entre opacidade, gesto e paisagem.", image: "assets/images/Paisagem-Acrilico-Guache.jpeg", ratio: "4 / 3" },
  { id: 26, title: "A Brisa da Manhã", category: "Aquarela", year: "2026", technique: "Aquarela sobre papel", dimensions: "30 × 42 cm", description: "Uma paisagem conduzida por transparências.", image: "assets/images/Paisagem-Aquarela.jpeg", ratio: "4 / 5" },
  { id: 27, title: "Calmaria em Luz Amarelada", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Retrato de presença e delicadeza.", image: "assets/images/Retrato-Oleo-2.jpeg", ratio: "4 / 5" },
  { id: 28, title: "Olhar em Verde Xadrez", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Investigação de expressão e luz.", image: "assets/images/Retrato-Oleo-3.jpeg", ratio: "4 / 5" },
  { id: 29, title: "Indigo: Estado de Alma", category: "Guache", year: "2026", technique: "Óleo e guache sobre papel", dimensions: "50 × 70 cm", description: "Retrato construído entre matéria e transparência.", image: "assets/images/Retrato-Oleo-Guache.jpeg", ratio: "4 / 5" },
  { id: 30, title: "O Jovem da Jaqueta Preta", category: "Tinta a Óleo", year: "2026", technique: "Tinta a óleo sobre tela", dimensions: "50 × 70 cm", description: "Estudo de figura, cor e intimidade.", image: "assets/images/Retrato-Oleo.jpeg", ratio: "5 / 5" },
  { id: 31, title: "Trilogia de Formas e Luz", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Sequencia-3-Acrilico.jpeg", ratio: "4 / 3" },
  { id: 32, title: "O Voo do Olhar", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Guache-1.jpeg", ratio: "4 / 3" },
  { id: 33, title: "O Relicário do Coração Atento", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Guache-2.jpeg", ratio: "5 / 4" },
  { id: 34, title: "Serenidade à Beira-Mar", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/praia.jpeg", ratio: "4 / 3" },
  { id: 35, title: "Quando o Chão Sustenta", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Quando-o-chao-sustenta.jpeg", ratio: "5 / 5" },
  { id: 36, title: "Corpo Feminino Fragmentado", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Ruptura-Acrilica.jpeg", ratio: "4 / 3" },
  { id: 37, title: "Valsa da Primavera", category: "Tinta Acrílica", year: "2026", technique: "Tinta acrílica sobre tela", dimensions: "60 × 80 cm", description: "Variações de cor em uma sequência de gestos.", image: "assets/images/Flores-Acrilica.jpeg", ratio: "5 / 3" }
  
];

const gallery = document.querySelector("#gallery");
const count = document.querySelector("#results-count");
const navLinks = document.querySelectorAll(".nav-link");
const views = document.querySelectorAll(".view");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const dialog = document.querySelector("#lightbox");

function renderWorks(filter = "Todos") {
  const visibleWorks = filter === "Todos" ? works : works.filter((work) => work.category === filter);
  document.querySelector("#gallery-title").textContent = filter === "Todos" ? "Todas as Obras" : filter;
  count.textContent = `${visibleWorks.length} ${visibleWorks.length === 1 ? "obra" : "obras"}`;
  gallery.innerHTML = visibleWorks.map((work, index) => `
    <button class="artwork" type="button" data-id="${work.id}" style="animation-delay:${index * 45}ms" aria-label="Ampliar ${work.title}">
      <div class="artwork-image" data-fallback="Adicione ${work.image.split("/").pop()} em assets/images">
        <img src="${work.image}" alt="${work.title}" loading="lazy" />
      </div>
      <span class="artwork-info"><span class="artwork-title">${work.title}</span><span>${work.year}</span></span>
    </button>`).join("");
  gallery.querySelectorAll("img").forEach((image) => image.addEventListener("error", () => image.classList.add("image-missing")));
}

function showView(viewName) {
  const viewIds = { gallery: "obras", about: "sobre", contact: "contato" };
  views.forEach((view) => { const visible = view.id === viewIds[viewName]; view.hidden = !visible; view.classList.toggle("is-visible", visible); });
  if (viewName !== "gallery") document.querySelector(`#${viewName === "about" ? "sobre" : "contato"}`).scrollIntoView({ behavior: "smooth", block: "start" });
}

navLinks.forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  navLinks.forEach((item) => item.classList.remove("is-active")); link.classList.add("is-active");
  const view = link.dataset.view; showView(view);
  if (view === "gallery") { renderWorks(link.dataset.filter); document.querySelector("#obras").scrollIntoView({ behavior: "smooth", block: "start" }); }
  nav.classList.remove("is-open"); menuToggle.setAttribute("aria-expanded", "false");
}));

menuToggle.addEventListener("click", () => { const open = nav.classList.toggle("is-open"); menuToggle.setAttribute("aria-expanded", String(open)); });
gallery.addEventListener("click", (event) => { const card = event.target.closest(".artwork"); if (!card) return; const work = works.find((item) => item.id === Number(card.dataset.id)); openLightbox(work); });

function openLightbox(work) { const image = document.querySelector("#lightbox-image"); image.src = work.image; image.alt = work.title; document.querySelector("#lightbox-title").textContent = work.title; document.querySelector("#lightbox-category").textContent = `${work.category} · ${work.year}`; document.querySelector("#lightbox-technique").textContent = `${work.technique}, ${work.year}`; document.querySelector("#lightbox-description").textContent = work.description; dialog.showModal(); }
document.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });

renderWorks();
