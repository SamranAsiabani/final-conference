document.addEventListener('DOMContentLoaded', function() {
  const countdownEl = document.getElementById('countdown');
  if (!countdownEl) return;

  function updateCountdown() {
    // Correct target: 16 December 2025 at 10:00 CET (UTC+1)
    const target = new Date('2025-12-16T10:00:00+01:00').getTime();

    const now = new Date().getTime();
    let diff = target - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.querySelector('.days').textContent = String(days).padStart(2, '0');
    countdownEl.querySelector('.hours').textContent = String(hours).padStart(2, '0');
    countdownEl.querySelector('.minutes').textContent = String(mins).padStart(2, '0');
    countdownEl.querySelector('.seconds').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
