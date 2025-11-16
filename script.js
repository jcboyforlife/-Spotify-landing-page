// ================= MOBILE MENU TOGGLE =================
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


// ================= SCROLL FADE-IN ANIMATION =================
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  faders.forEach(fader => {
    const fadeTop = fader.getBoundingClientRect().top;
    const screenHeight = window.innerHeight - 100;

    if (fadeTop < screenHeight) {
      fader.classList.add('visible');
    }
  });
});
