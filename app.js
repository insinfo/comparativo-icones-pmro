'use strict';

const el = (id) => document.getElementById(id);
const keys = Object.keys(meta);
const labels = { A: 'Próximo', B: 'Por conceito', C: 'Revisar' };
const redrawn = (r) => r.ref.endsWith('.png');
const reference = (r) => (redrawn(r) ? 'Redesenho' : 'Original');
const words = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2');
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_.]/g, ' ');

// A escolha de cada família vale tanto para o acesso rápido quanto para a lista.
const choices = Object.fromEntries([...keys, ...externalKeys].map((k) => [k, 'A']));
const params = new URLSearchParams(location.search);
const initialFamily = params.get('familia');
let currentMode = Object.hasOwn(choices, initialFamily) ? initialFamily : 'bl';
if (params.get('opcao') === 'B') choices[currentMode] = 'B';
let filtered = data;
let index = 0;

function imagePath(r, k, variant = choices[k]) {
  const folder = k === 'old' ? 'referencias' : k + (variant === 'B' ? '-b' : '');
  return 'icones/' + folder + '/' + r.key + '.svg';
}

function option(r, k, variant = choices[k]) {
  const b = variant === 'B';
  return {
    name: (b ? r.namesB : r.names)[k],
    grade: (b ? r.gradesB : r.grades)[k],
    code: b ? r.codeB : r.code,
    url: imagePath(r, k, variant),
    filename: r.key + '-' + k + (b ? '-alt' : '') + '.svg',
  };
}

// Totais da família inteira. O plano pago pode incluir o acervo gratuito.
const inventories = {
  lu: {
    free: '2.181',
    paid: '0',
    note: 'Lucide 1.90.0, sem repetir nomes alternativos do mesmo ícone.',
    source: 'https://lucide.dev/icons/',
  },
  im: {
    free: '100',
    paid: '2.080',
    note: 'A amostra gratuita requer cadastro. A fonte do portal tem 2.086 glifos locais, separados da oferta comercial.',
    source: 'https://iconsmind.com/pricing/',
    sample: 'https://iconsmind.com/free-icons-pack/',
  },
  bl: {
    free: '184.763',
    paid: '0',
    note: 'Oito estilos gratuitos. O catálogo Regular tem 23.833 ícones.',
    source: 'https://blendicons.com/free-icons/style',
  },
  ti: {
    free: '6.934',
    paid: '0',
    note: 'Tabler 3.57.0 inclui 5.561 ícones de contorno e 1.373 preenchidos.',
    source: 'https://tabler.io/icons',
  },
  fa: {
    free: '2.163',
    paid: '65.928',
    note: 'Font Awesome 7.3.1. Totais Free e Pro publicados pelo fabricante, incluindo os diferentes estilos.',
    source: 'https://fontawesome.com/versions',
  },
  sl: {
    free: '30.547+',
    paid: '350.000+',
    note: 'O repositório gratuito contém 30.547 SVGs, incluindo 1.000 em Core Line. O plano Pro abrange 64 conjuntos de ícones.',
    source: 'https://www.streamlinehq.com/pricing',
    sample: meta.sl[5],
  },
  ph: {
    free: '9.072',
    paid: '0',
    note: 'Phosphor 2.1.1 tem 1.512 desenhos em seis estilos, incluindo Regular.',
    source: 'https://www.npmjs.com/package/@phosphor-icons/core/v/2.1.1',
  },
  ms: {
    free: '3.949',
    paid: '0',
    note: 'Símbolos do Google Fonts disponíveis em Outlined, Rounded e Sharp. Cada nome conta uma vez, sem multiplicar pelos pesos ou preenchimentos.',
    source: 'https://fonts.google.com/icons',
  },
  ui: {
    free: '1.200+',
    paid: '7.000+',
    note: 'O plano gratuito oferece Line. O catálogo All Access inclui também outros estilos, ícones 3D e animações.',
    source: 'https://iconscout.com/unicons',
  },
};

function planText(k) {
  const { free, paid } = inventories[k];
  return free + ' ícones grátis · ' + (paid === '0' ? 'Sem coleção paga' : paid + ' no plano pago');
}

function planCounts(k) {
  const { free, paid, note } = inventories[k];
  return `<span class="plan-counts" data-plans="${k}" title="${note}">
    <span><span>Grátis</span><b>${free}</b></span>
    <span><span>Pago</span><b>${paid}</b></span>
  </span>`;
}

function inventoryNotes() {
  el('inventorySources').innerHTML = keys
    .map((k) => {
      const { source, sample, note } = inventories[k];
      return `<li><a href="${source}">${meta[k][0]}</a> · ${note}
      ${sample ? `<a href="${sample}">Ver pacote gratuito</a>` : ''}
    </li>`;
    })
    .join('');
}

function switcher(k) {
  const name = collections[k]?.name || meta[k][0];
  return `<div class="variants" role="group" aria-label="Alternativas de ${name}">
    ${['A', 'B']
      .map(
        (letter) => `<button data-key="${k}" data-variant="${letter}"
      aria-label="${name} · Alternativa ${letter}" aria-pressed="${letter === choices[k]}">${letter}</button>`,
      )
      .join('')}
  </div>`;
}

function init() {
  inventoryNotes();
  el('modes').innerHTML =
    '<div class="family-tab"><button class="label" data-mode="old">Referências<small>Portal 2026</small></button></div>';
  for (const k of keys) {
    const [name, style, author, license, site, url] = meta[k];
    el('family').add(new Option(name, k));
    el('zoomFamily').add(new Option(name, k));
    el('modes').insertAdjacentHTML(
      'beforeend',
      `
      <div class="family-tab">
        <button data-mode="${k}" class="label"><span class="plan-heading">${name}</span>${planCounts(k)}${k === 'im' ? '<small>Portal atual</small>' : ''}</button>
        ${switcher(k)}
      </div>`,
    );
    el('scores').insertAdjacentHTML(
      'beforeend',
      `
      <div class="summary" data-id="${k}">
        <button class="highlight" data-highlight="${k}">
          <strong class="plan-heading">${name}</strong>${planCounts(k)}<small>${k === 'im' ? 'Portal atual' : style}</small>
          <span class="split"></span><span class="counts"></span>
        </button>
        ${switcher(k)}
      </div>`,
    );
    el('credits').insertAdjacentHTML(
      'beforeend',
      `
      <section><a href="${site}">${name}</a> · ${style} · ${author} · <a href="${url}">${license}</a>
      &nbsp; <a href="licencas/${k}.txt" download="LICENSE-${k}.txt">Baixar aviso</a></section>`,
    );
    updateScore(k);
  }
}

function updateScore(k) {
  const panel = document.querySelector('.summary[data-id="' + k + '"]');
  const numbers = { A: 0, B: 0, C: 0 };
  for (const row of data) numbers[option(row, k).grade]++;
  panel.querySelector('.split').innerHTML = Object.values(numbers)
    .map((n) => `<i style="width:${(100 * n) / data.length}%"></i>`)
    .join('');
  panel.querySelector('.counts').innerHTML = Object.keys(numbers)
    .map((g) => `<span class="${g}" title="${labels[g]}">${numbers[g]}</span>`)
    .join('');
  panel
    .querySelector('.highlight')
    .setAttribute(
      'aria-label',
      `Destacar ${meta[k][0]} · ${planText(k)} · alternativa ${choices[k]} · ${numbers.A} próximos, ${numbers.B} por conceito, ${numbers.C} para revisar`,
    );
}

function preview(k) {
  currentMode = k;
  for (const btn of el('externalModes').querySelectorAll('[data-external]')) {
    const active = btn.dataset.external === k;
    btn.setAttribute('aria-pressed', String(active));
    btn.parentElement.classList.toggle('active', active);
  }
  for (const b of document.querySelectorAll('#modes [data-mode]')) {
    const active = b.dataset.mode === k;
    b.setAttribute('aria-pressed', String(active));
    b.parentElement.classList.toggle('active', active);
  }
  el('preview').innerHTML = quick
    .map((id) => {
      const r = data.find((item) => item.key === id);
      if (collections[k]) return renderExternalChoice(r, k, choices[k], 'quick');
      return `<div class="tile"><img src="${imagePath(r, k)}" alt=""><span>${r.title}</span></div>`;
    })
    .join('');
  el('previewNote').textContent = collections[k]
    ? collections[k].name +
      ' · Alternativa ' +
      choices[k] +
      ' · Clique no ícone para ver a página do autor no Flaticon.'
    : k === 'old'
      ? 'Referências do novo portal, incluindo os redesenhos em SVG.'
      : `${meta[k][0]} · Alternativa ${choices[k]} · ${
          k === 'im' ? 'Família principal do site atual da Prefeitura de Rio das Ostras.' : meta[k][1]
        }`;
}

function changeVariant(event) {
  const button = event.target.closest('button[data-variant]');
  if (!button) return;
  const { key, variant } = button.dataset;
  const changed = choices[key] !== variant;
  choices[key] = variant;
  for (const node of document.querySelectorAll('[data-key="' + key + '"][data-variant]')) {
    node.setAttribute('aria-pressed', String(node.dataset.variant === variant));
  }
  if (collections[key]) return selectExternal(key);
  if (collections[el('family').value]) {
    el('family').value = key;
    preview(key);
    if (changed) updateScore(key);
    draw();
    return;
  }
  preview(key);
  if (changed) {
    updateScore(key);
    // Só a busca e o filtro de semelhança podem alterar as linhas visíveis.
    if (el('level').value || el('search').value.trim()) {
      draw();
    } else {
      const column = keys.indexOf(key) + 1;
      const highlighted = el('family').value;
      document.querySelectorAll('#cards .icons').forEach((row, i) => {
        row.children[column].outerHTML = entry(filtered[i], key, highlighted);
      });
    }
  }
}

el('modes').onclick = (event) => {
  const tab = event.target.closest('[data-mode]');
  if (tab && collections[el('family').value]) {
    el('family').value = tab.dataset.mode === 'old' ? '' : tab.dataset.mode;
    preview(tab.dataset.mode);
    draw();
  } else if (tab) preview(tab.dataset.mode);
  else changeVariant(event);
};
el('scores').onclick = (event) => {
  const highlight = event.target.closest('[data-highlight]');
  if (!highlight) return changeVariant(event);
  const k = highlight.dataset.highlight;
  if (collections[currentMode]) preview(k);
  el('family').value = el('family').value === k ? '' : k;
  draw();
};

function entry(r, k, selected) {
  const { name, grade, code, url, filename } = option(r, k);
  const selectedClass = selected === k ? 'pick' : '';
  const content = `
    <b>${meta[k][0]} <span class="badge">${choices[k]}</span></b>
    <img src="${url}" alt="">
    <span class="name ${k === 'bl' ? 'long' : ''}">${k === 'bl' ? words(name) : name}
      ${k === 'im' ? '<br>' + code : ''}</span>
    <span class="grade ${grade}">${labels[grade]}</span>`;
  if (k === 'im') return `<div class="im ${selectedClass}" title="Prévia do Portal2018">${content}</div>`;
  return `<a class="${selectedClass}" href="${url}" download="${filename}" title="${name} · Baixar ${filename}">${content}</a>`;
}

function card(r, i, selected) {
  return `<article data-ref="${r.key}">
    <div class="row">
      <h3>${r.title}</h3><small>${r.key}.svg</small>
      <button class="enlarge" data-index="${i}" aria-label="Ampliar comparação de ${r.title}">Ampliar</button>
    </div>
    <div class="icons">
      <div class="original" title="Referência de origem: ${r.ref}">
        <b>${reference(r)}</b><img alt="" src="${imagePath(r, 'old')}">
        <span>${redrawn(r) ? 'SVG a partir de PNG' : 'SVG'}</span>
      </div>
      ${keys.map((k) => entry(r, k, selected)).join('')}
    </div>
    <div class="png-row">${externalKeys.map((k) => renderExternalChoice(r, k, choices[k], 'line')).join('')}</div>
    <details>
      <summary>Notas da comparação</summary>
      <p><strong>Seleção A</strong> · ${r.review}</p>
      <p><strong>Tabler A e B</strong> · ${r.note}</p>
    </details>
  </article>`;
}

function matchesSource(r, source) {
  if (source === 'home') return quick.includes(r.key);
  if (source === 'redesenho') return redrawn(r);
  return source === '' || !redrawn(r);
}

function draw() {
  renderExternalRows();
  const query = norm(el('search').value.trim()).split(/\s+/);
  const source = el('source').value;
  const grade = el('level').value;
  const family = el('family').value;
  for (const summary of document.querySelectorAll('#scores .summary')) {
    const active = summary.dataset.id === family;
    summary.classList.toggle('active', active);
    summary.querySelector('.highlight').setAttribute('aria-pressed', String(active));
  }
  filtered = data.filter((r) => {
    if (!matchesSource(r, source)) return false;
    if (grade && !(family ? [family] : keys).some((k) => option(r, k).grade === grade)) return false;
    if (!query[0]) return true;
    const terms = norm(
      [
        r.title,
        ...externalKeys.map((k) => externalOption(r, k, choices[k]).name),
        r.ref,
        r.key + '.svg',
        option(r, 'im').code,
        words(option(r, 'bl').name),
        ...keys.flatMap((k) => [option(r, k).name, option(r, k).filename]),
      ].join(' '),
    );
    return query.every((token) => terms.includes(token));
  });
  const hint =
    filtered.length && collections[family]
      ? collections[family].name +
        ' · Opção ' +
        choices[family] +
        ' · Prévias em PNG do Flaticon. <a href="#flaticon">Ver termos e créditos</a>.'
      : filtered.length
        ? 'Use Ampliar para ver os detalhes. Os nomes sublinhados baixam o SVG. Icons Mind é uma prévia. Consulte os <a href="#legal">créditos de uso</a>.'
        : 'Ajuste os filtros ou limpe a busca.';
  el('status').innerHTML = `<strong>${filtered.length} de ${data.length} serviços</strong> · ${hint}`;
  el('cards').innerHTML = filtered.map((r, i) => card(r, i, family)).join('');
}

// A ampliação permite explorar os dois desenhos sem alterar os filtros da lista.
let zoomChoice;
function showPair() {
  const r = filtered[index];
  const family = el('zoomFamily').value;
  const external = !!collections[family];
  const { name, url } = external ? externalOption(r, family, zoomChoice) : option(r, family, zoomChoice);
  el('zoomTitle').textContent = r.title;
  el('reference').textContent = reference(r) + ' · SVG';
  el('zoomOriginal').src = imagePath(r, 'old');
  el('zoomIcon').hidden = external;
  el('zoomLocal').hidden = !external;
  el('zoomLocal').innerHTML = external ? renderExternalChoice(r, family, zoomChoice, 'large') : '';
  if (external) el('zoomIcon').removeAttribute('src');
  else el('zoomIcon').src = url;
  el('zoomNote').textContent = external
    ? collections[family].name +
      (localPNGs.has(slot(r, family, zoomChoice)) ? ' · PNG local nesta aba' : ' · Flaticon')
    : family === 'bl'
      ? words(name)
      : name;
  el('position').textContent = index + 1 + ' de ' + filtered.length;
  el('prev').disabled = el('next').disabled = filtered.length === 1;
  for (const b of document.querySelectorAll('#zoom [data-zoom]')) {
    b.setAttribute('aria-pressed', String(b.dataset.zoom === zoomChoice));
  }
}
el('zoomFamily').onchange = () => {
  zoomChoice = choices[el('zoomFamily').value];
  showPair();
};
for (const b of document.querySelectorAll('#zoom [data-zoom]')) {
  b.onclick = () => {
    zoomChoice = b.dataset.zoom;
    showPair();
  };
}
el('cards').onclick = (event) => {
  const button = event.target.closest('.enlarge');
  if (!button) return;
  index = Number(button.dataset.index);
  el('zoomFamily').value = el('family').value || (currentMode === 'old' ? 'ti' : currentMode);
  el('zoomFamily').onchange();
  el('zoom').showModal();
};
el('zoom').onclose = () => {
  if (!el('zoom').open) el('zoomLocal').replaceChildren();
};
el('prev').onclick = () => {
  index = (index + filtered.length - 1) % filtered.length;
  showPair();
};
el('next').onclick = () => {
  index = (index + 1) % filtered.length;
  showPair();
};
el('size').onchange = () =>
  document.body.style.setProperty('--size', parseInt(el('size').value, 10) + 'px');
el('search').oninput = draw;
for (const id of ['source', 'family', 'level']) el(id).onchange = draw;
init();
setUpExternal();
bindLocalPNG();
if (initialFamily === currentMode) el('family').value = currentMode;
el('family').onchange = () => {
  const k = el('family').value;
  if (collections[k] || collections[currentMode]) preview(k || 'old');
  draw();
};
preview(currentMode);
draw();
