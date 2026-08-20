// dados vindos de db.js (carregado antes deste arquivo no index.html)

/* ───────────────────────────────────────────────────
   CAMADA DE DADOS — tudo derivado de db.js
─────────────────────────────────────────────────── */
const PALETA = ['#e8c468', '#5b9cf6', '#60e8b0', '#e86888', '#b48bf2'];

const CORES = Object.fromEntries(
  db.cursos.map((c, i) => [c.nome, {
    line: PALETA[i % PALETA.length],
    bg: hexToRgba(PALETA[i % PALETA.length], 0.14),
  }])
);

const CURSOS = db.cursos.map(c => c.nome);

/* registros achatados: curso × ano × modalidade de cota */
const REGISTROS = db.cursos.flatMap(curso =>
  curso.cotas.flatMap(cota =>
    cota.tipoCota.map(t => ({
      cursoId: curso.id,
      curso: curso.nome,
      modalidade: curso.modalidade,
      ano: cota.ano,
      anoNum: parseInt(cota.ano, 10),
      local: cota.local ?? '—',
      turno: cota.turno ?? '—',
      tipo: t.tipo,
      vagas: t.vagas ?? null,
      candidatos: t.candidatos ?? null,
      notaMinima: t.notaMinima ?? null,
      ratio: t.vagas && t.candidatos ? +(t.candidatos / t.vagas).toFixed(2) : null,
    }))
  )
);

const ANOS = [...new Set(REGISTROS.map(r => r.ano))].sort();
const ORDEM_COTAS = ['Total', 'Universal', 'Escola Pública', 'Escola Pública - Negros', 'Negros', 'PcD'];
const TIPOS = [...new Set(REGISTROS.map(r => r.tipo))]
  .sort((a, b) => idx(ORDEM_COTAS, a) - idx(ORDEM_COTAS, b));

const SALARIOS = db.cursos.flatMap(c =>
  c.salariosAtuais.map(s => ({ curso: c.nome, ...s }))
);

/* estado da interface */
const estado = {
  cota: TIPOS.includes('Escola Pública') ? 'Escola Pública' : TIPOS[0],
  ano: ANOS[ANOS.length - 1],
  filtroCurso: 'all',
  filtroCota: 'all',
  busca: '',
  ordem: { key: 'ano', dir: 'asc' },
};

/* ───────────────────────────────────────────────────
   UTILITÁRIOS
─────────────────────────────────────────────────── */
function idx(arr, v) { const i = arr.indexOf(v); return i === -1 ? 99 : i; }
function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
const num = v => v === null || v === undefined ? '—' : v.toLocaleString('pt-BR');
const brl = v => v === null || v === undefined ? '—' : 'R$ ' + v.toLocaleString('pt-BR');
const media = arr => arr.length ? +(arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : null;
const desvio = arr => {
  if (arr.length < 2) return null;
  const m = arr.reduce((a, b) => a + b, 0) / arr.length;
  return +Math.sqrt(arr.reduce((a, v) => a + (v - m) ** 2, 0) / arr.length).toFixed(2);
};
const porCotaCurso = (curso, tipo, campo) =>
  ANOS.map(ano => {
    const r = REGISTROS.find(x => x.curso === curso && x.ano === ano && x.tipo === tipo);
    return r ? r[campo] : null;
  });
const validos = arr => arr.filter(v => typeof v === 'number');

/* ───────────────────────────────────────────────────
   BASE DE OPÇÕES DE CHART.JS
─────────────────────────────────────────────────── */
Chart.defaults.color = '#7a8299';
Chart.defaults.font.family = 'DM Sans';

function eixos(tituloY, { moeda = false } = {}) {
  return {
    x: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { font: { family: 'JetBrains Mono', size: 11 } },
    },
    y: {
      title: { display: true, text: tituloY, font: { family: 'DM Sans', size: 12 } },
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: {
        font: { family: 'JetBrains Mono', size: 11 },
        callback: v => moeda ? 'R$ ' + v.toLocaleString('pt-BR') : v.toLocaleString('pt-BR'),
      },
      beginAtZero: true,
    },
  };
}

const tooltipBase = {
  backgroundColor: '#1c2232',
  borderColor: 'rgba(255,255,255,0.08)',
  borderWidth: 1,
  titleColor: '#e8eaf0',
  bodyColor: '#c3c9d8',
  titleFont: { family: 'JetBrains Mono', size: 12 },
  bodyFont: { family: 'DM Sans', size: 13 },
  padding: 14,
};

/* ───────────────────────────────────────────────────
   GRÁFICOS
─────────────────────────────────────────────────── */
let ratioChart, notaChart, cotaChart, salarioChart;

function serieLinha(curso, campo) {
  return {
    label: curso,
    data: porCotaCurso(curso, estado.cota, campo),
    borderColor: CORES[curso].line,
    backgroundColor: CORES[curso].bg,
    borderWidth: 2.5,
    pointBackgroundColor: CORES[curso].line,
    pointBorderColor: '#1c2232',
    pointBorderWidth: 2,
    pointRadius: 4,
    pointHoverRadius: 8,
    cubicInterpolationMode: 'monotone',
    spanGaps: true,
  };
}

function buildRatioChart() {
  ratioChart = new Chart(document.getElementById('ratioChart'), {
    type: 'line',
    data: { labels: ANOS, datasets: CURSOS.map(c => serieLinha(c, 'ratio')) },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipBase,
          callbacks: {
            label: ctx => {
              const r = REGISTROS.find(x => x.curso === ctx.dataset.label && x.ano === ctx.label && x.tipo === estado.cota);
              if (!r || r.ratio === null) return ` ${ctx.dataset.label}: sem dado`;
              return ` ${ctx.dataset.label}: ${r.ratio} cand./vaga (${num(r.candidatos)} cand. / ${num(r.vagas)} vagas)`;
            },
          },
        },
      },
      scales: eixos('Candidatos por vaga'),
    },
  });
  buildLegend(ratioChart);
}

function buildLegend(chart) {
  const el = document.getElementById('ratioLegend');
  el.innerHTML = '';
  CURSOS.forEach((curso, i) => {
    const item = document.createElement('div');
    item.className = 'legend-item';
    item.innerHTML = `<div class="legend-line" style="background:${CORES[curso].line}"></div><span>${curso}</span>`;
    item.addEventListener('click', () => {
      const meta = chart.getDatasetMeta(i);
      meta.hidden = !meta.hidden;
      item.style.opacity = meta.hidden ? '0.35' : '1';
      chart.update();
    });
    el.appendChild(item);
  });
}

function buildNotaChart() {
  notaChart = new Chart(document.getElementById('notaChart'), {
    type: 'line',
    data: { labels: ANOS, datasets: CURSOS.map(c => serieLinha(c, 'notaMinima')) },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: true, labels: { usePointStyle: true, boxWidth: 8 } },
        tooltip: {
          ...tooltipBase,
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y === null ? 'sem dado' : num(ctx.parsed.y) + ' pts'}` },
        },
      },
      scales: eixos('Nota mínima (pontos)'),
    },
  });
}

function dadosPorCota(ano) {
  return {
    labels: TIPOS,
    datasets: CURSOS.flatMap((curso, i) => {
      const get = campo => TIPOS.map(t => {
        const r = REGISTROS.find(x => x.curso === curso && x.ano === ano && x.tipo === t);
        return r ? r[campo] : null;
      });
      return [
        {
          label: `${curso} · vagas`,
          data: get('vagas'),
          backgroundColor: hexToRgba(CORES[curso].line, 0.45),
          borderColor: CORES[curso].line,
          borderWidth: 1,
          borderRadius: 4,
        },
        {
          label: `${curso} · candidatos`,
          data: get('candidatos'),
          backgroundColor: CORES[curso].line,
          borderRadius: 4,
        },
      ];
    }),
  };
}

function buildCotaChart() {
  cotaChart = new Chart(document.getElementById('cotaChart'), {
    type: 'bar',
    data: dadosPorCota(estado.ano),
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { usePointStyle: true, boxWidth: 8, font: { size: 11 } } },
        tooltip: { ...tooltipBase, callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y === null ? 'sem dado' : num(ctx.parsed.y)}` } },
      },
      scales: (() => {
        const s = eixos('Pessoas (escala log)');
        s.y.type = 'logarithmic';
        s.y.beginAtZero = false;
        s.x.ticks.maxRotation = 40;
        return s;
      })(),
    },
  });
}

function buildSalarioChart() {
  const itens = [...SALARIOS].sort((a, b) => b.salario - a.salario);
  salarioChart = new Chart(document.getElementById('salarioChart'), {
    type: 'bar',
    data: {
      labels: itens.map(s => s.cargo),
      datasets: [{
        label: 'Salário de referência',
        data: itens.map(s => s.salario),
        backgroundColor: itens.map(s => CORES[s.curso].line),
        borderRadius: 6,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { left: 4 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...tooltipBase,
          callbacks: {
            title: ctx => itens[ctx[0].dataIndex].cargo,
            label: ctx => ` ${itens[ctx.dataIndex].curso}: ${brl(ctx.parsed.x)}`,
            afterLabel: ctx => itens[ctx.dataIndex].referencia,
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { callback: v => 'R$ ' + v.toLocaleString('pt-BR'), font: { family: 'JetBrains Mono', size: 11 } },
          beginAtZero: true,
        },
        y: {
          grid: { display: false },
          ticks: {
            font: { size: 11 },
            crossAlign: 'far',
            callback(value) {
              const texto = this.getLabelForValue(value);
              const [cargo, resto] = texto.split(' (');
              return resto ? [cargo, '(' + resto] : cargo;
            },
          },
        },
      },
    },
  });
}

/* ───────────────────────────────────────────────────
   HERO + KPIs
─────────────────────────────────────────────────── */
function buildHero() {
  const stats = [
    { num: ANOS.length, label: 'Anos' },
    { num: CURSOS.length, label: 'Cursos' },
    { num: TIPOS.length, label: 'Modalidades' },
    { num: REGISTROS.length, label: 'Registros' },
  ];
  document.getElementById('heroStats').innerHTML = stats.map(s =>
    `<div class="stat-chip"><span class="stat-num">${s.num}</span><span class="stat-label">${s.label}</span></div>`
  ).join('');
}

function resumoCurso(curso) {
  const regs = REGISTROS.filter(r => r.curso === curso && r.tipo === estado.cota);
  const ratios = validos(regs.map(r => r.ratio));
  const notas = validos(regs.map(r => r.notaMinima));
  const primeiro = regs.find(r => r.ratio !== null);
  const ultimo = [...regs].reverse().find(r => r.ratio !== null);
  return {
    curso,
    mediaRatio: media(ratios),
    maxRatio: ratios.length ? Math.max(...ratios) : null,
    dp: desvio(ratios),
    mediaNota: notas.length ? Math.round(media(notas)) : null,
    maxNota: notas.length ? Math.max(...notas) : null,
    vagasTotais: validos(regs.map(r => r.vagas)).reduce((a, b) => a + b, 0),
    candidatosTotais: validos(regs.map(r => r.candidatos)).reduce((a, b) => a + b, 0),
    variacao: primeiro && ultimo && primeiro !== ultimo
      ? +(((ultimo.ratio / primeiro.ratio) - 1) * 100).toFixed(1)
      : null,
    primeiro, ultimo,
  };
}

function renderKpis() {
  const grid = document.getElementById('kpiGrid');
  grid.innerHTML = CURSOS.map(curso => {
    const s = resumoCurso(curso);
    const cor = CORES[curso].line;
    const sinal = s.variacao === null ? '' : (s.variacao >= 0 ? '+' : '');
    return `
      <div class="col-lg-6">
        <div class="kpi-card" style="--kpi:${cor}">
          <div class="kpi-head">
            <span class="pill" style="background:${CORES[curso].bg};color:${cor};border:1px solid ${cor}40">${curso}</span>
            <span class="kpi-mod">${db.cursos.find(c => c.nome === curso).modalidade}</span>
          </div>
          <div class="kpi-row">
            <div><span class="kpi-num">${s.mediaRatio ?? '—'}</span><span class="kpi-label">Média cand./vaga</span></div>
            <div><span class="kpi-num">${s.maxRatio ?? '—'}</span><span class="kpi-label">Pico cand./vaga</span></div>
            <div><span class="kpi-num">${num(s.mediaNota)}</span><span class="kpi-label">Nota média de corte</span></div>
            <div><span class="kpi-num">${s.variacao === null ? '—' : sinal + s.variacao + '%'}</span><span class="kpi-label">Variação ${s.primeiro?.ano}→${s.ultimo?.ano}</span></div>
          </div>
          <p class="kpi-foot">${num(s.vagasTotais)} vagas e ${num(s.candidatosTotais)} candidatos somados na modalidade <strong>${estado.cota}</strong> · desvio padrão ${s.dp ?? '—'}</p>
        </div>
      </div>`;
  }).join('');
}

/* ───────────────────────────────────────────────────
   TABELAS
─────────────────────────────────────────────────── */
function linhasFiltradas() {
  const termo = estado.busca.trim().toLowerCase();
  const rows = REGISTROS.filter(r =>
    (estado.filtroCurso === 'all' || r.curso === estado.filtroCurso) &&
    (estado.filtroCota === 'all' || r.tipo === estado.filtroCota) &&
    (!termo || `${r.ano} ${r.curso} ${r.tipo} ${r.turno} ${r.local}`.toLowerCase().includes(termo))
  );

  const { key, dir } = estado.ordem;
  const mult = dir === 'asc' ? 1 : -1;
  return rows.sort((a, b) => {
    const va = a[key], vb = b[key];
    if (va === null) return 1;
    if (vb === null) return -1;
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * mult;
    return String(va).localeCompare(String(vb), 'pt-BR') * mult;
  });
}

function renderTable() {
  const rows = linhasFiltradas();
  const maxRatio = Math.max(...validos(REGISTROS.map(r => r.ratio)), 1);

  document.getElementById('tableBody').innerHTML = rows.length ? rows.map(r => {
    const cor = CORES[r.curso].line;
    const pct = r.ratio === null ? 0 : Math.round((r.ratio / maxRatio) * 100);
    return `
      <tr>
        <td class="td-year">${r.ano}</td>
        <td class="td-curso">
          <span class="pill" style="background:${CORES[r.curso].bg};color:${cor};border:1px solid ${cor}40">${r.curso}</span>
        </td>
        <td><span class="tag-cota">${r.tipo}</span></td>
        <td class="td-num text-end">${num(r.vagas)}</td>
        <td class="td-num text-end">${num(r.candidatos)}</td>
        <td>
          <div class="ratio-bar">
            <div class="ratio-fill" style="width:${pct}%;background:${cor};max-width:80px"></div>
            <span class="ratio-value" style="color:${cor}">${r.ratio ?? '—'}</span>
          </div>
        </td>
        <td class="td-num text-end">${num(r.notaMinima)}</td>
        <td class="td-year">${r.turno}</td>
      </tr>`;
  }).join('') : `<tr><td colspan="8" class="empty-row">Nenhum registro para os filtros escolhidos.</td></tr>`;

  const vagas = validos(rows.map(r => r.vagas)).reduce((a, b) => a + b, 0);
  const cands = validos(rows.map(r => r.candidatos)).reduce((a, b) => a + b, 0);
  const mediaRatio = media(validos(rows.map(r => r.ratio)));
  const mediaNota = media(validos(rows.map(r => r.notaMinima)));
  document.getElementById('tableFoot').innerHTML = rows.length ? `
    <tr>
      <td colspan="3">Totais / médias dos ${rows.length} registros exibidos</td>
      <td class="td-num text-end">${num(vagas)}</td>
      <td class="td-num text-end">${num(cands)}</td>
      <td class="td-num">${mediaRatio ?? '—'}</td>
      <td class="td-num text-end">${mediaNota === null ? '—' : num(Math.round(mediaNota))}</td>
      <td></td>
    </tr>` : '';

  document.getElementById('tableCount').textContent =
    `${rows.length} de ${REGISTROS.length} registros · dados carregados de db.js (${CURSOS.join(' e ')}, ${ANOS[0]}–${ANOS[ANOS.length - 1]}).`;

  document.querySelectorAll('#dataTable th.sortable').forEach(th => {
    th.classList.toggle('sorted', th.dataset.key === estado.ordem.key);
    th.dataset.dir = th.dataset.key === estado.ordem.key ? estado.ordem.dir : '';
  });
}

function renderPivot() {
  document.getElementById('pivotHead').innerHTML = `
    <tr>
      <th>Curso</th>
      ${ANOS.map(a => `<th class="text-end">${a}</th>`).join('')}
      <th class="text-end">Média</th>
    </tr>`;

  const bloco = (titulo, campo, fmt = num) => CURSOS.map(curso => {
    const vals = porCotaCurso(curso, estado.cota, campo);
    const m = media(validos(vals));
    const cor = CORES[curso].line;
    return `
      <tr>
        <td class="td-curso"><span class="pill" style="background:${CORES[curso].bg};color:${cor};border:1px solid ${cor}40">${curso}</span>
          <span class="pivot-metric">${titulo}</span></td>
        ${vals.map(v => `<td class="td-num text-end">${v === null ? '—' : fmt(v)}</td>`).join('')}
        <td class="td-num text-end" style="color:${cor}">${m === null ? '—' : fmt(campo === 'notaMinima' ? Math.round(m) : m)}</td>
      </tr>`;
  }).join('');

  document.getElementById('pivotBody').innerHTML =
    bloco('cand./vaga', 'ratio', v => v.toLocaleString('pt-BR')) +
    bloco('vagas', 'vagas') +
    bloco('candidatos', 'candidatos') +
    bloco('nota mínima', 'notaMinima');
}

function renderSalarios() {
  document.getElementById('salarioBody').innerHTML = SALARIOS.map(s => {
    const cor = CORES[s.curso].line;
    return `
      <tr>
        <td class="td-curso"><span class="pill" style="background:${CORES[s.curso].bg};color:${cor};border:1px solid ${cor}40">${s.curso}</span></td>
        <td>${s.cargo}</td>
        <td class="td-num text-end">${brl(s.salario)}</td>
        <td class="td-ref">${s.referencia}</td>
      </tr>`;
  }).join('');
}

/* ───────────────────────────────────────────────────
   QUESTÕES (calculadas)
─────────────────────────────────────────────────── */
function buildQuestions() {
  const resumos = CURSOS.map(resumoCurso).filter(s => s.mediaRatio !== null);
  const porMedia = [...resumos].sort((a, b) => b.mediaRatio - a.mediaRatio);
  const porDp = [...resumos].sort((a, b) => (a.dp ?? Infinity) - (b.dp ?? Infinity));
  const porVar = [...resumos].sort((a, b) => (b.variacao ?? -Infinity) - (a.variacao ?? -Infinity));
  const maisConcorrido = porMedia[0];
  const menosConcorrido = porMedia[porMedia.length - 1];

  const mediaPorAno = ANOS.map(ano => {
    const vals = validos(REGISTROS.filter(r => r.ano === ano && r.tipo === estado.cota).map(r => r.ratio));
    return { ano, media: media(vals) };
  }).filter(x => x.media !== null).sort((a, b) => b.media - a.media);

  const quedas = resumos.map(s => {
    const vals = porCotaCurso(s.curso, estado.cota, 'ratio');
    const pares = [];
    for (let i = 1; i < vals.length; i++) {
      if (vals[i] !== null && vals[i - 1] !== null && vals[i] < vals[i - 1]) {
        pares.push({ de: ANOS[i - 1], para: ANOS[i], delta: +(vals[i] - vals[i - 1]).toFixed(2) });
      }
    }
    pares.sort((a, b) => a.delta - b.delta);
    return { curso: s.curso, total: pares.length, maior: pares[0] };
  });

  /* correlação de Pearson entre cand./vaga e nota mínima */
  const pares = REGISTROS.filter(r => r.tipo === estado.cota && r.ratio !== null && r.notaMinima !== null);
  const corr = (() => {
    if (pares.length < 3) return null;
    const x = pares.map(p => p.ratio), y = pares.map(p => p.notaMinima);
    const mx = x.reduce((a, b) => a + b) / x.length, my = y.reduce((a, b) => a + b) / y.length;
    const cov = x.reduce((a, v, i) => a + (v - mx) * (y[i] - my), 0);
    const dx = Math.sqrt(x.reduce((a, v) => a + (v - mx) ** 2, 0));
    const dy = Math.sqrt(y.reduce((a, v) => a + (v - my) ** 2, 0));
    return dx && dy ? +(cov / (dx * dy)).toFixed(2) : null;
  })();

  const salarioTop = curso => {
    const lista = SALARIOS.filter(s => s.curso === curso);
    return lista.length ? lista.reduce((a, b) => (a.salario > b.salario ? a : b)) : null;
  };

  const hl = t => `<span class="q-highlight">${t}</span>`;

  const Qs = [
    {
      n: 'Q1', icon: '🏆', title: 'Qual curso apresentou maior concorrência?',
      answer: `${hl(maisConcorrido.curso)} lidera na modalidade ${hl(estado.cota)}, com média de
        ${hl(maisConcorrido.mediaRatio + ' cand./vaga')} entre ${ANOS[0]} e ${ANOS[ANOS.length - 1]} e pico de
        ${hl(maisConcorrido.maxRatio + ' cand./vaga')}.`,
    },
    {
      n: 'Q2', icon: '📉', title: 'Qual curso apresentou menor concorrência?',
      answer: `${hl(menosConcorrido.curso)} tem a menor média do período: ${hl(menosConcorrido.mediaRatio + ' cand./vaga')},
        cerca de ${hl((maisConcorrido.mediaRatio / menosConcorrido.mediaRatio).toFixed(1) + 'x')} menos disputado que ${maisConcorrido.curso}
        na mesma modalidade.`,
    },
    {
      n: 'Q3', icon: '📈', title: 'Qual curso apresentou maior crescimento?',
      answer: `Comparando o primeiro e o último ano com dado, ${hl(porVar[0].curso)} variou
        ${hl((porVar[0].variacao >= 0 ? '+' : '') + porVar[0].variacao + '%')}
        (${porVar[0].primeiro.ano}: ${porVar[0].primeiro.ratio} → ${porVar[0].ultimo.ano}: ${porVar[0].ultimo.ratio} cand./vaga).
        ${porVar.length > 1 ? `${porVar[porVar.length - 1].curso} ficou em ${(porVar[porVar.length - 1].variacao >= 0 ? '+' : '') + porVar[porVar.length - 1].variacao}%.` : ''}`,
    },
    {
      n: 'Q4', icon: '📊', title: 'Houve queda de concorrência em algum curso?',
      answer: quedas.map(q => q.maior
        ? `${hl(q.curso)}: ${q.total} queda(s) ano a ano, a maior entre ${q.maior.de} e ${q.maior.para} (${q.maior.delta} cand./vaga).`
        : `${hl(q.curso)}: nenhuma queda ano a ano.`).join('<br>'),
    },
    {
      n: 'Q5', icon: '⚖️', title: 'Qual curso foi mais estável?',
      answer: `${hl(porDp[0].curso)} apresentou o menor desvio padrão da relação candidatos/vaga:
        ${hl(String(porDp[0].dp))}. ${porDp.length > 1 ? `${porDp[porDp.length - 1].curso} oscilou mais (${porDp[porDp.length - 1].dp}).` : ''}`,
    },
    {
      n: 'Q6', icon: '📅', title: 'Qual ano teve maior concorrência média?',
      answer: `${hl(mediaPorAno[0].ano)} registrou a maior média entre os cursos analisados:
        ${hl(mediaPorAno[0].media + ' cand./vaga')}. O menor valor foi em
        ${hl(mediaPorAno[mediaPorAno.length - 1].ano)} (${mediaPorAno[mediaPorAno.length - 1].media}).`,
    },
    {
      n: 'Q7', icon: '🔗', title: 'Existe relação entre concorrência e nota mínima?',
      answer: corr === null
        ? 'A base não tem pares suficientes de concorrência e nota mínima nesta modalidade para calcular a correlação.'
        : `A correlação de Pearson entre cand./vaga e nota mínima é ${hl(String(corr))} (${pares.length} pares).
           ${maisConcorrido.curso} exige até ${hl(num(maisConcorrido.maxNota) + ' pts')}, enquanto ${menosConcorrido.curso}
           fica em torno de ${hl(num(menosConcorrido.mediaNota) + ' pts')} de média.`,
    },
    {
      n: 'Q8', icon: '💡', title: 'Outros insights relevantes',
      answer: [
        `Na modalidade ${estado.cota}, ${maisConcorrido.curso} soma ${num(maisConcorrido.candidatosTotais)} candidatos para ${num(maisConcorrido.vagasTotais)} vagas no período.`,
        ...CURSOS.map(c => {
          const s = salarioTop(c);
          return s ? `Maior salário de referência em ${c}: ${brl(s.salario)} (${s.cargo}).` : null;
        }).filter(Boolean),
        `Modalidades disponíveis na base: ${TIPOS.join(', ')} — trocar a modalidade acima recalcula todos os números desta página.`,
      ].map(t => '• ' + t).join('<br>'),
    },
  ];

  document.getElementById('questoesGrid').innerHTML = Qs.map((q, i) => `
    <div class="col-md-6 col-lg-4 fade-in-up visible" style="transition-delay:${i * 0.05}s">
      <div class="question-card">
        <span class="q-icon">${q.icon}</span>
        <div class="q-number">${q.n}</div>
        <div class="q-title">${q.title}</div>
        <p class="q-answer">${q.answer}</p>
      </div>
    </div>`).join('');
}

/* ───────────────────────────────────────────────────
   CONTROLES
─────────────────────────────────────────────────── */
function buildControls() {
  const cotaSel = document.getElementById('cotaSelect');
  cotaSel.innerHTML = TIPOS.map(t => `<option value="${t}" ${t === estado.cota ? 'selected' : ''}>${t}</option>`).join('');
  cotaSel.addEventListener('change', e => { estado.cota = e.target.value; atualizarCota(); });

  const anoSel = document.getElementById('anoSelect');
  anoSel.innerHTML = ANOS.map(a => `<option value="${a}" ${a === estado.ano ? 'selected' : ''}>${a}</option>`).join('');
  anoSel.addEventListener('change', e => { estado.ano = e.target.value; atualizarAno(); });

  const cursoBar = document.getElementById('filterCurso');
  CURSOS.forEach(c => cursoBar.insertAdjacentHTML('beforeend', `<button class="filter-btn" data-filter="${c}">${c}</button>`));
  const cotaBar = document.getElementById('filterCota');
  TIPOS.forEach(t => cotaBar.insertAdjacentHTML('beforeend', `<button class="filter-btn" data-filter="${t}">${t}</button>`));

  const ligarFiltro = (el, campo) => el.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    el.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    estado[campo] = btn.dataset.filter;
    renderTable();
  });
  ligarFiltro(cursoBar, 'filtroCurso');
  ligarFiltro(cotaBar, 'filtroCota');

  document.getElementById('searchInput').addEventListener('input', e => {
    estado.busca = e.target.value;
    renderTable();
  });

  document.querySelectorAll('#dataTable th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      estado.ordem = {
        key,
        dir: estado.ordem.key === key && estado.ordem.dir === 'asc' ? 'desc' : 'asc',
      };
      renderTable();
    });
  });
}

function atualizarCota() {
  [ratioChart, notaChart].forEach((chart, i) => {
    chart.data.datasets.forEach((ds, j) => {
      ds.data = porCotaCurso(CURSOS[j], estado.cota, i === 0 ? 'ratio' : 'notaMinima');
    });
    chart.update();
  });
  document.getElementById('ratioSubtitle').textContent = `Modalidade ${estado.cota} · ${ANOS[0]}–${ANOS[ANOS.length - 1]}`;
  document.getElementById('notaSubtitle').textContent = `Modalidade ${estado.cota}`;
  renderKpis();
  renderPivot();
  buildQuestions();
}

function atualizarAno() {
  cotaChart.data = dadosPorCota(estado.ano);
  cotaChart.update();
  document.getElementById('anoSubtitle').textContent = `Vestibular ${estado.ano} · escala logarítmica`;
}

/* ───────────────────────────────────────────────────
   INIT
─────────────────────────────────────────────────── */
buildHero();
buildControls();
buildRatioChart();
buildNotaChart();
buildCotaChart();
buildSalarioChart();
atualizarCota();
atualizarAno();
renderTable();
renderSalarios();
