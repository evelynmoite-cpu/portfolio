// Smooth scrolling
document.getElementById('bookBtn').addEventListener('click', () => {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
});

// Simulate payment alert
function pay(method) {
  alert(`You selected ${method} payment. This is a demo — real payments can be integrated later.`);
}
