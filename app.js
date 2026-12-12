'use strict';

const el = (id) => document.getElementById(id);
const imagePath = (r, k) =>
  'icones/' + ({ old: 'referencias', alt: 'ti-b' }[k] || k) + '/' + r.key + '.svg';
const redrawn = (r) => r.ref.endsWith('.png');
const reference = (r) => (redrawn(r) ? 'Redesenho' : 'Original');
const words = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2');
let filtered = data;
let currentMode = 'old';
const keys = Object.keys(meta),
  labels = { A: 'Próximo', B: 'Por conceito', C: 'Revisar' };
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_.]/g, ' ');
const modes = { old: 'Referências', ...Object.fromEntries(keys.map((k) => [k, meta[k][0]])) };
const tabler = document.createElement('div');
tabler.className = 'tabler';
tabler.setAttribute('role', 'group');
tabler.setAttribute('aria-label', 'Alternativas do Tabler');
let currentTabler = 'ti';
function preview(k) {
  currentMode = k;
  const isTabler = k === 'ti' || k === 'alt';
  if (isTabler) currentTabler = k;
  tabler.classList.toggle('active', isTabler);
  document
    .querySelectorAll('#modes [data-mode]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === k)));
  el('preview').innerHTML = quick
    .map((id) => {
      const r = data.find((i) => i.key === id);
      return (
        '<div class="tile"><img src="' + imagePath(r, k) + '" alt=""><span>' + r.title + '</span></div>'
      );
    })
    .join('');
  if (k === 'im') {
    el('previewNote').textContent =
      'Icons Mind é a principal família de ícones usada no site atual da Prefeitura de Rio das Ostras. Esta prévia mostra sugestões para o novo portal.';
  } else if (isTabler) {
    el('previewNote').textContent =
      'Tabler Outline · Alternativa ' +
      (k === 'ti' ? 'A' : 'B') +
      '. Use A e B para alternar os nove atalhos. A comparação por serviço avalia a alternativa A.';
  } else {
    el('previewNote').textContent =
      (k === 'old' ? 'Referências do novo portal' : meta[k][0] + ' · ' + meta[k][1]) +
      '. Troque a família para comparar os mesmos nove atalhos.';
  }
}
for (const [k, name] of Object.entries(modes)) {
  const b = document.createElement('button');
  b.textContent = name;
  if (k === 'ti') {
    b.className = 'label';
    b.onclick = () => preview(currentTabler);
    tabler.append(b);
    for (const [id, letter] of [
      ['ti', 'A'],
      ['alt', 'B'],
    ]) {
      const opt = document.createElement('button');
      opt.textContent = letter;
      opt.dataset.mode = id;
      opt.title = 'Tabler · Alternativa ' + letter;
      opt.setAttribute('aria-label', opt.title);
      opt.onclick = () => preview(id);
      tabler.append(opt);
    }
    el('modes').append(tabler);
    continue;
  }
  if (k === 'im') {
    b.insertAdjacentHTML('beforeend', '<small>Portal atual</small>');
    b.title = 'Família usada no site atual da Prefeitura de Rio das Ostras';
  }
  b.dataset.mode = k;
  b.onclick = () => preview(k);
  el('modes').append(b);
}
for (const k of keys) {
  const [name, style, author, license, site, url] = meta[k],
    numbers = Object.keys(labels).map((g) => data.filter((r) => r.grades[k] === g).length);
  el('family').add(new Option(name, k));
  el('scores').insertAdjacentHTML(
    'beforeend',
    '<div class="summary"><strong>' +
      name +
      '</strong><small>' +
      style +
      '</small><div class="split">' +
      numbers.map((n) => '<i style="width:' + (n / 72) * 100 + '%"></i>').join('') +
      '</div><div class="counts">' +
      Object.keys(labels)
        .map(
          (g, i) =>
            '<span class="' +
            g +
            '" title="' +
            labels[g] +
            '" aria-label="' +
            labels[g] +
            ' ' +
            numbers[i] +
            '">' +
            numbers[i] +
            '</span>',
        )
        .join('') +
      '</div></div>',
  );
  const item = el('scores').lastElementChild;
  if (k === 'im') item.querySelector('small').textContent = 'Portal atual da Prefeitura';
  if (k === 'ti') item.querySelector('small').textContent = 'Outline · Alternativa A';
  item.setAttribute('role', 'button');
  item.tabIndex = 0;
  item.title = 'Destacar ' + name;
  item.setAttribute(
    'aria-label',
    'Destacar ' +
      name +
      ' · ' +
      numbers[0] +
      ' próximos, ' +
      numbers[1] +
      ' por conceito, ' +
      numbers[2] +
      ' para revisar',
  );
  item.dataset.id = k;
  item.onclick = () => {
    el('family').value = el('family').value === k ? '' : k;
    draw();
  };
  item.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      item.click();
    }
  };
  const legalURL = 'licencas/' + k + '.txt';
  el('credits').insertAdjacentHTML(
    'beforeend',
    '<section><a href="' +
      site +
      '">' +
      name +
      '</a> · ' +
      style +
      ' · ' +
      author +
      ' · <a href="' +
      url +
      '">' +
      license +
      '</a> &nbsp; <a href="' +
      legalURL +
      '" download="LICENSE-' +
      k +
      '.txt">Baixar aviso</a></section>',
  );
}

function entry(r, k, selected) {
  const filename = r.key + '-' + k + '.svg';
  const name = r.names[k];
  const grade = r.grades[k];
  const selectedClass = selected === k ? 'pick' : '';
  const url = imagePath(r, k);
  const description = k === 'bl' ? words(name) : name;
  const content = `
    <b>${k === 'ti' ? 'Tabler A' : meta[k][0]}</b>
    <img src="${url}" alt="">
    <span class="name ${k === 'bl' ? 'long' : ''}">${description}
      ${k === 'im' ? '<br>' + r.code : ''}</span>
    <span class="grade ${grade}">${labels[grade]}</span>`;
  if (k === 'im') {
    return `<div class="im ${selectedClass}" title="Prévia interna do Portal2018">${content}</div>`;
  }
  return `<a class="${selectedClass}" href="${url}" download="${filename}"
    title="${name} · Baixar ${filename}">${content}</a>`;
}

function card(r, index, selected) {
  return `<article>
    <div class="row">
      <h3>${r.title}</h3>
      <small>${r.key}.svg</small>
      <button class="enlarge" data-index="${index}" aria-label="Ampliar comparação de ${r.title}">Ampliar</button>
    </div>
    <div class="icons">
      <div class="original" title="Referência de origem: ${r.ref}">
        <b>${reference(r)}</b>
        <img alt="" src="${imagePath(r, 'old')}">
        <span>${redrawn(r) ? 'SVG a partir de PNG' : 'SVG'}</span>
      </div>
      ${keys.map((id) => entry(r, id, selected)).join('')}
    </div>
    <p>${r.review}</p>
    <details>
      <summary>Tabler · Alternativa B · ${r.alt}</summary>
      <div>
        <img src="${imagePath(r, 'alt')}" alt="">
        <a href="${imagePath(r, 'alt')}" download="${r.key}-ti-alt.svg">Baixar ${r.alt}</a>
        <p>${r.note}</p>
      </div>
    </details>
  </article>`;
}

function matchesSource(r, source) {
  if (source === 'home') return quick.includes(r.key);
  if (source === 'redesenho') return redrawn(r);
  return source === '' || !redrawn(r);
}

function draw() {
  const query = norm(el('search').value.trim()).split(/\s+/);
  const source = el('source').value;
  const grade = el('level').value;
  const family = el('family').value;
  for (const summary of document.querySelectorAll('#scores .summary')) {
    const active = summary.dataset.id === family;
    summary.classList.toggle('active', active);
    summary.setAttribute('aria-pressed', String(active));
  }
  filtered = data.filter((r) => {
    if (!matchesSource(r, source)) return false;
    const grades = family ? [r.grades[family]] : Object.values(r.grades);
    if (grade && !grades.includes(grade)) return false;
    const terms = norm(
      [
        r.title,
        r.ref,
        r.key + '.svg',
        r.filename,
        r.alt,
        r.code,
        words(r.names.bl),
        ...Object.values(r.names),
      ].join(' '),
    );
    return query.every((token) => terms.includes(token));
  });
  const hint = filtered.length
    ? 'Use Ampliar para comparar os detalhes. Os nomes sublinhados baixam o SVG. Icons Mind é uma prévia interna. Consulte os <a href="#legal">créditos de uso</a>.'
    : 'Ajuste os filtros ou limpe a busca.';
  el('status').innerHTML = `<strong>${filtered.length} de ${data.length} serviços</strong> · ${hint}`;
  el('cards').innerHTML = filtered.map((r, i) => card(r, i, family)).join('');
}

let index = 0;
for (const id of keys) {
  el('zoomFamily').add(new Option(id === 'ti' ? 'Tabler A' : meta[id][0], id));
  if (id === 'ti') el('zoomFamily').add(new Option('Tabler B', 'alt'));
}
function showPair() {
  const r = filtered[index];
  const family = el('zoomFamily').value;
  const name = family === 'alt' ? r.alt : r.names[family];
  el('zoomTitle').textContent = r.title;
  el('reference').textContent = reference(r) + ' · SVG';
  el('zoomOriginal').src = imagePath(r, 'old');
  el('zoomIcon').src = imagePath(r, family);
  el('zoomNote').textContent = family === 'bl' ? words(name) : name;
  el('position').textContent = index + 1 + ' de ' + filtered.length;
  el('prev').disabled = el('next').disabled = filtered.length === 1;
}
el('cards').onclick = (event) => {
  const button = event.target.closest('.enlarge');
  if (!button) return;
  index = Number(button.dataset.index);
  el('zoomFamily').value = el('family').value || (currentMode === 'old' ? 'ti' : currentMode);
  showPair();
  el('zoom').showModal();
};
el('prev').onclick = () => {
  index = (index + filtered.length - 1) % filtered.length;
  showPair();
};
el('next').onclick = () => {
  index = (index + 1) % filtered.length;
  showPair();
};
el('zoomFamily').onchange = showPair;
el('size').onchange = () =>
  document.body.style.setProperty('--size', parseInt(el('size').value, 10) + 'px');
el('search').oninput = draw;
for (const id of ['source', 'family', 'level']) el(id).onchange = draw;
preview('bl');
draw();
