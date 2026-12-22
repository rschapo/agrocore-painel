// Valida o index.html depois da edicao do Claude (que roda sem shell no CI).
// Sai com 1 se a pagina estiver quebrada (JS invalido, aba ou grafico ausente, arquivo truncado).
// Regras de conteudo (rotacao, datas) so geram ::warning::, sem bloquear a publicacao.
const fs = require('fs');
const vm = require('vm');
const s = fs.readFileSync(process.argv[2] || 'index.html', 'utf8');
const erros = [], avisos = [];

const scripts = [...s.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!scripts.length) erros.push('nenhum <script> embutido encontrado');
scripts.forEach((c, i) => {
  try { new vm.Script(c, { filename: `script-${i + 1}` }); }
  catch (e) { erros.push(`JavaScript invalido no script ${i + 1}: ${e.message}`); }
});
if (!/<\/html>\s*$/.test(s)) erros.push('arquivo truncado (sem </html> no fim)');
if (!/seriesMap/.test(s)) erros.push('seriesMap ausente');

const aba = id => {
  const i = s.search(new RegExp(`<section class="panel[^"]*" id="${id}"`));
  return i < 0 ? null : s.slice(i, s.indexOf('</section>', i));
};
for (const id of ['geral', 'cambio', 'bolsas', 'commodities', 'graficos', 'agro', 'proteinas', 'briefing', 'noticias', 'alertas', 'fontes'])
  if (aba(id) === null) erros.push(`aba "${id}" ausente`);

const kb = t => Math.round(Buffer.byteLength(t || '') / 1024);
const limites = { briefing: 25, alertas: 15, fontes: 25 };
for (const [id, max] of Object.entries(limites))
  if (kb(aba(id)) > max) avisos.push(`aba ${id} com ${kb(aba(id))} KB (limite ${max} KB): rotacao nao aplicada`);
const cards = (s.match(/class="news-item"/g) || []).length;
if (cards > 25) avisos.push(`aba noticias com ${cards} cards (limite 25)`);

const uf = (s.match(/<table class="uf-table">[\s\S]*?<\/table>/) || [''])[0];
for (const linha of uf.split('</tr>').filter(l => /\(sj: /.test(l) && !/Indicador CEPEA/.test(l))) {
  const cel = linha.split('<td').slice(2);
  cel.slice(0, 2).forEach((c, i) => {
    if (/\d,\d{2}/.test(c) && !/ref\.|sem\./.test(c))
      avisos.push(`tabela UF sem data: ${linha.match(/<td>([^(<]*)/)[1].trim()} ${i ? 'milho' : 'soja'}`);
  });
}
avisos.forEach(a => console.log(`::warning::${a}`));
erros.forEach(e => console.log(`::error::${e}`));
console.log(`Validacao: ${erros.length} erro(s), ${avisos.length} aviso(s), ${scripts.length} script(s), ${kb(s)} KB.`);
process.exit(erros.length ? 1 : 0);
