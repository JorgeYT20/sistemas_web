const grid = document.querySelector('#systems-grid');
const filters = document.querySelector('#filters');
const lineFilters = document.querySelector('#line-filters');
const count = document.querySelector('#result-count');
const modal = document.querySelector('#system-modal');
let activeCategory = 'Todos';
let activeLine = 'Todas';
let activeSystem = null;
let activeImage = 0;
let lastFocused = null;

const categories = ['Todos', ...new Set(SYSTEMS.map(item => item.categoria))];
const lines = ['Todas', ...new Set(SYSTEMS.map(item => item.linea))];
const tag = technology => `<span class="tech-tag">${technology}</span>`;

function renderFilters() {
  filters.innerHTML = categories.map(category => `<button type="button" class="filter-btn ${category === activeCategory ? 'active' : ''}" data-category="${category}" aria-pressed="${category === activeCategory}">${category}</button>`).join('');
}

function renderLineFilters() {
  lineFilters.innerHTML = lines.map(line => `<button type="button" class="filter-btn ${line === activeLine ? 'active' : ''}" data-line="${line}" aria-pressed="${line === activeLine}">${line}</button>`).join('');
}

function renderCards() {
  const items = SYSTEMS.filter(system =>
    (activeCategory === 'Todos' || system.categoria === activeCategory) &&
    (activeLine === 'Todas' || system.linea === activeLine)
  );
  count.textContent = `${String(items.length).padStart(2, '0')} PROYECTOS`;
  grid.innerHTML = items.map((system, index) => `<button class="system-card group" data-id="${system.id}" style="animation-delay:${Math.min(index * 35, 300)}ms" aria-label="Ver detalles de ${system.nombre}"><div class="relative overflow-hidden"><img class="card-image" src="${system.imagenes[0]}" alt="Vista de ${system.nombre}" loading="lazy" width="800" height="533"><div class="image-overlay"></div><span class="absolute left-5 top-5 category-badge">${system.categoria}</span></div><div class="relative -mt-5 p-5 pt-0"><p class="font-mono text-[10px] text-slate-600">PROJECT_${String(SYSTEMS.indexOf(system) + 1).padStart(2, '0')}</p><h3 class="mt-2 text-xl font-bold text-white">${system.nombre}</h3><p class="mt-2 min-h-[44px] text-sm leading-6 text-slate-400">${system.tagline}</p><div class="mt-5 flex flex-wrap gap-2">${system.tecnologias.map(tag).join('')}</div><span class="mt-5 inline-block font-mono text-xs text-neon">VER SISTEMA ↗</span></div></button>`).join('');
}

function showImage() {
  const images = activeSystem.imagenes;
  const image = document.querySelector('#modal-image');
  image.src = images[activeImage];
  image.alt = `${activeSystem.nombre}, imagen ${activeImage + 1}`;
  document.querySelector('#image-counter').textContent = `${activeImage + 1} / ${images.length}`;
  document.querySelector('#prev-image').hidden = images.length < 2;
  document.querySelector('#next-image').hidden = images.length < 2;
}

function openModal(system, trigger) {
  activeSystem = system;
  activeImage = 0;
  lastFocused = trigger;
  document.querySelector('#modal-category').textContent = system.categoria;
  document.querySelector('#modal-title').textContent = system.nombre;
  document.querySelector('#modal-tagline').textContent = system.tagline;
  document.querySelector('#modal-description').textContent = system.descripcion;
  document.querySelector('#modal-features').innerHTML = system.funcionamiento.map(feature => `<li class="feature-item">${feature}</li>`).join('');
  document.querySelector('#modal-tech').innerHTML = system.tecnologias.map(tag).join('');
  document.querySelector('#modal-cta').href = system.cta_whatsapp;
  showImage();
  modal.classList.add('open');
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('open');
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  lastFocused?.focus();
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderCards();
});

lineFilters.addEventListener('click', event => {
  const button = event.target.closest('[data-line]');
  if (!button) return;
  activeLine = button.dataset.line;
  renderLineFilters();
  renderCards();
});

grid.addEventListener('click', event => {
  const card = event.target.closest('[data-id]');
  if (card) openModal(SYSTEMS.find(system => system.id === card.dataset.id), card);
});
modal.addEventListener('click', event => { if (event.target.closest('[data-close-modal]')) closeModal(); });
document.querySelector('#prev-image').addEventListener('click', () => { activeImage = (activeImage - 1 + activeSystem.imagenes.length) % activeSystem.imagenes.length; showImage(); });
document.querySelector('#next-image').addEventListener('click', () => { activeImage = (activeImage + 1) % activeSystem.imagenes.length; showImage(); });
document.addEventListener('keydown', event => {
  if (!modal.classList.contains('open')) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'ArrowLeft') document.querySelector('#prev-image').click();
  if (event.key === 'ArrowRight') document.querySelector('#next-image').click();
  if (event.key === 'Tab') {
    const focusable = [...modal.querySelectorAll('button:not([hidden]),a[href]')];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderFilters();
renderLineFilters();
renderCards();
