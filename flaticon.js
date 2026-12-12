'use strict';

const collections = {
  dr: {
    total: '102.921',
    name: 'Detailed Rounded Lineal',
    author: 'Magnific (Freepik)',
    page: 'detailed-rounded/lineal?author_id=1&type=standard',
    example: 'newspaper_1389951',
    title: 'Diário Oficial',
  },
  nh: {
    total: '2.517',
    name: 'Nhor Phai Lineal',
    author: 'Nhor Phai',
    page: 'nhor_phai/lineal?author_id=248&type=standard',
    example: 'budget_741744',
    title: 'Execução orçamentária',
  },
  ds: {
    total: '52.027',
    name: 'Detailed Straight Lineal',
    author: 'Magnific (Freepik)',
    page: 'detailed-straight/lineal?author_id=1&type=standard',
    example: 'job-search_477906',
    title: 'Banco de emprego',
  },
};

// Identificadores das páginas e miniaturas do Flaticon, em ordem A e B.
const flaticonLinks = {
  'andamento-processo': {
    dr: ['search_1323027', 'checklist_1810648'],
    nh: ['tracking_814985', 'folder_814643'],
    ds: ['erp_9071478', 'invoice_171096'],
  },
  'banco-emprego': {
    dr: ['curriculum-vitae_1672160', 'human-resources_271332'],
    nh: ['human-resources_1100593', 'manager_814649'],
    ds: ['job-search_477906', 'hierarchical-structure_477869'],
  },
  camara: {
    dr: ['government_2340731', 'bank_1322829'],
    nh: ['headquarters_2090326', 'property_2590485'],
    ds: ['building_561351', 'scale_1028573'],
  },
  campo: {
    dr: ['football_1231248', 'ball_833026'],
    nh: ['sports_635317', 'goal_1813864'],
    ds: ['soccer-field_928378', 'ball_209626'],
  },
  'centro-esportivo': {
    dr: ['ball_833026', 'football_1231248'],
    nh: ['sports_635317', 'swimming-pool_887351'],
    ds: ['ball_209626', 'team_232742'],
  },
  'classificacao-informacao': {
    dr: ['folder_3511450', 'checklist_1810648'],
    nh: ['folder_814643', 'book_814628'],
    ds: ['website_928508', 'stamp_9835438'],
  },
  'concorrencia-publica': {
    dr: ['agreement_3375267', 'auction_585513'],
    nh: ['agreement_2090422', 'trade_7051224'],
    ds: ['contract_1662559', 'contract_7316155'],
  },
  concurso: {
    dr: ['checklist_1810648', 'curriculum-vitae_1672160'],
    nh: ['study_1100585', 'school-material_635306'],
    ds: ['job-search_477906', 'visual-learning_13441832'],
  },
  conselhos: {
    dr: ['employees_271322', 'handshake_626831'],
    nh: ['network_815778', 'manager_814649'],
    ds: ['conversation_2892431', 'team_232742'],
  },
  'contra-cheque': {
    dr: ['invoice_3143048', 'payment-method_1067588'],
    nh: ['earnings_1100587', 'budget_741744'],
    ds: ['invoice_171096', 'cash_7438713'],
  },
  contratacoes: {
    dr: ['contract_3769311', 'handshake_2483352'],
    nh: ['agreement_2090422', 'folder_814643'],
    ds: ['contract_1662559', 'contract_10492929'],
  },
  'contrato-obras': {
    dr: ['building-plan_5024508', 'contract_3769311'],
    nh: ['property_2590485', 'agreement_2090422'],
    ds: ['contract_10492929', 'building_561351'],
  },
  'convenio-entrada': {
    dr: ['folder_2591928', 'agreement_3375267'],
    nh: ['folder_814643', 'agreement_2090422'],
    ds: ['folder_1058202', 'contract_1662559'],
  },
  'convenio-saida': {
    dr: ['folder_2591928', 'contract_3769311'],
    nh: ['folder_814643', 'agreement_2090422'],
    ds: ['folder_1679233', 'contract_7316155'],
  },
  'convenio-semrecurso': {
    dr: ['folder_3511450', 'folder_2591928'],
    nh: ['folder_814643', 'agreement_2090422'],
    ds: ['folder_4052983', 'stamp_9835438'],
  },
  creche: {
    dr: ['house_3677109', 'school_183401'],
    nh: ['house_2590405', 'school-material_635306'],
    ds: ['house_3014148', 'school-material_3039252'],
  },
  credores: {
    dr: ['money-bag_734069', 'money_589755'],
    nh: ['earnings_1100587', 'manager_814649'],
    ds: ['brokerage_7028081', 'cash_7438713'],
  },
  'dados-abertos': {
    dr: ['folder_2591928', 'search_1323027'],
    nh: ['api_2289211', 'network_815778'],
    ds: ['erp_9071478', 'folder_1058202'],
  },
  despesas: {
    dr: ['payment-method_1067588', 'money-transfer_625563'],
    nh: ['budget_741744', 'earnings_1100587'],
    ds: ['cash_7438713', 'invoice_162672'],
  },
  'diarias-passagens': {
    dr: ['calendar_8356914', 'bus_1042317'],
    nh: ['tracking_814985', 'rent-a-car_887323'],
    ds: ['boarding-pass_10504936', 'double-decker-bus_523617'],
  },
  'diario-oficial': {
    dr: ['newspaper_1389951', 'newspaper_719651'],
    nh: ['book_814628', 'flyer_741964'],
    ds: ['paper-work_399570', 'website_928508'],
  },
  'emendas-impositivas': {
    dr: ['contract_3769311', 'invoice_3143048'],
    nh: ['budget_741744', 'folder_814643'],
    ds: ['paper-work_399570', 'invoice_171096'],
  },
  escola: {
    dr: ['classroom_4710692', 'school_183401'],
    nh: ['school-material_635306', 'study_1100585'],
    ds: ['visual-learning_13441832', 'school-material_3039252'],
  },
  esf: {
    dr: ['health-care_437920', 'hospital-sign_883388'],
    nh: ['stay-at-home_3035058', 'nurse_635329'],
    ds: ['doctor_6757462', 'medical-team_5038402'],
  },
  estadio: {
    dr: ['football_1231248', 'ball_833026'],
    nh: ['sports_635317', 'headquarters_2090326'],
    ds: ['ball_209626', 'soccer-field_928378'],
  },
  'estrutura-organizacional': {
    dr: ['human-resources_271332', 'government_2340731'],
    nh: ['network_815778', 'manager_814649'],
    ds: ['hierarchical-structure_477869', 'structure_1058199'],
  },
  'estrutura-prefeitura': {
    dr: ['government_2340731', 'building_2187941'],
    nh: ['headquarters_2090326', 'network_815778'],
    ds: ['structure_1058199', 'hierarchical-structure_477869'],
  },
  'eventos-requerimento': {
    dr: ['calendar_1375361', 'calendar_8356914'],
    nh: ['flyer_741964', 'folder_814643'],
    ds: ['presentation_8387636', 'stamp_9835438'],
  },
  'execucao-orcamentaria': {
    dr: ['money-bag_734069', 'bar-chart_4646012'],
    nh: ['budget_741744', 'graph_737780'],
    ds: ['calculator_1086870', 'bar-chart_1080027'],
  },
  'fala-cidadao': {
    dr: ['recommendation-letter_12930968', 'human-resources_271332'],
    nh: ['message_814638', 'human-resources_1100593'],
    ds: ['conversation_2892431', 'witness_9835449'],
  },
  'fiscal-contrato': {
    dr: ['search_1323027', 'contract_3769311'],
    nh: ['evidence_2322942', 'agreement_2090422'],
    ds: ['contract_7316155', 'job-search_477906'],
  },
  'forum-orcamento': {
    dr: ['balance-scale_4646093', 'money-bag_478504'],
    nh: ['message_814638', 'graph_737780'],
    ds: ['conversation_2892431', 'presentation_8387636'],
  },
  froc: {
    dr: ['open-book_212811', 'education_1763712'],
    nh: ['flyer_741964', 'idea_635307'],
    ds: ['books_4487647', 'presentation_8387636'],
  },
  'gestao-pessoas': {
    dr: ['employees_271322', 'curriculum-vitae_1672160'],
    nh: ['human-resources_1100593', 'manager_814649'],
    ds: ['team_232742', 'teamwork_586352'],
  },
  ginasio: {
    dr: ['building_2187941', 'ball_833026'],
    nh: ['sports_635317', 'headquarters_2090326'],
    ds: ['building_561351', 'ball_209626'],
  },
  governanca: {
    dr: ['government_2340731', 'human-resources_271332'],
    nh: ['automation_2289213', 'network_815778'],
    ds: ['erp_9071478', 'hierarchical-structure_477869'],
  },
  'guia-covid': {
    dr: ['heart-rate_832700', 'hospital_533755'],
    nh: ['epidemic_2720435', 'book_814628'],
    ds: ['doctor_6757462', 'medicine_4706789'],
  },
  'lei-organica': {
    dr: ['law_756669', 'law_5622668'],
    nh: ['book_814628', 'evidence_2322942'],
    ds: ['law-book_9835410', 'stamp_9835438'],
  },
  'leis-codigos': {
    dr: ['open-book_212811', 'law_756669'],
    nh: ['book_814628', 'folder_814643'],
    ds: ['law-book_9835410', 'books_4487647'],
  },
  'leis-tributos': {
    dr: ['balance-scale_4646093', 'bank_1322829'],
    nh: ['budget_741744', 'earnings_1100587'],
    ds: ['scale_1028573', 'invoice_171096'],
  },
  leis: {
    dr: ['law_756669', 'law_5622668'],
    nh: ['evidence_2322942', 'book_814628'],
    ds: ['law-book_9835410', 'scale_1028573'],
  },
  licitacao: {
    dr: ['auction_1322796', 'auction_585513'],
    nh: ['agreement_2090422', 'trade_7051224'],
    ds: ['contract_1662559', 'scale_1028573'],
  },
  manutencao: {
    dr: ['tools_2020398', 'easy-maintenance_4497559'],
    nh: ['automation_2289213', 'car-services_7050491'],
    ds: ['repair-tools_4357674', 'maintenance_1045535'],
  },
  'nota-fiscal': {
    dr: ['invoice_3143048', 'invoice_1585172'],
    nh: ['order_814987', 'budget_741744'],
    ds: ['invoice_171096', 'invoice_162672'],
  },
  notificacao: {
    dr: ['notification_583940', 'notification_3820104'],
    nh: ['message_814638', 'reception-bell_887346'],
    ds: ['push-notification_7411560', 'alarm_1744567'],
  },
  orcamentos: {
    dr: ['money-bag_1672183', 'money-bag_734069'],
    nh: ['budget_741744', 'investment_741774'],
    ds: ['calculator_1086870', 'bar-chart_1080027'],
  },
  parcerias: {
    dr: ['handshake_1786971', 'agreement_3375267'],
    nh: ['agreement_2090422', 'network_815778'],
    ds: ['teamwork_586352', 'contract_1662559'],
  },
  'parque-cidade': {
    dr: ['tree_1648621', 'forest_301360'],
    nh: ['photo_814653', 'sports_635317'],
    ds: ['park_833187', 'forest_710783'],
  },
  'perguntas-respostas': {
    dr: ['search_1323027', 'recommendation-letter_12930968'],
    nh: ['message_814638', 'book_814628'],
    ds: ['question-mark_5184643', 'conversation_2892431'],
  },
  'prestacao-contas': {
    dr: ['invoice_534379', 'bar-chart_4646012'],
    nh: ['graph_737780', 'budget_741744'],
    ds: ['invoice_171096', 'presentation_8387636'],
  },
  previdencia: {
    dr: ['shield_4645982', 'piggy-bank_1026125'],
    nh: ['investment_741774', 'investment_1539927'],
    ds: ['family-law_10642225', 'investment_9304653'],
  },
  radar: {
    dr: ['search_1375160', 'search_1431247'],
    nh: ['tracking_814985', 'rent-a-car_887323'],
    ds: ['speedometer_543673', 'chronometer_193846'],
  },
  'receitas-publicas': {
    dr: ['bar-chart_4646012', 'growth_938319'],
    nh: ['progress_1813909', 'graph_737780'],
    ds: ['bar-chart_1080027', 'line-chart_1080025'],
  },
  receitas: {
    dr: ['money-bag_478504', 'money-bag_734069'],
    nh: ['earnings_1100587', 'investment_741774'],
    ds: ['cash_7438713', 'cash-register_478175'],
  },
  'regulamentacao-lai': {
    dr: ['contract_3769311', 'law_756669'],
    nh: ['book_814628', 'folder_814643'],
    ds: ['law-book_9835410', 'contract_10492929'],
  },
  relatorios: {
    dr: ['analytics_1822140', 'bar-chart_478544'],
    nh: ['graph_737780', 'progress_1813909'],
    ds: ['chart_5396970', 'bar-chart_1080027'],
  },
  repasses: {
    dr: ['money-transfer_625563', 'payment-method_1067588'],
    nh: ['trade_7051224', 'investment_741774'],
    ds: ['invoice_171096', 'brokerage_7028081'],
  },
  'representacoes-mp': {
    dr: ['judge_4085532', 'balance-scale_4646093'],
    nh: ['evidence_2322942', 'book_814628'],
    ds: ['scale_1028573', 'witness_9835449'],
  },
  sancionada: {
    dr: ['folder_3511450', 'law_5622668'],
    nh: ['evidence_2322942', 'folder_814643'],
    ds: ['scale_1028573', 'stamp_9835438'],
  },
  siafic: {
    dr: ['analytics_1822140', 'invoice_534379'],
    nh: ['graph_737780', 'api_2289211'],
    ds: ['erp_9071478', 'line-chart_1080025'],
  },
  unidades: {
    dr: ['building_244968', 'building_2187941'],
    nh: ['headquarters_2090326', 'property_2590485'],
    ds: ['building_561351', 'building_1574506'],
  },
  'agua-esgoto': {
    dr: ['water-drop_418960', 'water-drop_3105761'],
    nh: ['hand-washing_3035035', 'hand-washing_3035006'],
    ds: ['drop_11172917', 'waves_4545833'],
  },
  'iluminacao-publica': {
    dr: ['light-bulb_4151141', 'lighting_1456733'],
    nh: ['idea_635307', 'lamp_814645'],
    ds: ['light-bulb_162700', 'bulb_420107'],
  },
  'habitacao-iptu': {
    dr: ['house_3677109', 'building-plan_5024508'],
    nh: ['house_2590405', 'house_2590491'],
    ds: ['house_3014148', 'house_8084569'],
  },
  'protocolo-geral': {
    dr: ['checklist_1810648', 'folder_3511450'],
    nh: ['folder_814643', 'tracking_814985'],
    ds: ['paper-work_399570', 'stamp_9835438'],
  },
  'eventos-feriados': {
    dr: ['calendar_1375361', 'calendar_8356914'],
    nh: ['calendar_635315', 'flyer_741964'],
    ds: ['alarm_1744567', 'chronometer_193846'],
  },
  'plantao-farmacia': {
    dr: ['pills_898676', 'hospital-sign_883388'],
    nh: ['pills_887931', 'hand-washing_3035026'],
    ds: ['pills-bottle_392615', 'medicine_4706789'],
  },
  'transporte-publico': {
    dr: ['bus_1042317', 'bus_1061237'],
    nh: ['school-bus_635312', 'rent-a-car_887323'],
    ds: ['bus_1349258', 'double-decker-bus_523617'],
  },
  'matricula-escolar': {
    dr: ['education_1763712', 'school-material_1885628'],
    nh: ['study_1100585', 'school-material_635306'],
    ds: ['visual-learning_13441832', 'school-material_3039252'],
  },
  'unidades-escolares': {
    dr: ['school_183401', 'classroom_4710692'],
    nh: ['school_635302', 'study_1100585'],
    ds: ['visual-learning_13441832', 'school-material_3039252'],
  },
  'unidades-saude': {
    dr: ['hospital_172243', 'hospital_734847'],
    nh: ['stay-at-home_3035058', 'nurse_635329'],
    ds: ['medical-team_5038402', 'building_561351'],
  },
  'tran-informacao': {
    dr: ['search_1323027', 'open-book_212811'],
    nh: ['message_814638', 'idea_635307'],
    ds: ['question-mark_5184643', 'technical-support_9782566'],
  },
};

const externalKeys = Object.keys(collections);
const localPNGs = new Map();
const slot = (r, k, v) => [r.key, k, v].join('/');
const official = (slug) => 'https://www.flaticon.com/free-icon/' + slug;
const familyURL = (k) => 'https://www.flaticon.com/authors/' + collections[k].page;
const openLink = (url, text, arrow = true) =>
  `<a target="_blank" rel="noopener noreferrer" href="${url}">${text}${arrow ? ' ↗' : ''}</a>`;

function previewURL(slug, size) {
  const id = slug.split('_')[1];
  return `https://cdn-icons-png.flaticon.com/${size}/${id.slice(0, -3)}/${id}.png`;
}

function externalOption(r, k, v) {
  const slug = flaticonLinks[r.key][k][v === 'A' ? 0 : 1];
  const name = slug.split('_')[0].replaceAll('-', ' ');
  return { name, url: official(slug), slug, local: localPNGs.get(slot(r, k, v)) };
}

function renderExternalChoice(r, k, v, context) {
  const { name, url, slug, local } = externalOption(r, k, v);
  const label = collections[k].name + ' · ' + v + ' · ' + r.title;
  const file = slot(r, k, v);
  const large = context === 'large';
  const src = local || previewURL(slug, large ? 512 : 128);
  const picture = `<img class="png-preview ${local ? 'local' : 'remote'}" alt="${local ? 'PNG local' : name} · ${label}" src="${src}" referrerpolicy="no-referrer" loading="${context === 'line' ? 'lazy' : 'eager'}">`;
  const active = context === 'line' && el('family').value === k;
  return `<div class="png-slot ${context}${active ? ' pick' : ''}" data-collection="${k}">
    ${local ? picture : openLink(url, picture, false)}
    <div class="png-text">
      ${context === 'line' ? '<b>' + collections[k].name + ' · ' + v + '</b>' : ''}
      ${context === 'quick' ? '<strong>' + r.title + '</strong>' : ''}
      ${openLink(url, name)}
      ${local ? '<small>PNG local</small>' : ''}
    </div>
    ${
      large
        ? `<div class="png-actions">
      <button data-file="${file}" aria-label="Escolher PNG para ${label}">${local ? 'Trocar PNG' : 'Usar PNG local'}</button>
      ${local ? '<button data-remove="' + file + '" aria-label="Remover PNG de ' + label + '">×</button>' : ''}
    </div>`
        : ''
    }
  </div>`;
}

function handlePreviewError(event) {
  const img = event.target;
  if (!img.matches?.('.png-preview.remote')) return;
  if (!img.dataset.retried) {
    img.dataset.retried = 'true';
    img.src = img.src.replace(/\/(128|512)\//, '/256/');
    return;
  }
  img.parentElement.textContent = 'Prévia indisponível · Ver no Flaticon ↗';
}

function setUpExternal() {
  document.addEventListener('error', handlePreviewError, true);
  for (const k of externalKeys) {
    const { name, author, example, title, total } = collections[k];
    el('zoomFamily').add(new Option(name + ' · PNG', k));
    el('family').add(new Option(name, k));
    for (const id of ['externalModes', 'externalScores']) {
      el(id).insertAdjacentHTML(
        'beforeend',
        `<div class="family-tab">
        <button class="label" data-external="${k}" aria-pressed="false"><span class="collection-heading">${name} <span data-plans="${k}" title="Total da coleção, sem divisão por plano">${total} no catálogo</span></span>
        <small>Flaticon · Grátis em PNG · Pago em SVG</small></button>
        ${switcher(k)}
      </div>`,
      );
    }
    el('flaticonCredits').insertAdjacentHTML(
      'beforeend',
      `
      <div><strong>${openLink(familyURL(k), name)}</strong><span>${total} ícones no catálogo</span><span>Ícones de ${author} no Flaticon</span>
      ${openLink(official(example), title)}</div>`,
    );
  }
  for (const id of ['externalModes', 'externalScores']) {
    el(id).onclick = (event) => {
      const button = event.target.closest('[data-external]');
      if (button) selectExternal(button.dataset.external);
      else changeVariant(event);
    };
  }
}

function selectExternal(k) {
  el('family').value = k;
  preview(k);
  draw();
}

function renderExternalRows() {
  const k = el('family').value;
  const external = !!collections[k];
  el('externalInfo').hidden = !external;
  el('level').disabled = external;
  if (external) el('level').value = '';
  for (const btn of el('externalScores').querySelectorAll('[data-external]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.external === k));
    btn.parentElement.classList.toggle('active', btn.dataset.external === k);
  }
}

function refreshPNG(file) {
  const [key, k, v] = file.split('/');
  const r = data.find((row) => row.key === key);
  if (currentMode === k && choices[k] === v) preview(k);
  const row = el('cards').querySelector('[data-ref="' + key + '"] .png-slot[data-collection="' + k + '"]');
  if (row && choices[k] === v) row.outerHTML = renderExternalChoice(r, k, v, 'line');
  if (el('zoom').open) showPair();
}

// O PNG fica só na memória desta aba. Nenhuma requisição de envio é feita.
async function useLocalPNG(file, blob) {
  const header = new Uint8Array(await blob.slice(0, 8).arrayBuffer());
  if (![137, 80, 78, 71, 13, 10, 26, 10].every((byte, i) => header[i] === byte))
    throw Error('Escolha um arquivo PNG válido.');
  const url = URL.createObjectURL(new Blob([blob], { type: 'image/png' }));
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw Error('Não foi possível abrir este PNG.');
  }
  if (localPNGs.has(file)) URL.revokeObjectURL(localPNGs.get(file));
  localPNGs.set(file, url);
  refreshPNG(file);
}

function bindLocalPNG() {
  const input = el('localFile');
  document.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-file],button[data-remove]');
    if (!button) return;
    const file = button.dataset.remove;
    if (file) {
      URL.revokeObjectURL(localPNGs.get(file));
      localPNGs.delete(file);
      refreshPNG(file);
    } else {
      input.dataset.target = button.dataset.file;
      input.value = '';
      input.click();
    }
  });
  input.onchange = async () => {
    const blob = input.files[0];
    if (!blob) return;
    try {
      await useLocalPNG(input.dataset.target, blob);
    } catch (error) {
      window.alert(error.message);
    } finally {
      input.value = '';
    }
  };
}
