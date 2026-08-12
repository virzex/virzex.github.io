document.addEventListener('DOMContentLoaded', () => {
  const toc = document.getElementById('post-toc');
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

