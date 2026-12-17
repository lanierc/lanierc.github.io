const theme = document.querySelector('#theme');
const select = theme.querySelector('select');
try {
  const saved = localStorage.getItem('tema');
  if (saved === 'light' || saved === 'dark') select.value = saved;
} catch {}
document.documentElement.dataset.theme = select.value;
theme.hidden = false;
select.addEventListener('change', () => {
  document.documentElement.dataset.theme = select.value;
  try {
    localStorage.setItem('tema', select.value);
  } catch {}
});

const viewer = document.querySelector('dialog');
if (viewer.showModal) {
  const image = viewer.querySelector('img');
  const zoom = viewer.querySelector('#zoom');
  function toggleSize() {
    zoom.textContent = image.classList.toggle('full') ? 'sığdır' : '1:1';
  }
  zoom.addEventListener('click', toggleSize);
  image.addEventListener('click', toggleSize);
  viewer.addEventListener('close', () => {
    if (image.classList.contains('full')) toggleSize();
  });
  for (const link of document.querySelectorAll('.visual a')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      viewer.style.width = link.querySelector('img').getAttribute('width') + 'px';
      image.alt = link.querySelector('img').alt;
      viewer.querySelector('#caption').textContent = link.closest('article').id;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
