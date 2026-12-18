/* =========================================================
   MASCARENHAS MATERIAIS PARA CONSTRUÇÃO - SCRIPT PRINCIPAL
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1. MENU MOBILE (TOGGLE)
  --------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');

      const icon = menuToggle.querySelector('i');
      if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        document.body.style.overflow = 'hidden';
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        document.body.style.overflow = '';
      }
    });

    // Fecha o menu ao clicar em um link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        document.body.style.overflow = '';
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', (e) => {
      if (
        nav.classList.contains('active') &&
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        nav.classList.remove('active');
        document.body.style.overflow = '';
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });
  }

  /* ---------------------------------------------------------
     2. HEADER COM SOMBRA AO ROLAR
  --------------------------------------------------------- */
  const header = document.querySelector('.header');

  const handleHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  /* ---------------------------------------------------------
     3. BOTÃO VOLTAR AO TOPO
  --------------------------------------------------------- */
  const btnTopo = document.getElementById('btnTopo');

  const handleBtnTopo = () => {
    if (!btnTopo) return;
    if (window.scrollY > 400) {
      btnTopo.classList.add('show');
    } else {
      btnTopo.classList.remove('show');
    }
  };

  window.addEventListener('scroll', handleBtnTopo);
  handleBtnTopo();

  if (btnTopo) {
    btnTopo.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ---------------------------------------------------------
     4. ANIMAÇÃO REVEAL AO ROLAR (Intersection Observer)
  --------------------------------------------------------- */
  const revealElements = document.querySelectorAll(
    '.section-header, .sobre-text, .sobre-card, .produto-card, ' +
    '.servico-card, .diferencial-card, .contato-card, .contato-form, ' +
    '.privacidade-bloco, .mapa'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback para navegadores antigos
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* ---------------------------------------------------------
     5. SCROLL SUAVE PARA LINKS INTERNOS (fallback)
  --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#' || href.length <= 1) return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------------------------------------------------------
     6. FORMULÁRIO DE CONTATO
  --------------------------------------------------------- */
  const formContato = document.getElementById('formContato');
  const formFeedback = document.getElementById('formFeedback');

  if (formContato) {
    formContato.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      // Validação básica
      if (!nome || !email || !telefone || !mensagem) {
        mostrarFeedback('Por favor, preencha todos os campos.', 'erro');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        mostrarFeedback('Por favor, informe um e-mail válido.', 'erro');
        return;
      }

      // Simulação de envio (aqui você pode integrar com um backend/API)
      const btnSubmit = formContato.querySelector('button[type="submit"]');
      const textoOriginal = btnSubmit.innerHTML;
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

      setTimeout(() => {
        mostrarFeedback(
          `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`,
          'sucesso'
        );
        formContato.reset();

        btnSubmit.disabled = false;
        btnSubmit.innerHTML = textoOriginal;
      }, 1200);
    });
  }

  function mostrarFeedback(texto, tipo) {
    if (!formFeedback) return;
    formFeedback.textContent = texto;
    formFeedback.className = 'form-feedback show ' + tipo;

    // Esconde o feedback após alguns segundos
    clearTimeout(formFeedback._timer);
    formFeedback._timer = setTimeout(() => {
      formFeedback.classList.remove('show');
    }, 6000);
  }

  /* ---------------------------------------------------------
     7. MÁSCARA DE TELEFONE SIMPLES
  --------------------------------------------------------- */
  const inputTelefone = document.getElementById('telefone');

  if (inputTelefone) {
    inputTelefone.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
      } else if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
      } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
      } else if (value.length > 0) {
        value = value.replace(/^(\d{0,2})$/, '($1');
      }

      e.target.value = value;
    });
  }

  /* ---------------------------------------------------------
     8. LINK ATIVO NO MENU CONFORME SEÇÃO VISÍVEL
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');

  const handleActiveLink = () => {
    const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 40;

    let currentSection = '';

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleActiveLink);
  handleActiveLink();

  /* ---------------------------------------------------------
     9. ANO ATUAL NO FOOTER
  --------------------------------------------------------- */
  const footerAno = document.querySelector('.footer-bottom p');
  if (footerAno) {
    const anoAtual = new Date().getFullYear();
    footerAno.innerHTML = footerAno.innerHTML.replace(/2025/, anoAtual);
  }

  /* ---------------------------------------------------------
     10. LOG DE BOAS-VINDAS (apenas console)
  --------------------------------------------------------- */
  console.log(
    '%cMascarenhas Materiais Para Construção',
    'color: #ff6b00; font-size: 16px; font-weight: bold;'
  );
  console.log(
    '%cCNPJ: 02.371.985/0001-97 | Desde 1998',
    'color: #0d47a1; font-size: 12px;'
  );

});
