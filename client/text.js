const carousel = document.getElementById('dealCarousel');
const btnLeft = document.getElementById('slideLeft');
const btnRight = document.getElementById('slideRight');

// Card width (240px) + Gap (16px) = 256px
const scrollDistance = 256; 

btnRight.addEventListener('click', () => {
  carousel.scrollBy({ left: scrollDistance, behavior: 'smooth' });
});

btnLeft.addEventListener('click', () => {
  carousel.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
});