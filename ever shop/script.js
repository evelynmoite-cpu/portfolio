// Move to service page and store selected service
function bookService(serviceName) {
  localStorage.setItem('selectedService', serviceName);
  window.location.href = 'service.html';
}

// On service.html, set service title
if (window.location.pathname.includes('service.html')) {
  const title = document.getElementById('serviceTitle');
  const service = localStorage.getItem('selectedService');
  if (service && title) {
    title.textContent = service;
  }

  const form = document.getElementById('serviceForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const option = document.getElementById('serviceOption').value;
    localStorage.setItem('serviceOption', option);
    window.location.href = 'payment.html';
  });
}

// On payment.html
if (window.location.pathname.includes('payment.html')) {
  const form = document.getElementById('paymentForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const method = document.getElementById('method').value;
    const service = localStorage.getItem('selectedService');
    const option = localStorage.getItem('serviceOption');
    alert(`Thank you ${name}! Your ${service} (${option}) booking is confirmed. Payment via ${method.toUpperCase()} received.`);
    window.location.href = 'index.html';

    localStorage.setItem('serviceOption', option);
    localStorage.setItem('serviceDate', date);
    localStorage.setItem('serviceTime', time);

    window.location.href = 'payment.html';
  });
}
