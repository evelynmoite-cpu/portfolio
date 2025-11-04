// Smooth scroll for "Join Now" button
document.querySelector('.btn').addEventListener('click', function(e) {
  e.preventDefault();
  document.querySelector('#details').scrollIntoView({
    behavior: 'smooth'
  });
});

// Simple entrance animation
window.addEventListener('scroll', () => {
  const details = document.querySelector('.details');
  const triggerPoint = window.innerHeight / 1.3;
  const top = details.getBoundingClientRect().top;

  if (top < triggerPoint) {
    details.classList.add('show');
  }
});

document.querySelector('.details').classList.remove('show');
