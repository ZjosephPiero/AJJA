window.addEventListener('scroll', () => {
  const elementos = document.querySelectorAll('.product-card, .products-title');
  elementos.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    const alturaPantalla = window.innerHeight;
    if (pos < alturaPantalla - 100) {
      el.classList.add('visible');
    }
  });
});
