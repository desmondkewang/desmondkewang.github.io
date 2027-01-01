(() => {
  'use strict';
  const form = document.querySelector('#publication-filters');
  if (!form) return;
  const query = document.querySelector('#publication-query');
  const year = document.querySelector('#publication-year');
  const member = document.querySelector('#publication-member');
  const count = document.querySelector('#publication-count');
  const empty = document.querySelector('#publication-empty');
  const normalise = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const groups = [...document.querySelectorAll('.publication-year-group')];
  const entries = [...document.querySelectorAll('.publication-entry')].map(element => ({
    element,
    text: normalise(element.textContent + ' ' + element.dataset.members.replace(/-/g, ' ')),
    year: element.dataset.year,
    members: element.dataset.members.split(' ')
  }));
  function filter() {
    const terms = normalise(query.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach(entry => {
      const matches = (!year.value || entry.year === year.value) &&
        (!member.value || entry.members.includes(member.value)) &&
        terms.every(term => entry.text.includes(term));
      entry.element.hidden = !matches;
      if (matches) visible += 1;
    });
    groups.forEach(group => {
      group.hidden = ![...group.querySelectorAll('.publication-entry')].some(entry => !entry.hidden);
    });
    count.textContent = `${visible} of ${entries.length} publications shown`;
    empty.hidden = visible !== 0;
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', filter);
  form.addEventListener('change', filter);
  form.addEventListener('reset', () => {
    query.value = '';
    year.value = '';
    member.value = '';
    filter();
  });
  filter();
  form.hidden = false;
})();
