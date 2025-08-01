// scripts.js (opcional)
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.btn-afiliado');
  links.forEach(link => {
    link.addEventListener('click', () => {
      console.log('Link clicado:', link.href);
    });
  });
});
