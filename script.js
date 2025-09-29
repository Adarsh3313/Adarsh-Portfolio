// Theme toggle
(function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    root.classList.add('theme-light');
  }
  toggle?.addEventListener('click', () => {
    root.classList.toggle('theme-light');
    const mode = root.classList.contains('theme-light') ? 'light' : 'dark';
    localStorage.setItem('theme', mode);
  });
})();

// Mobile menu toggle
(function initMenu() {
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  if (!menuBtn || !nav) return;
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('show');
    menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
})();

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Fetch and render projects
async function loadProjects() {
  try {
    const res = await fetch('projects.json');
    const data = await res.json();
    renderProjects(data.projects);
    setupFilters();
  } catch (e) {
    console.error('Failed to load projects', e);
  }
}

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  for (const p of projects) {
    const card = document.createElement('article');
    card.className = 'project';
    card.dataset.category = p.category;
    card.innerHTML = `
      <img src="${p.image || 'assets/project.svg'}" alt="${p.title}" />
      <div class="p-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div>
          ${p.links?.demo ? `<a class="btn btn-ghost" href="${p.links.demo}" target="_blank" rel="noopener">Demo</a>` : ''}
          ${p.links?.code ? `<a class="btn btn-primary" href="${p.links.code}" target="_blank" rel="noopener">Code</a>` : ''}
        </div>
      </div>`;
    grid.appendChild(card);
  }
}

function setupFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }));
}

// Contact form (client-side only)
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const status = document.getElementById('formStatus');
  if (!form.checkValidity()) {
    status.textContent = 'Please fill out all fields correctly.';
    return;
  }
  status.textContent = 'Thanks! Your message has been noted.';
  form.reset();
});

// Init
loadProjects();

