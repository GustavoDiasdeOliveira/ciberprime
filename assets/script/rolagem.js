// Seleciona todos os links que possuem hash interno
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // previne o salto instantâneo
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' }); // rolagem suave
            }

            // Fechar menu mobile se estiver aberto
            const mobileNav = document.getElementById('mobileNav');
            if (mobileNav && mobileNav.classList.contains('open')) {
                mobileNav.classList.remove('open');
            }
        });
    });