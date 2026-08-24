document.addEventListener('DOMContentLoaded', () => {
  const toc = document.getElementById('post-toc');
  const headings = [...document.querySelectorAll('#article-body h2, #article-body h3')];
  const groups = [];
  let currentGroup = null;

  const toRoman = (number) => {
    const numerals = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    let value = number;
    return numerals.reduce((result, [unit, glyph]) => {
      while (value >= unit) { result += glyph; value -= unit; }
      return result;
    }, '');
  };

  const closeAllExcept = (exception) => {
    groups.forEach((group) => {
      if (group !== exception) {
        group.element.classList.remove('open');
        group.mainLink.setAttribute('aria-expanded', 'false');
      }
    });
  };

  headings.forEach((heading, headingIndex) => {
    if (!heading.id) heading.id = `section-${headingIndex + 1}`;

    if (heading.tagName === 'H2') {
      const element = document.createElement('div');
      element.className = 'toc-group';
      const mainLink = document.createElement('a');
      mainLink.className = 'toc-main';
      mainLink.href = `#${heading.id}`;
      mainLink.setAttribute('aria-expanded', 'false');
      mainLink.innerHTML = `<b>${String(groups.length + 1).padStart(2, '0')}</b><span>${heading.textContent}</span><i aria-hidden="true"></i>`;
      const children = document.createElement('div');
      children.className = 'toc-children';
      element.append(mainLink, children);
      toc.appendChild(element);
      currentGroup = { heading, element, mainLink, children, childCount: 0 };
      groups.push(currentGroup);

      mainLink.addEventListener('click', () => {
        const group = groups.find((item) => item.mainLink === mainLink);
        if (!group || !group.childCount) return;
        const willOpen = !group.element.classList.contains('open');
        closeAllExcept(group);
        group.element.classList.toggle('open', willOpen);
        group.mainLink.setAttribute('aria-expanded', String(willOpen));
      });
      return;
    }

    if (currentGroup) {
      currentGroup.childCount += 1;
      const childLink = document.createElement('a');
      childLink.className = 'toc-subitem';
      childLink.href = `#${heading.id}`;
      childLink.innerHTML = `<b>${toRoman(currentGroup.childCount)}</b><span>${heading.textContent}</span>`;
      currentGroup.children.appendChild(childLink);
    }
  });

  groups.forEach((group) => {
    group.element.classList.toggle('has-children', group.childCount > 0);
    if (!group.childCount) group.mainLink.removeAttribute('aria-expanded');
  });

  let activeGroup = null;
  const syncToReadingPosition = () => {
    const threshold = Math.min(220, window.innerHeight * .3);
    let next = groups[0] || null;
    groups.forEach((group) => {
      if (group.heading.getBoundingClientRect().top <= threshold) next = group;
    });
    if (!next || next === activeGroup) return;
    activeGroup = next;
    closeAllExcept(next);
    if (next.childCount) {
      next.element.classList.add('open');
      next.mainLink.setAttribute('aria-expanded', 'true');
    }
  };

  window.addEventListener('scroll', syncToReadingPosition, { passive: true });
  syncToReadingPosition();
});
