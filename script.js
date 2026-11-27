// Serlex — interações do site

// ===== CONFIGURAÇÃO: troque aqui quando tiver os dados reais =====
const CONFIG = {
  // Link do formulário de aplicação para MENTORES (ex.: Google Forms)
  formMentor: '',
  // Link do formulário de aplicação para EMPRESÁRIOS
  formEmpresario: '',
  // WhatsApp Business da agência, só números com DDI e DDD (ex.: '5521999990000')
  whatsapp: '',
  // Prints dos perfis dos mentores (arquivos dentro de img/)
  perfis: ['ref-1.jpg', 'ref-2.jpg', 'ref-3.jpg', 'ref-4.jpg', 'ref-6.jpg', 'ref-10.jpg', 'ref-11.jpg'],
  // Logos das empresas (arquivos dentro de img/)
  logos: ['ref-5.jpg', 'ref-7.jpg', 'ref-8.jpg', 'ref-9.jpg', 'ref-12.jpg', 'ref-13.jpg', 'ref-14.jpg'],
  // Foto do fundador (arquivo dentro de img/), ex.: 'fundador.jpg'
  fotoFundador: '',
};
// ================================================================

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Topo muda ao rolar
const topo = $('[data-topo]');
const aoRolar = () => topo.classList.toggle('rolou', scrollY > 30);
addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// Cases: prints dos mentores e logos das empresas
const vazio = (texto, n) => Array.from({ length: n }, () => `<div class="logo"><span class="vazio">${texto}</span></div>`).join('');

const renderCases = () => {
  const elPerfis = $('[data-perfis]');
  const elLogos = $('[data-logos]');

  if (elPerfis) {
    const cards = CONFIG.perfis
      .map((f, i) => `<figure class="perfil"><img src="img/${f}" alt="Perfil de mentor ${i + 1} que passou pela Serlex" loading="eager"></figure>`)
      .join('');
    // Duplica os cards para criar um loop contínuo infinito
    elPerfis.innerHTML = CONFIG.perfis.length ? cards + cards : vazio('Print do perfil', 4);
  }

  if (elLogos) {
    elLogos.innerHTML = CONFIG.logos.length
      ? CONFIG.logos.map((f, i) => `<div class="logo revelar"><img src="img/${f}" alt="Logo de empresa cliente ${i + 1}" loading="lazy"></div>`).join('')
      : vazio('Logo', 5);
  }
};
renderCases();

// Rolagem automática contínua do carrossel de mentores (pausa ao passar o mouse ou tocar)
const containerPerfis = $('[data-perfis]');
if (containerPerfis && CONFIG.perfis.length) {
  let pausado = false;
  let ultimoTempo = null;
  const velocidadePxPorSeg = 52;

  containerPerfis.addEventListener('mouseenter', () => { pausado = true; });
  containerPerfis.addEventListener('mouseleave', () => { pausado = false; ultimoTempo = null; });
  containerPerfis.addEventListener('touchstart', () => { pausado = true; }, { passive: true });
  containerPerfis.addEventListener('touchend', () => { pausado = false; ultimoTempo = null; }, { passive: true });

  const animarCarrossel = (agora) => {
    if (!pausado && ultimoTempo !== null) {
      const dt = Math.min((agora - ultimoTempo) / 1000, 0.1);
      containerPerfis.scrollLeft += velocidadePxPorSeg * dt;
      const metade = containerPerfis.scrollWidth / 2;
      if (metade > 0 && containerPerfis.scrollLeft >= metade) {
        containerPerfis.scrollLeft -= metade;
      }
    }
    ultimoTempo = agora;
    requestAnimationFrame(animarCarrossel);
  };
  requestAnimationFrame(animarCarrossel);
}

// Foto do fundador
if (CONFIG.fotoFundador) {
  $('.fundador-foto').innerHTML = `<img src="img/${CONFIG.fotoFundador}" alt="Fundador da Serlex">`;
}

// Botões de aplicação (mentor / empresário)
$$('[data-form]').forEach((b) => {
  const url = b.dataset.form === 'mentor' ? CONFIG.formMentor : CONFIG.formEmpresario;
  if (url) {
    b.href = url;
    b.target = '_blank';
    b.rel = 'noopener';
  } else {
    b.addEventListener('click', (e) => {
      e.preventDefault();
      alert('O formulário de aplicação ainda vai ser conectado aqui.');
    });
  }
});

// WhatsApp
const zap = $('[data-whatsapp]');
if (CONFIG.whatsapp) {
  zap.href = `https://wa.me/${CONFIG.whatsapp}`;
  zap.target = '_blank';
  zap.rel = 'noopener';
}

// Revelar ao rolar
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('visto');
      observador.unobserve(en.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px 50px 0px' });

const ativarRevelar = () => {
  $$('.revelar').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
    observador.observe(el);
  });
};
ativarRevelar();
