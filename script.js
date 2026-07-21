// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Loading Animation & Hero Intro
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    // Fade out loader
    tl.to('.loader', {
        opacity: 0,
        duration: 1,
        delay: 0.5,
        onComplete: () => {
            document.querySelector('.loader').style.display = 'none';
        }
    })
    // Open Museum Doors
    .to('.door-left', {
        x: '-100%',
        duration: 2,
        ease: 'power3.inOut'
    }, "-=0.2")
    .to('.door-right', {
        x: '100%',
        duration: 2,
        ease: 'power3.inOut'
    }, "<")
    // Fade in Hero Content
    .to('.hero-content', {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: 'back.out(1.7)'
    }, "-=1");
});

// Section 1: Exhibit Cards Animation
gsap.utils.toArray('.exhibit-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: "power2.out"
    });
});

// Section 2: Animated Counters
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: counter,
        start: "top 80%",
        onEnter: () => {
            const target = +counter.getAttribute('data-target');
            gsap.to(counter, {
                innerHTML: target,
                duration: 2.5,
                snap: { innerHTML: 1 },
                ease: "power1.out",
                onUpdate: function() {
                    if (target === 1000000) {
                        counter.innerHTML = Math.round(this.targets()[0].innerHTML).toLocaleString() + "+";
                    } else if (target === 404) {
                        if(this.progress() === 1) counter.innerHTML = "Error 404: Not Found";
                    }
                }
            });
        },
        once: true
    });
});

// World Cup Appearances Counters
const wcCounters = document.querySelectorAll('.wc-counter');
wcCounters.forEach(counter => {
    ScrollTrigger.create({
        trigger: counter,
        start: "top 85%",
        onEnter: () => {
            const target = +counter.getAttribute('data-target');
            gsap.to(counter, {
                innerHTML: target,
                duration: 2.0,
                snap: { innerHTML: 1 },
                ease: "power2.out"
            });
        },
        once: true
    });
});

// Roadmap Animation
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });
});

// Section 3: Messi Trophy Room Confetti
ScrollTrigger.create({
    trigger: "#messi-trophy-room",
    start: "top 50%",
    onEnter: () => {
        // Trigger confetti
        var duration = 3000;
        var end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#d4af37', '#fff', '#4cc9f0']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#d4af37', '#fff', '#4cc9f0']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});

// Trophy Cards Animation
gsap.utils.toArray('.trophy-card').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: '#messi-trophy-room',
            start: "top 70%"
        },
        y: 50,
        opacity: 0,
        scale: 0.8,
        duration: 1,
        delay: i * 0.3,
        ease: "back.out(1.5)"
    });
});

// Split Screen Animation
gsap.from('.ronaldo-side', {
    scrollTrigger: {
        trigger: '.split-screen',
        start: "top 80%"
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

gsap.from('.messi-side', {
    scrollTrigger: {
        trigger: '.split-screen',
        start: "top 80%"
    },
    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

// Ending highlight animation
gsap.from('.ending-highlight', {
    scrollTrigger: {
        trigger: '#ending',
        start: "top 60%"
    },
    scale: 0.5,
    opacity: 0,
    duration: 1.5,
    ease: "elastic.out(1, 0.3)"
});
