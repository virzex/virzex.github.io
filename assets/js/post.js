document.addEventListener('DOMContentLoaded', () => {
  const toc = document.getElementById('post-toc');
  const toggles = document.querySelectorAll('.toc-toggle, .toc-edge-toggle');
  const setCollapsed = (collapsed) => {
    document.body.classList.toggle('toc-collapsed', collapsed);
    toggles.forEach((toggle) => toggle.setAttribute('aria-expanded', String(!collapsed)));
    const icon = document.querySelector('.toc-toggle-icon');
    if (icon) icon.textContent = collapsed ? '»' : '«';
    try { localStorage.setItem('virzex-toc-collapsed', String(collapsed)); } catch (_) {}
  };
  let saved = false;
  try { saved = localStorage.getItem('virzex-toc-collapsed') === 'true'; } catch (_) {}
  setCollapsed(saved);
  toggles.forEach((toggle) => toggle.addEventListener('click', () => setCollapsed(!document.body.classList.contains('toc-collapsed'))));
  const headings = [...document.querySelectorAll('#article-body h2, #article-body h3')];
  headings.forEach((heading, index) => {
    if (!heading.id) heading.id = `section-${index + 1}`;
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.innerHTML = `<b>${String(index + 1).padStart(2,'0')}</b>${heading.textContent}`;
    if (heading.tagName === 'H3') link.classList.add('toc-subitem');
    toc.appendChild(link);
  });
});
