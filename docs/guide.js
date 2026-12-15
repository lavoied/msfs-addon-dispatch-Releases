const theme = document.querySelector('#theme');
function useNight(night) {
  document.documentElement.classList.toggle('night', night);
  theme.textContent = night ? '☀' : '☾';
  theme.title = night ? 'Switch to day mode' : 'Switch to night mode';
  theme.setAttribute('aria-label', theme.title);
}
useNight(matchMedia('(prefers-color-scheme: dark)').matches);
theme.onclick = () => useNight(!document.documentElement.classList.contains('night'));

const dialog = document.querySelector('dialog');
const player = dialog.querySelector('video');
for (const link of document.querySelectorAll('[data-clip]')) {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !dialog.showModal) return;
    event.preventDefault();
    dialog.querySelector('h2').textContent = link.querySelector('h3').textContent;
    dialog.querySelector('p').innerHTML = link.nextElementSibling.nextElementSibling.innerHTML;
    player.src = link.href;
    dialog.showModal();
    player.play().catch(() => { /* Native controls remain available. */ });
  };
}
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
dialog.onclose = () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
};
