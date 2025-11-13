
function waitForLibraries() {
  return new Promise((resolve) => {
    const checkLibraries = setInterval(() => {
      if (typeof gsap !== 'undefined' && 
          typeof ScrollTrigger !== 'undefined' && 
          typeof LocomotiveScroll !== 'undefined' && 
          typeof Swiper !== 'undefined') {
        clearInterval(checkLibraries);
        resolve();
      }
    }, 100);
  });
}


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 900;


window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.loading-screen').classList.add('hide');
  }, 1500);
});


if (!isMobile && !prefersReducedMotion) {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    }, 100);
  });

  document.querySelectorAll('a, button, .tile, .hero-img').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      follower.style.transform = 'scale(1.5)';
      cursor.style.borderColor = 'var(--gold)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      follower.style.transform = 'scale(1)';
      cursor.style.borderColor = 'var(--gold)';
    });
  });
}

function createParticles() {
  const container = document.getElementById('particles');
  const particleCount = isMobile ? 15 : 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.width = Math.random() * 60 + 20 + 'px';
    particle.style.height = particle.style.width;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.animationDuration = Math.random() * 10 + 15 + 's';
    container.appendChild(particle);
  }
}
createParticles();


document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
});


function initScroller() {
  gsap.registerPlugin(ScrollTrigger);

  const loco = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true,
    multiplier: 0.85,
    smartphone: { smooth: true },
    tablet: { smooth: true }
  });

  loco.on('scroll', ScrollTrigger.update);

  ScrollTrigger.scrollerProxy('#main', {
    scrollTop(value) {
      return arguments.length ? loco.scrollTo(value, 0, 0) : loco.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.querySelector('#main').style.transform ? 'transform' : 'fixed'
  });

  ScrollTrigger.addEventListener('refresh', () => loco.update());
  ScrollTrigger.refresh();

  return loco;
}

let loco = null;
if (!prefersReducedMotion) {
  loco = initScroller();
} else {
  gsap.registerPlugin(ScrollTrigger);
}


// function wrapWords(selector) {
//   document.querySelectorAll(selector).forEach(el => {
//     const words = el.textContent.trim().split(/\s+/);
//     el.innerHTML = words.map(w => <span class="reveal-word"><span>${w}</span></span>).join(' ');
//   });
// }


function heroEntrance() {
  if (prefersReducedMotion) return;
  wrapWords('.reveal-title');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });


  tl.from('.hero-left .reveal-word span', { 
    x: -60, 
    opacity: 0, 
    duration: 0.9, 
    stagger: 0.04,
    rotationX: -90,
    transformOrigin: 'bottom'
  });


  tl.from('.hero-left .lead', { 
    x: 40, 
    opacity: 0, 
    duration: 0.8 
  }, '-=0.6');

  // Buttons pop in
  tl.from('.hero-ctas .btn', { 
    y: 20, 
    opacity: 0, 
    duration: 0.6, 
    stagger: 0.08,
    scale: 0.8
  }, '-=0.5');

  tl.from('.hero-img', {
    x: (i) => i % 2 === 0 ? -120 : 120,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: 'power4.out',
    rotationY: 30,
    scale: 0.8
  }, '-=0.9');

  tl.from('.meta-pill', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    scale: 0.9
  }, '-=0.5');
}


function sectionReveals() {
  if (prefersReducedMotion) return;

  wrapWords('.section .section-title, .section .reveal-title, .section h2, .section h3');

  const sections = gsap.utils.toArray('.section');
  sections.forEach((sec, idx) => {
    const fromX = idx % 2 === 0 ? -80 : 80;
    const items = sec.querySelectorAll('.reveal-word span, .tile, .card, .gallery img, .about-media, .brand-row img, .swiper');
    if (!items.length) return;

    gsap.from(items, {
      scrollTrigger: {
        trigger: sec,
        scroller: '#main',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      x: (i) => (i % 2 === 0 ? fromX : fromX * 0.5),
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.06,
      ease: 'power4.out',
      rotationY: 15,
      scale: 0.9
    });
  });
}

function bgTextParallax() {
  if (prefersReducedMotion) return;
  gsap.utils.toArray('.bg-text').forEach((bg, i) => {
    gsap.to(bg, {
      xPercent: i % 2 === 0 ? 18 : -18,
      rotation: i % 2 === 0 ? 5 : -5,
      ease: 'none',
      scrollTrigger: {
        trigger: bg.parentElement,
        scroller: '#main',
        scrub: 1,
        start: 'top bottom',
        end: 'bottom top'
      }
    });
  });
}


function galleryAnimation() {
  if (prefersReducedMotion) return;
  gsap.from('.gallery img', {
    scrollTrigger: {
      trigger: '.gallery',
      scroller: '#main',
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    x: (i) => i % 2 === 0 ? -100 : 100,
    y: 60,
    opacity: 0,
    duration: 1.2,
    stagger: 0.14,
    ease: 'power4.out',
    scale: 0.8,
    rotation: (i) => i % 2 === 0 ? -10 : 10
  });
}


function initTilt() {
  if (prefersReducedMotion) return;
  document.querySelectorAll('[data-tilt]').forEach(node => {
    node.style.transformStyle = 'preserve-3d';
    node.addEventListener('mousemove', (e) => {
      const r = node.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = -(py - 0.5) * 8;
      const ry = (px - 0.5) * 8;
      gsap.to(node, { 
        rotationX: rx, 
        rotationY: ry, 
        scale: 1.05, 
        duration: 0.45, 
        ease: 'power3.out',
        transformPerspective: 1000
      });
    });
    node.addEventListener('mouseleave', () => {
      gsap.to(node, { 
        rotationX: 0, 
        rotationY: 0, 
        scale: 1, 
        duration: 0.5, 
        ease: 'power3.out' 
      });
    });
  });
}


function initSwiper() {
  const s = new Swiper('.swiper', {
    loop: true,
    autoplay: { delay: 4200, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    slidesPerView: 1,
    spaceBetween: 20,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    breakpoints: { 
      900: { 
        slidesPerView: 2, 
        spaceBetween: 30, 
        effect: 'slide' 
      } 
    }
  });

  if (!prefersReducedMotion) {
    gsap.from('.swiper', {
      scrollTrigger: {
        trigger: '.swiper',
        scroller: '#main',
        start: 'top 85%'
      },
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scale: 0.95
    });
  }
}


function initImageHover() {
  const imgs = document.querySelectorAll('.hero-img, .gallery img, .tile img, .about-media img');
  imgs.forEach(img => {
    img.addEventListener('mouseenter', () => {
      if (prefersReducedMotion) return;
      gsap.to(img, { 
        scale: 1.1, 
        boxShadow: '0 35px 70px rgba(12,28,34,0.2)', 
        duration: 0.45, 
        ease: 'power3.out',
        filter: 'brightness(1.15) saturate(1.2)'
      });
    });
    img.addEventListener('mouseleave', () => {
      if (prefersReducedMotion) return;
      gsap.to(img, { 
        scale: 1, 
        boxShadow: '0 18px 40px rgba(8,20,30,0.06)', 
        duration: 0.45, 
        ease: 'power3.out',
        filter: 'brightness(1) saturate(1)'
      });
    });
  });
}


function navToggle() {
  const menuBtn = document.getElementById('menu');
  let open = false;
  if (!menuBtn) return;
  
  menuBtn.addEventListener('click', () => {
    open = !open;
    menuBtn.setAttribute('aria-expanded', open);
    
   
    gsap.to('#line1', { 
      rotate: open ? 45 : 0, 
      y: open ? 9 : 0, 
      duration: 0.28 
    });
    gsap.to('#line2', { 
      opacity: open ? 0 : 1, 
      duration: 0.2 
    });
    gsap.to('#line3', { 
      rotate: open ? -45 : 0, 
      y: open ? -9 : 0, 
      duration: 0.28 
    });


    const navItems = document.getElementById('nav-items');
    if (window.innerWidth < 900 && navItems) {
      if (open) {
        gsap.fromTo(navItems, 
          { autoAlpha: 0, y: -10 }, 
          { autoAlpha: 1, y: 0, duration: 0.28, display: 'flex' }
        );
      } else {
        gsap.to(navItems, { 
          autoAlpha: 0, 
          y: -10, 
          duration: 0.24, 
          display: 'none' 
        });
      }
    }
  });
}


function smoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#' || !href) return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target && loco) {
        loco.scrollTo(target, {
          duration: 1000,
          easing: [0.25, 0.0, 0.35, 1.0]
        });
      } else if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}


function parallaxElements() {
  if (prefersReducedMotion) return;
  

  gsap.utils.toArray('.hero-img').forEach((img, i) => {
    gsap.to(img, {
      yPercent: (i + 1) * 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        scroller: '#main',
        scrub: 1,
        start: 'top top',
        end: 'bottom top'
      }
    });
  });
}


function addRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.width = '0';
      ripple.style.height = '0';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255,255,255,0.5)';
      ripple.style.pointerEvents = 'none';
      
      this.appendChild(ripple);
      
      gsap.to(ripple, {
        width: 300,
        height: 300,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      });
    });
  });
}


function navScrollEffect() {
  if (prefersReducedMotion) return;
  
  const nav = document.getElementById('nav');
  let lastScroll = 0;
  
  if (loco) {
    loco.on('scroll', (args) => {
      const currentScroll = args.scroll.y;
      
      if (currentScroll > 100) {
        nav.style.top = currentScroll > lastScroll ? '-100px' : '18px';
      } else {
        nav.style.top = '18px';
      }
      
      lastScroll = currentScroll;
    });
  }
}


function destroyOnUnload() {
  window.addEventListener('beforeunload', () => {
    try { 
      ScrollTrigger.getAll().forEach(t => t.kill()); 
    } catch (e) {
      console.log('ScrollTrigger cleanup error:', e);
    }
    try { 
      if (loco) loco.destroy(); 
    } catch (e) {
      console.log('Locomotive cleanup error:', e);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Adil Qadri Website Loaded!');
  
 
  heroEntrance();
  sectionReveals();
  bgTextParallax();
  galleryAnimation();
  initTilt();
  initSwiper();
  initImageHover();
  navToggle();
  smoothScrollLinks();
  parallaxElements();
  addRippleEffect();
  navScrollEffect();
  destroyOnUnload();
  
  console.log('✨ All animations initialized successfully!');
});