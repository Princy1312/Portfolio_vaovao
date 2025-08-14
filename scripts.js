const navLinks = document.querySelectorAll('.nav-links li');
const slider = document.querySelector('.slider');
navLinks.forEach((link,index) =>  {
    link.addEventListener('mouseover',() => {
        const linkRect = link.getBoundingClientRect();
        const parentRect = 
        link.parentElement.getBoundingClientRect ();
        slider.style.width =`${linkRect.width}px`;
        slider.style.transform = `translateX(${link.offsetLeft}px)`;
    });
});








const buttons = document.querySelectorAll('.filtre-buttons button');
const projets = document.querySelectorAll('.projet');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Enlève la classe "actif" de tous les boutons
    buttons.forEach(btn => btn.classList.remove('actif'));
    button.classList.add('actif');

    const filtre = button.getAttribute('data-filtre');

    projets.forEach(projet => {
      if (filtre === 'tous') {
        projet.style.display = 'block';
      } else {
        if (projet.classList.contains(filtre)) {
          projet.style.display = 'block';
        } else {
          projet.style.display = 'none';
        }
      }
    });
  });
});