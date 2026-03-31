// Countdown timer for the Farsi home page
document.addEventListener('DOMContentLoaded', function() {
  const countdownEl = document.getElementById('countdown-fa');
  if (!countdownEl) return;

  function persianDigits(num) {
    const map = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
    return String(num).padStart(2, '0').replace(/[0-9]/g, d => map[d]);
  }

  function updateCountdown() {
    // Correct target: 16 December 2025 at 09:00 UTC  (10:00 CET, 12:30 Tehran)
    const target = new Date('2025-12-16T09:00:00Z').getTime();

    const now = new Date().getTime();
    let diff = target - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.querySelector('.days').textContent    = persianDigits(days);
    countdownEl.querySelector('.hours').textContent   = persianDigits(hours);
    countdownEl.querySelector('.minutes').textContent = persianDigits(mins);
    countdownEl.querySelector('.seconds').textContent = persianDigits(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
