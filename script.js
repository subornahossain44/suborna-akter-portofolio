const toggleBtn = document.getElementById('theme-toggle');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    toggleBtn.textContent = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    toggleBtn.textContent = '🌙';
  }
}

const savedTheme = localStorage.getItem('portfolio-theme');
applyTheme(savedTheme || 'light');

toggleBtn.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', nextTheme);
  applyTheme(nextTheme);
});
