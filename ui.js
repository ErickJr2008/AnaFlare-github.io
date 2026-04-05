export function updateProgressDisplay(progress) {
  const percent = Math.min(100, Math.round((progress.xp / 420) * 100));
  const progressPercent = document.getElementById('progressPercent');
  const airplane = document.getElementById('progressPlane');
  progressPercent.textContent = `${percent}%`;
  const offset = Math.max(0, Math.min(100, percent));
  airplane.style.transform = `translateX(${offset}%)`;
  airplane.textContent = offset >= 100 ? '🛬' : '✈️';
}

export function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 10);
  setTimeout(() => toast.classList.remove('visible'), 3400);
  setTimeout(() => document.body.removeChild(toast), 3800);
}

export function animateAchievement(message) {
  const banner = document.createElement('div');
  banner.className = 'achievement-banner';
  banner.textContent = `🏅 ${message}`;
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add('show'));
  setTimeout(() => banner.classList.remove('show'), 3600);
  setTimeout(() => document.body.removeChild(banner), 4000);
}
