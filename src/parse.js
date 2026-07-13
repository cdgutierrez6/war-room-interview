const fs = require('fs');
const { marked } = require('marked');
marked.setOptions({ mangle: false, headerIds: false });

const SRC = 'C:/Users/ASUS/AppData/Local/Temp/claude/C--Users-ASUS-Documents-claude-projects/0fc05722-926d-47ae-b7b4-39536fe66d04/tasks/wjqth9rqw.output';
const r = JSON.parse(fs.readFileSync(SRC, 'utf8')).result;

// ---------- helpers ----------
const reval = h => h.replace(/\(revalidar\)/g, '<span class="reval">revalidar</span>');
const md = t => reval(marked.parse((t || '').trim()));
const mdi = t => reval(marked.parseInline((t || '').trim()));

// Split a markdown blob into { '## title': {emoji,title}, subs: {heading: body} }
function splitH3(blob) {
  const lines = blob.split('\n');
  let h2 = '', emoji = '';
  const subs = {};
  let cur = null, buf = [];
  const flush = () => { if (cur !== null) subs[cur] = buf.join('\n').trim(); buf = []; };
  for (const ln of lines) {
    const m2 = ln.match(/^##\s+(.+)$/);
    const m3 = ln.match(/^###\s+(.+)$/);
    if (m2 && !ln.startsWith('###')) {
      let t = m2[1].trim();
      const em = t.match(/^(\p{Extended_Pictographic}[️‍\p{Extended_Pictographic}]*)\s*/u);
      if (em) { emoji = em[1]; t = t.slice(em[0].length).trim(); }
      h2 = t;
      continue;
    }
    if (m3) { flush(); cur = m3[1].trim(); continue; }
    if (cur === null) continue;
    buf.push(ln);
  }
  flush();
  return { title: h2, emoji, subs };
}

function findSub(subs, needle) {
  const key = Object.keys(subs).find(k => k.toLowerCase().includes(needle.toLowerCase()));
  return key ? subs[key] : '';
}

// Parse the Q&A subsection body into cards
function parseQA(body) {
  if (!body) return [];
  const cards = [];
  // split on lines that start a question: **P:
  const parts = body.split(/\n(?=\*\*P[:：])/);
  for (let chunk of parts) {
    chunk = chunk.trim();
    if (!/^\*\*P[:：]/.test(chunk)) continue;
    // question is the bolded first line
    const qm = chunk.match(/^\*\*P[:：]\s*([\s\S]*?)\*\*\s*/);
    if (!qm) continue;
    const q = qm[1].trim();
    let rest = chunk.slice(qm[0].length).trim();
    // followup
    let followup = '';
    const fi = rest.search(/↳\s*repregunta[:：]/);
    if (fi >= 0) {
      followup = rest.slice(fi).replace(/↳\s*repregunta[:：]\s*/, '').trim();
      rest = rest.slice(0, fi).trim();
    }
    let answer = rest.replace(/^R[:：]\s*/, '').trim();
    cards.push({ q: mdi(q), a: md(answer), f: followup ? mdi(followup) : '' });
  }
  return cards;
}

// Split terms into chips — try middot, then bullets, then commas
function parseTerms(body) {
  if (!body) return [];
  const clean = body.replace(/^[-*]\s/gm, '\n').trim();
  let parts = clean.replace(/\n/g, ' ').split(/\s*[·•]\s*/).map(s => s.trim()).filter(Boolean);
  if (parts.length <= 1) parts = clean.split('\n').map(s => s.replace(/^[-*]\s*/, '').trim()).filter(Boolean);
  if (parts.length <= 1) parts = clean.split(/\s*[;,]\s+/).map(s => s.trim()).filter(Boolean);
  return parts.filter(t => t.length < 60).map(mdi);
}

// English phrase bullets -> array of strings (strip surrounding quotes)
function parsePhrases(body) {
  if (!body) return [];
  return body.split('\n').map(l => l.trim())
    .filter(l => /^[-*]\s/.test(l))
    .map(l => l.replace(/^[-*]\s/, '').trim().replace(/^["“]|["”]$/g, '').trim())
    .filter(Boolean);
}

// ---------- front matter ----------
function parseFront(blob) {
  const lines = blob.split('\n');
  const secs = {};
  let title = '', intro = [];
  let cur = null, buf = [];
  const flush = () => { if (cur) secs[cur] = buf.join('\n').trim(); buf = []; };
  for (const ln of lines) {
    const m1 = ln.match(/^#\s+(.+)$/);
    const m2 = ln.match(/^##\s+(.+)$/);
    if (m1 && !ln.startsWith('##')) { title = m1[1].trim(); continue; }
    if (m2) { flush(); cur = m2[1].trim(); continue; }
    if (cur === null) { intro.push(ln); continue; }
    buf.push(ln);
  }
  flush();
  return { title, intro: intro.join('\n').trim(), secs };
}

const front = parseFront(r.frontMatter);

// thesis = intro paragraph
const heroThesis = md(front.intro);

// coverage verdict
const coverageKey = Object.keys(front.secs).find(k => /cobertura/i.test(k));
const coverageHtml = md(front.secs[coverageKey] || '');

// risks
const risksKey = Object.keys(front.secs).find(k => /riesgos/i.test(k));
let risks = [];
if (risksKey) {
  const rb = front.secs[risksKey];
  const parts = rb.split(/\n(?=\*\*Riesgo)/);
  for (let p of parts) {
    p = p.trim();
    const m = p.match(/^\*\*Riesgo\s*#?\d*\s*[—–-]\s*([\s\S]*?)\*\*/);
    if (!m) continue;
    const title = m[1].trim();
    const bodyRest = p.slice(p.indexOf('**', 2) + 2).trim();
    risks.push({ title: mdi(title), html: md(bodyRest) });
  }
}

// roadmap
const roadKey = Object.keys(front.secs).find(k => /roadmap/i.test(k));
let roadmapIntro = '', roadmaps = [];
if (roadKey) {
  const rb = front.secs[roadKey];
  const chunks = rb.split(/\n(?=###\s)/);
  roadmapIntro = md(chunks[0].replace(/^###[\s\S]*/, '').trim());
  for (const c of chunks) {
    const m = c.match(/^###\s+(.+)$/m);
    if (!m) continue;
    let head = m[1].trim();
    let id = 'v';
    if (/48\s*h/i.test(head)) id = '48h';
    else if (/1\s*semana/i.test(head)) id = '1w';
    else if (/3-4|3\s*a\s*4|semanas/i.test(head)) id = '34w';
    const body = c.slice(c.indexOf(m[0]) + m[0].length).trim();
    roadmaps.push({ id, label: mdi(head), html: md(body) });
  }
}

// how to use
const howKey = Object.keys(front.secs).find(k => /como usar|cómo usar/i.test(k));
const howHtml = md(front.secs[howKey] || '');

// ---------- strategy sections ----------
const stratMeta = [
  { id: 'gap', match: /gap analysis/i, emoji: '🎯' },
  { id: 'coverage', match: /cobertura/i, emoji: '🔀' },
  { id: 'english', match: /ingl/i, emoji: '🗣️' },
  { id: 'portfolio', match: /portafolio/i, emoji: '🏗️' },
];
const strategy = r.strategySections.map(blob => {
  const { title, emoji } = splitH3(blob);
  const meta = stratMeta.find(m => m.match.test(title)) || {};
  return { id: meta.id || title, emoji: emoji || meta.emoji || '', title, html: md(blob.replace(/^##\s+.*\n/, '')) };
});

// ---------- domains (+ extra domain markdown files appended) ----------
const extraFiles = ['extra-local-llm.md'];
const extraBlobs = extraFiles.filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8'));
const allDomainBlobs = r.domainSections.concat(extraBlobs);
const domains = allDomainBlobs.map((blob, i) => {
  const { title, emoji, subs } = splitH3(blob);
  const qaBody = findSub(subs, 'Preguntas de entrevista');
  return {
    id: 'd' + i,
    idx: i,
    emoji,
    title,
    evalua: md(findSub(subs, 'Que evalua') || findSub(subs, 'Qué evalúa')),
    conceptos: md(findSub(subs, 'Conceptos clave')),
    qa: parseQA(qaBody),
    trampas: md(findSub(subs, 'Trampas')),
    frases: parsePhrases(findSub(subs, 'Frases clave en ingles') || findSub(subs, 'Frases clave en inglés')),
    mini: md(findSub(subs, 'mini-proyecto') || findSub(subs, 'Practica') || findSub(subs, 'Práctica')),
    terminos: parseTerms(findSub(subs, 'Terminos') || findSub(subs, 'Términos')),
    estado: md(findSub(subs, 'Estado 2026')),
    recursos: md(findSub(subs, 'Recursos')),
  };
});

// ---------- flattened Q&A (gid = global id, mutated onto domain cards too) ----------
const qaAll = [];
domains.forEach(d => d.qa.forEach((c) => {
  c.gid = qaAll.length;
  qaAll.push({ gid: c.gid, did: d.id, domain: d.title, emoji: d.emoji, q: c.q, a: c.a, f: c.f });
}));

const totalQ = qaAll.length;

const DATA = {
  meta: {
    generated: '2026-07-13',
    domains: domains.length,
    strategy: strategy.length,
    totalQ,
    frases: domains.reduce((a, d) => a + d.frases.length, 0),
    tokens: '1.05M',
  },
  hero: { title: front.title, thesis: heroThesis },
  coverage: coverageHtml,
  risks,
  roadmapIntro,
  roadmaps,
  howto: howHtml,
  strategy,
  domains,
  qaAll,
};

fs.writeFileSync('data.json', JSON.stringify(DATA), 'utf8');

// report
console.log('title:', front.title);
console.log('front secs:', Object.keys(front.secs));
console.log('risks:', risks.length, risks.map(x => x.title.replace(/<[^>]+>/g,'').slice(0,30)));
console.log('roadmaps:', roadmaps.map(x => x.id));
console.log('strategy:', strategy.map(s => s.id + ':' + s.emoji));
console.log('domains:', domains.length);
domains.forEach(d => console.log('  ', d.emoji, '| qa=' + d.qa.length, '| frases=' + d.frases.length, '| terms=' + d.terminos.length, '|', d.title.slice(0, 42)));
console.log('qaAll:', qaAll.length);
console.log('data.json bytes:', fs.statSync('data.json').size);
// sample a QA card to verify parsing
console.log('SAMPLE QA[0]:', JSON.stringify(domains[0].qa[0]).slice(0, 400));
