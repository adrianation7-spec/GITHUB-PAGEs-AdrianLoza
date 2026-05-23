document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const navbar = document.querySelector('.navbar');

  if(toggle && links){
    toggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        if(toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const updateNavbarStyle = () => {
    if(window.scrollY > 40){
      navbar.classList.add('transparent');
      navbar.classList.remove('solid');
    } else {
      navbar.classList.add('solid');
      navbar.classList.remove('transparent');
    }
  };

  updateNavbarStyle();
  window.addEventListener('scroll', updateNavbarStyle);

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
