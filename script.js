// Hero animations
window.addEventListener('load', () => {
  const heroLeft = document.querySelector('.hero-left');
  const heroRight = document.querySelector('.hero-right');
  setTimeout(()=>{heroLeft.classList.add('show');},500);
  setTimeout(()=>{heroRight.classList.add('show');},1500);

  // About cards animation
  const aboutCards = document.querySelectorAll('.about-card');
  aboutCards.forEach((card,index)=>{
    setTimeout(()=>{card.classList.add('show');},2200 + index*300);
  });

  
// Skills Cards Animation
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card,index)=>{
  setTimeout(()=>{
    card.classList.add('show');
  },3000 + index*200); // staggered animation
});
});
