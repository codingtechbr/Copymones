document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }

    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.style.padding = '10px 0';
    } else {
      header.style.padding = '20px 0';
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll('[data-animate]');
  animateElements.forEach(el => observer.observe(el));

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const message = document.getElementById('message').value;

      if (name && email && phone && message) {
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #00d4ff, #ff006e);
          color: white;
          padding: 30px 50px;
          border-radius: 20px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
          z-index: 10000;
          text-align: center;
          font-size: 18px;
          font-weight: 600;
          animation: fadeIn 0.5s ease-out;
        `;
        successMessage.innerHTML = `
          <div style="font-size: 50px; margin-bottom: 15px;">✓</div>
          <div>Mensagem enviada com sucesso!</div>
          <div style="font-size: 14px; margin-top: 10px; opacity: 0.9;">Entraremos em contato em breve.</div>
        `;

        document.body.appendChild(successMessage);

        setTimeout(() => {
          successMessage.style.animation = 'fadeOut 0.5s ease-out';
          setTimeout(() => {
            document.body.removeChild(successMessage);
          }, 500);
        }, 3000);

        contactForm.reset();
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('active')) {
        nav.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  });

  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach((card, index) => {
    setTimeout(() => {
      card.style.animationDelay = `${index * 0.1}s`;
    }, 100);
  });
});