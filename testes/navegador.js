async function verify() {
  const check = (ok, label) => { if (!ok) throw Error(label); };
  const all = selector => [...document.querySelectorAll(selector)];
  const select = (key, value) => {
    el(key).value = value;
    el(key).dispatchEvent(new Event(key === 'search' ? 'input' : 'change'));
  };
  const decode = async selector => {
    const imgs = all(selector);
    check(imgs.every(img => img.src.endsWith('.svg')), selector);
    await Promise.all(imgs.map(img => img.decode()));
  };
  check(all('article img').length === 792, '792 vetores');
  await decode('article img');
  const links = all('article a[download]');
  check(new Set(links.map(a => a.download)).size === 648, 'downloads');
  check(links.every(a => a.href === a.querySelector('img')?.src || a.href === a.previousElementSibling?.src), 'destinos');
  check(all('#credits a[download]').length === 9, 'avisos');
  for (const b of all('#modes [data-mode]')) {
    b.click();
    await decode('#preview img');
    check(all('#preview img').every((img, i) =>
      img.src.endsWith(imagePath(data.find(r => r.key === quick[i]), b.dataset.mode))), b.dataset.mode);
  }
  for (const [key, value, n] of [
    ['source','svg',61], ['family','ti',61], ['level','C',3], ['level','',61],
    ['source','redesenho',11], ['source','home',9], ['source','',72],
    ['search','iluminacao',1], ['search','',72], ['level','A',50], ['family','fa',42],
    ['family','sl',40], ['family','ph',34], ['family','ui',35], ['family','lu',42],
    ['family','im',42], ['family','bl',50], ['family','ms',41], ['level','',72],
    ['family','im',72], ['source','redesenho',11]
  ]) {
    select(key,value);
    check(all('article').length === n, key + value);
  }
  for (const size of [28,45,64,96]) {
    select('size',size+' px');
    check(all('.icons img').every(img => img.offsetWidth === size && getComputedStyle(img).objectFit === 'contain'), 'escala '+size);
    check(document.documentElement.scrollWidth <= innerWidth,'largura '+size);
  }
  all('.enlarge')[0].click();
  check(el('zoom').open && el('zoomFamily').value === 'im','ampliação');
  el('next').click();
  check(el('zoomTitle').textContent === filtered[1].title,'próximo');
  el('prev').click();
  check(el('zoomTitle').textContent === filtered[0].title,'anterior');
  for (const key of [...keys, 'alt','im']) {
    select('zoomFamily',key);
    await decode('dialog img');
    check(el('zoomIcon').src.endsWith(imagePath(filtered[0],key)),key);
  }
  check(el('zoom').scrollWidth <= el('zoom').clientWidth,'diálogo');
  return 'APROVADO';
}
verify().then(result => document.title=result).catch(e => document.title='ERRO ' + e.message);
