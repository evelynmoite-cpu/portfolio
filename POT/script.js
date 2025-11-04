// ===== SCROLL REVEAL ANIMATION =====
window.addEventListener('scroll', () => {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// ===== DARK MODE =====
const modeToggle = document.getElementById('modeToggle');
modeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  modeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// ===== PROJECT FILTER =====
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== DOWNLOAD CV =====
document.getElementById('downloadCV').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = 'Evelyn-CV/Evelyn-CV.pdf'; // Change 'cv' to your actual folder name
  link.download = 'Evelyn-Moite-CV.pdf';
  link.click();
});
// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! Your message has been sent 💌');
  e.target.reset();
});

// ===== CHAT BUBBLE =====
document.getElementById('chatBubble').addEventListener('click', () => {
  window.location.href = '#contact';
});
// ✅ Success message after sending
const contactForm = document.getElementById("contactForm");
const successBar = document.getElementById("successBar");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Clear form
  contactForm.reset();

  // Show success message
  successBar.classList.add("show");

  // Hide automatically after 3 seconds
  setTimeout(() => {
    successBar.classList.remove("show");
  }, 3000);
});
