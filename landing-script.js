// Countdown Timer
function startCountdown() {
    const countdownDate = new Date().getTime() + (24 * 60 * 60 * 1000); // 24 horas
    
    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').innerHTML = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerHTML = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerHTML = seconds.toString().padStart(2, '0');
        
        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('countdown').innerHTML = "OFERTA EXPIRADA";
        }
    }, 1000);
}

// Redirect para checkout da Hotmart
function redirectToCheckout( ) {
    // Tracking do Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'InitiateCheckout', {
            value: 37.00,
            currency: 'BRL'
        });
    }
    
    // URL do checkout da Hotmart (substitua pela sua URL real)
    window.open('https://pay.hotmart.com/SEU_PRODUTO_ID', '_blank');
}

// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    startCountdown();
    
    // Tracking de scroll
    let scrolled25 = false, scrolled50 = false, scrolled75 = false;
    
    window.addEventListener('scroll', function() {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        
        if (scrollPercent >= 25 && !scrolled25) {
            scrolled25 = true;
            if (typeof fbq !== 'undefined') {
                fbq('trackCustom', 'ScrolledTo25Percent');
            }
        }
        
        if (scrollPercent >= 50 && !scrolled50) {
            scrolled50 = true;
            if (typeof fbq !== 'undefined') {
                fbq('trackCustom', 'ScrolledTo50Percent');
            }
        }
        
        if (scrollPercent >= 75 && !scrolled75) {
            scrolled75 = true;
            if (typeof fbq !== 'undefined') {
                fbq('trackCustom', 'ScrolledTo75Percent');
            }
        }
    });
});