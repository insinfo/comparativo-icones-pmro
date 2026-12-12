async function verify() {
  const check = (ok, label) => {
    if (!ok) throw Error(label);
  };
  const all = (selector) => [...document.querySelectorAll(selector)];
  const select = (key, value) => {
    el(key).value = value;
    el(key).dispatchEvent(new Event(key === 'search' ? 'input' : 'change'));
  };
  const decode = async (selector) => {
    const imgs = all(selector);
    check(
      imgs.every((img) => img.src.endsWith('.svg')),
      selector,
    );
    await Promise.all(imgs.map((img) => img.decode()));
  };
  const opened = new Set();
  const downloaded = new Set();
  const tab = (area, k, letter) =>
    document.querySelector('#' + area + ' [data-key="' + k + '"][data-variant="' + letter + '"]');
  const checkPlans = () => {
    for (const key of [...keys, ...externalKeys]) {
      const items = all('[data-plans="' + key + '"]');
      check(
        items.length === 2 && items[0].textContent === items[1].textContent,
        'totais sincronizados ' + key,
      );
      for (const item of items) {
        if (collections[key]) {
          check(item.textContent.includes(collections[key].total), 'catálogo ' + key);
          check(
            item.closest('button').textContent.includes('Grátis em PNG · Pago em SVG'),
            'formatos ' + key,
          );
        } else {
          const { free, paid } = inventories[key];
          check(
            item.children[0].textContent === 'Grátis' + free &&
              item.children[1].textContent === 'Pago' + paid,
            'planos ' + key,
          );
        }
        check(
          item.offsetWidth > 0 && item.scrollWidth <= item.clientWidth + 1,
          'largura dos totais ' + key,
        );
      }
    }
  };
  const checkState = async (letter) => {
    checkPlans();
    check(all('article .icons img').length === 720, '72 linhas de 10 vetores');
    await decode('article .icons img');
    for (const img of all('article .icons img')) opened.add(img.src);
    const links = all('article a[download]');
    check(links.length === 576, 'oito famílias com downloads');
    for (const a of links) {
      check(a.href === a.querySelector('img').src, 'destino do download');
      downloaded.add(a.download);
    }
    for (const k of keys) {
      const column = keys.indexOf(k) + 1;
      const counts = { A: 0, B: 0, C: 0 };
      for (const [i, row] of all('article .icons').entries()) {
        const file = data[i].key + '.svg';
        const dir = k + (letter === 'B' ? '-b' : '');
        const cell = row.children[column];
        check(cell.querySelector('img').src.endsWith('/' + dir + '/' + file), dir + '/' + file);
        const grade = (letter === 'B' ? data[i].gradesB : data[i].grades)[k];
        check(cell.querySelector('.grade').classList.contains(grade), 'nota ' + k);
        counts[grade]++;
      }
      const summary = document.querySelector('.summary[data-id="' + k + '"]');
      for (const grade of Object.keys(counts)) {
        check(
          Number(summary.querySelector('.counts .' + grade).textContent) === counts[grade],
          'contagem ' + k,
        );
      }
    }
  };
  check(all('#credits a[download]').length === 9, 'avisos');
  check(
    all('#modes [data-variant]').length === 18 && all('#scores [data-variant]').length === 18,
    'botões',
  );
  await checkState('A');
  for (const b of all('#modes [data-mode]')) {
    b.click();
    await decode('#preview img');
    check(
      all('#preview img').every((img, i) =>
        img.src.endsWith(
          imagePath(
            data.find((r) => r.key === quick[i]),
            b.dataset.mode,
          ),
        ),
      ),
      b.dataset.mode,
    );
  }
  for (const [area, letter] of [
    ['modes', 'B'],
    ['scores', 'A'],
  ]) {
    for (const k of keys) {
      const before = { ...choices };
      tab(area, k, letter).click();
      for (const section of ['modes', 'scores']) {
        check(tab(section, k, letter).getAttribute('aria-pressed') === 'true', 'sincronia ' + k);
      }
      check(
        keys.every((id) => id === k || choices[id] === before[id]),
        'independência ' + k,
      );
      check(
        all('#preview img').every((img, i) =>
          img.src.endsWith(
            imagePath(
              data.find((r) => r.key === quick[i]),
              k,
              letter,
            ),
          ),
        ),
        'prévia ' + k,
      );
    }
    await checkState(letter);
  }
  check(opened.size === 1368 && downloaded.size === 1152, 'arquivos A/B');
  select('family', 'lu');
  select('level', 'A');
  tab('scores', 'lu', 'B').click();
  check(all('article').length === data.filter((r) => r.gradesB.lu === 'A').length, 'filtro B');
  select('level', '');
  select('search', data[0].namesB.lu);
  check(all('article')[0].querySelector('h3').textContent === data[0].title, 'busca B');
  select('search', '');
  tab('modes', 'lu', 'A').click();
  for (const [key, value, n] of [
    ['source', 'svg', 61],
    ['family', 'ti', 61],
    ['level', 'C', 3],
    ['level', '', 61],
    ['source', 'redesenho', 11],
    ['source', 'home', 9],
    ['source', '', 72],
    ['search', 'iluminacao', 1],
    ['search', '', 72],
    ['level', 'A', 50],
    ['family', 'fa', 42],
    ['family', 'sl', 40],
    ['family', 'ph', 34],
    ['family', 'ui', 35],
    ['family', 'lu', 42],
    ['family', 'im', 42],
    ['family', 'bl', 50],
    ['family', 'ms', 41],
    ['level', '', 72],
    ['family', 'im', 72],
    ['source', 'redesenho', 11],
  ]) {
    select(key, value);
    check(all('article').length === n, key + value);
  }
  for (const size of [28, 45, 64, 96]) {
    select('size', size + ' px');
    check(
      all('.icons img').every(
        (img) => img.offsetWidth === size && getComputedStyle(img).objectFit === 'contain',
      ),
      'escala ' + size,
    );
    check(document.documentElement.scrollWidth <= innerWidth, 'largura ' + size);
  }
  all('.enlarge')[0].click();
  check(el('zoom').open && el('zoomFamily').value === 'im', 'ampliação');
  el('next').click();
  check(el('zoomTitle').textContent === filtered[1].title, 'próximo');
  el('prev').click();
  check(el('zoomTitle').textContent === filtered[0].title, 'anterior');
  for (const key of keys) {
    select('zoomFamily', key);
    for (const mode of ['B', 'A']) {
      document.querySelector('[data-zoom="' + mode + '"]').click();
      await decode('dialog img');
      check(el('zoomIcon').src.endsWith(imagePath(filtered[0], key, mode)), key);
      check(choices[key] === 'A', 'ampliação independente');
    }
  }
  check(el('zoom').scrollWidth <= el('zoom').clientWidth, 'diálogo');
  el('zoom').close();
  select('source', 'home');
  for (const k of externalKeys) {
    for (const [where, letter] of [
      ['externalModes', 'B'],
      ['externalScores', 'A'],
    ]) {
      tab(where, k, letter).click();
      check(el('family').value === k && el('level').disabled, 'coleção ' + k);
      check(all('#preview .png-slot').length === 9, 'atalhos PNG');
      check(all('#cards .png-slot').length === 27, 'três famílias por serviço');
      const thumbs = all('#preview img.remote');
      check(
        thumbs.length === 9 &&
          thumbs.every((img, i) => {
            const slug = flaticonLinks[quick[i]][k][letter === 'A' ? 0 : 1];
            const id = slug.split('_')[1];
            return (
              img.src ===
                'https://cdn-icons-png.flaticon.com/128/' +
                  Math.floor(Number(id) / 1000) +
                  '/' +
                  id +
                  '.png' &&
              img.closest('a').href === official(slug) &&
              img.loading === 'eager'
            );
          }),
        'miniaturas visíveis em ' + k + letter,
      );
      const rows = all('#cards .png-slot.pick img.remote');
      check(
        rows.length === 9 &&
          rows.every(
            (img, i) =>
              img.src === previewURL(flaticonLinks[filtered[i].key][k][letter === 'A' ? 0 : 1], 128),
          ),
        'alternativa por serviço',
      );
      check(
        all('.png-slot a').every((a) => a.hostname === 'www.flaticon.com' && !a.hasAttribute('download')),
        'link externo',
      );
      check(
        tab('externalScores', k, letter).getAttribute('aria-pressed') === 'true',
        'alternativa na comparação',
      );
      check(tab('externalModes', k, letter).getAttribute('aria-pressed') === 'true', 'alternativa na aba');
    }
  }
  for (const [key, k, id] of [
    ['diario-oficial', 'dr', 'newspaper_1389951'],
    ['execucao-orcamentaria', 'nh', 'budget_741744'],
    ['banco-emprego', 'ds', 'job-search_477906'],
  ]) {
    check(flaticonLinks[key][k][0] === id, 'exemplo ' + k);
  }
  for (const r of data)
    for (const k of externalKeys) {
      const pair = flaticonLinks[r.key][k];
      check(
        pair.length === 2 && pair[0] !== pair[1] && pair.every((t) => /^[a-z0-9-]+_\d+$/.test(t)),
        r.key + ' ' + k,
      );
    }
  checkPlans();
  const file = slot(filtered[0], 'ds', 'A');
  const mock = await new Promise((done) => document.createElement('canvas').toBlob(done, 'image/png'));
  await useLocalPNG(file, mock);
  check(all('.png-preview.local').length === 2, 'prévia local nas duas áreas');
  all('.enlarge')[0].click();
  check(el('zoomIcon').hidden && el('zoomFamily').value === 'ds', 'ampliação PNG');
  await el('zoomLocal').querySelector('img').decode();
  document.querySelector('[data-zoom="B"]').click();
  check(
    el('zoomLocal').querySelector('img.remote').src ===
      previewURL(flaticonLinks[filtered[0].key].ds[1], 512),
    'prévia ampliada B',
  );
  document.querySelector('[data-zoom="A"]').click();
  el('zoomLocal').querySelector('[data-remove]').click();
  check(!localPNGs.size && all('.png-preview.local').length === 0, 'remover PNG');
  const restored = el('zoomLocal').querySelector('img.remote');
  check(restored.src === previewURL(flaticonLinks[filtered[0].key].ds[0], 512), 'restaurar miniatura');
  restored.dispatchEvent(new Event('error'));
  check(restored.src === previewURL(flaticonLinks[filtered[0].key].ds[0], 256), 'resolução alternativa');
  restored.dispatchEvent(new Event('error'));
  check(el('zoomLocal').textContent.includes('Prévia indisponível'), 'falha de conexão');
  el('zoom').close();
  let rejected = false;
  try {
    await useLocalPNG(file, new Blob(['texto']));
  } catch {
    rejected = true;
  }
  check(rejected, 'rejeitar conteúdo inválido');
  check(document.documentElement.scrollWidth <= innerWidth, 'largura com Flaticon');
  select('family', 'lu');
  check(
    !el('level').disabled && !el('zoom').open && !all('#preview .png-slot, #cards .png-slot.pick').length,
    'voltar aos vetores',
  );

  return 'APROVADO';
}
verify()
  .then((result) => (document.title = result))
  .catch((e) => (document.title = 'ERRO ' + e.message));
