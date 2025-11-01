const animatedElements = document.querySelectorAll('.hero, .box, .review-content');

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

animatedElements.forEach(el => observer.observe(el));
