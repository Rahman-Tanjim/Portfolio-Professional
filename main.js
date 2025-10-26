 // ================== Typed.js Effect ==================
var typed = new Typed(".text", {
  strings: ["UI/UX Designer", "Full Stack Developer", "Game/App Developer"],
  typeSpeed: 80,
  backSpeed: 50,
  backDelay: 1200,
  loop: true
});

// ================== Scroll Animation for 'About' Section ==================
window.addEventListener('scroll', function() {
  const aboutSection = document.querySelector('.about');
  const sectionTop = aboutSection.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight * 0.8;

  if (sectionTop < triggerPoint) {
    aboutSection.classList.add('show');
  } else {
    aboutSection.classList.remove('show');
  }
});

// ================== Smooth Scroll for Navigation ==================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth"
      });
    }
  });
});

// ================== Glow Pulse Speed Adjustment ==================
const rings = document.querySelectorAll('.photo-ring, .about-ring');
rings.forEach(ring => {
  ring.style.animationDuration = '3.5s';
});