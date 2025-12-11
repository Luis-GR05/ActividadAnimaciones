gsap.registerPlugin(ScrollTrigger);

const tlHero = gsap.timeline({ 
    defaults: { 
        duration: 1, ease: "power2.out" 
    } 
});

tlHero.from(".bloque-texto", {
    y: 50,
    opacity: 0,
    stagger: 0.3
})
    .from(".hero-subtitulo", { 
        y: 20, opacity: 0 
    }, "-=0.5")
    .from(".hero-botones", { 
        scale: 0.8, opacity: 0 
    }, "-=0.5");

// Animación de los títulos de cada sección al hacer scroll
gsap.utils.toArray(".anim-titulo").forEach(titulo => {
    gsap.to(titulo, {
        scrollTrigger: {
            trigger: titulo,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        duration: 1
    });
});

// Animación infinita sin hover (pulso constante)
gsap.to(".btn-infinito", {
    scale: 1.05,
    boxShadow: "0 0 25px rgba(59, 130, 246, 0.8)",
    duration: 0.8,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});


// Las tarjetas impares entran por la izquierda, las pares por la derecha
gsap.utils.toArray(".tarjeta-servicio").forEach((card, i) => {
    //Definimos si la dirección es derecha o izquierda a través del módulo (se podria hacer con un if(i%2 === 0))
    const direccionX = i % 2 === 0 ? -200 : 200;

    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        x: direccionX,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// El footer está opacidad 0 en CSS, lo revelamos al llegar al fondo
gsap.to(".pie-pagina", {
    scrollTrigger: {
        trigger: ".pie-pagina",
        start: "top bottom",
    },
    opacity: 1,
    duration: 4,
    ease: "power2.out"
});

// Dibujo de línea SVG
const linea = document.getElementById('linea-ola');
const longitud = linea.getTotalLength();
gsap.set(linea, { 
    strokeDasharray: longitud, 
    strokeDashoffset: longitud 
});

gsap.to(linea, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom center",
        scrub: 1
    }
});

// Sección Pin
const tlPin = gsap.timeline({
    scrollTrigger: {
        trigger: ".contenedor-pin",
        start: "top top",
        end: "+=1000",
        pin: true,
        scrub: true
    }
});
tlPin.to(".fondo-fijo", { 
    scale: 1.2 
    }, 0)
    .to(".texto-pin", { 
        opacity: 0.5, scale: 0.9 
    }, 0);

// Header Sólido al Scroll
const cabecera = document.getElementById('cabecera-principal');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) cabecera.classList.add('scrolled');
    else cabecera.classList.remove('scrolled');
});