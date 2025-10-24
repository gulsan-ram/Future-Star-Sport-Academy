document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll('.slides img');
  const prev = document.querySelector('.prev');
  const next = document.querySelector('.next');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  }

  // --- Main slider controls ---
  if (next && slides.length > 0) {
    next.addEventListener('click', () => {
      current = (current + 1) % slides.length;
      showSlide(current);
    });
  }

  if (prev && slides.length > 0) {
    prev.addEventListener('click', () => {
      current = (current - 1 + slides.length) % slides.length;
      showSlide(current);
    });
  }

  // Auto play every 5 seconds
  if (slides.length > 0) {
    setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 5000);
  }

  // --- Scroll reveal effect ---
  function revealSections() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((section) => {
      const windowHeight = window.innerHeight;
      const revealTop = section.getBoundingClientRect().top;
      const revealPoint = 100;

      if (revealTop < windowHeight - revealPoint) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', revealSections);
  window.addEventListener('load', revealSections);

  // --- Latest News Carousel ---
  const newsContainer = document.querySelector('.news-container');
  const newsNext = document.querySelector('.news-section .next');
  const newsPrev = document.querySelector('.news-section .prev');
  let newsIndex = 0;

  if (newsContainer && newsNext && newsPrev) {
    newsNext.addEventListener('click', () => {
      newsIndex = (newsIndex + 1) % newsContainer.children.length;
      newsContainer.style.transform = `translateX(-${newsIndex * 33.33}%)`;
    });

    newsPrev.addEventListener('click', () => {
      newsIndex = (newsIndex - 1 + newsContainer.children.length) % newsContainer.children.length;
      newsContainer.style.transform = `translateX(-${newsIndex * 33.33}%)`;
    });

    // Optional auto-slide
    setInterval(() => {
      newsIndex = (newsIndex + 1) % newsContainer.children.length;
      newsContainer.style.transform = `translateX(-${newsIndex * 33.33}%)`;
    }, 4000);
  }

  // --- Future Pathways Background Scroll Effect ---
  const section = document.querySelector(".future-pathways");
  if (section) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY + window.innerHeight > sectionTop && scrollY < sectionTop + sectionHeight) {
        const progress = Math.min(Math.max((scrollY - sectionTop) / sectionHeight, 0), 1);

        const r1 = 232, g1 = 245, b1 = 233; // light green
        const r2 = 227, g2 = 242, b2 = 253; // light blue

        const r = Math.round(r1 + (r2 - r1) * progress);
        const g = Math.round(g1 + (g2 - g1) * progress);
        const b = Math.round(b1 + (b2 - b1) * progress);

        section.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      }
    });
  }

  // --- Initialize AOS (if library loaded) ---
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out',
    });
  }
});
document.addEventListener("DOMContentLoaded", function() {
  const donateButtons = document.querySelectorAll(".donate-btn");
  donateButtons.forEach(button => {
    button.addEventListener("click", function() {
      window.open("https://rzp.io/rzp/jzzkvDw2", "_blank");
    });
  });
});






