// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

// Passos:
// 1. MENU QUE SOME AO ROLAR
//    - achar o menu no HTML
//    - escutar o evento de rolagem da janela
//    - se a página desceu mais de 50px, adicionar a classe "menu-rolado"
//    - se voltou pro topo, remover a classe

// 2. BLOCOS QUE APARECEM
//    - achar todos os elementos com a classe "aparecer"
//    - avisar quando cada um entrar na tela
//    - ao entrar, adicionar a classe "visivel"

// 3. VÍDEO QUE ANDA COM O SCROLL
//    - achar o vídeo da capa
//    - prender a capa na tela enquanto a pessoa rola
//    - sumir com o conteúdo da capa e revelar o vídeo
//    - avançar o tempo do vídeo conforme o scroll// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.


// Passos:
// 1. MENU QUE SOME AO ROLAR
//    - achar o menu no HTML

const menu = document.getElementById('menu');

//    - achar todos os elementos com a classe "aparecer"
const blocos = document.querySelectorAll('.aparecer');

//  - achar o vídeo da capa
//    - escutar o evento de rolagem da janela
window.addEventListener('scroll',function() {

console.log('window.scrollY',window.scrollY);

//    - se a página desceu mais de 50px, adicionar a classe "menu-rolado"
if(window.scrollY > 50) {
    menu.classList.add('menu-rolado');
} else{
    //    - se voltou pro topo, remover a classe
    menu.classList.remove('menu-rolado');
}   
})

// 2. BLOCOS QUE APARECEM

//    - avisar quando cada um entrar na tela
const observador = new IntersectionObserver(function(entradas){
    console.log('alguma coisa cruzou a tela');

    entradas.forEach(function(entrada){
        if(entrada.isIntersecting){//    - ao entrar, adicionar a classe "visivel"
            entrada.target.classList.add('visivel');
        } 
        })
});

blocos.forEach(function(bloco){
    observador.observe(bloco);
})

// 3. VÍDEO QUE ANDA COM O SCROLL
//    - prender a capa na tela enquanto a pessoa rola
//    - sumir com o conteúdo da capa e revelar o vídeo
//    - avançar o tempo do vídeo conforme o scroll// OBJETIVO: dar comportamento ao site do GTA VI com JavaScript.

gsap.registerPlugin(ScrollTrigger);

const video = document.querySelector(".capa-video");

function animarCapa() {
  const linhaDoTempo = gsap.timeline({
    scrollTrigger: {
      trigger: ".capa",
      start: "top top",
      end: "+=2500",
      scrub: 1,
      pin: true
    }
  });

  linhaDoTempo.to(".capa-conteudo, .capa-barra, .capa-seta", {
    opacity: 0,
    scale: 0.6,
    duration: 0.1
  }, 0);

  linhaDoTempo.to(video, { opacity: 1, duration: 0.8 }, 0);

  linhaDoTempo.to(video, {
    currentTime: video.duration,
    duration: 1,
    ease: "none"
  }, 0);
}

// se o navegador já leu o vídeo, roda agora. se não, espera ele ler.
if (video.readyState >= 1) {
  animarCapa();
} else {
  video.addEventListener("loadedmetadata", animarCapa);
}

// Nota: os estilos CSS da .capa-video e .capa-conteudo foram retirados deste arquivo
// e devem ser colocados no arquivo CSS (ex: css/styles.css) para evitar erros de sintaxe.



ScrollTrigger.clearScrollMemory("manual");
window.scrollTo(0, 0);