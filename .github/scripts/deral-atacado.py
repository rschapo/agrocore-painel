"""Extrai da planilha semanal de atacado do DERAL/SEAB-PR (pva.xls) as linhas usadas no painel.
Uso: python deral-atacado.py pva.xls  (requer xlrd). Falha (exit 1) se o formato mudar."""
import re
import sys
import xlrd

ITENS = [  # prefixo na planilha, nome no painel, unidade, minimo, maximo (trava contra erro de leitura)
    ('Leite longa vida integral', 'Leite UHT (atacado PR)', 'R$/L', 2, 12),
    ('Queijo muçarela', 'Queijo muçarela (atacado PR)', 'R$/kg', 15, 90),
    ('Farelo soja 48% prot', 'Farelo de soja 48% (atacado PR)', 'R$/t', 1000, 6000),
    ('Ovo grande', 'Ovo grande tipo 2 (atacado PR)', 'R$/cx 30 dz', 60, 400),
]
norm = lambda t: re.sub(r'\s+', ' ', str(t)).strip()
br = lambda v: f'{v:,.2f}'.replace(',', '_').replace('.', ',').replace('_', '.')

sh = xlrd.open_workbook(sys.argv[1]).sheet_by_index(0)
cab = ' '.join(norm(c) for c in sh.row_values(0))
semana = re.search(r'SEMANA: ?(\d+-\d{4})', cab).group(1)
periodo = re.search(r'PERÍODO: ?(\d{2}/\d{2}/\d{4} a \d{2}/\d{2}/\d{4})', cab).group(1)
col = {norm(c): i for i, c in enumerate(sh.row_values(1))}
out = [f'DADOS DERAL PRE-CARREGADOS (SEAB-PR/DERAL, preco medio semanal de venda no atacado, media do PR; semana {semana}, {periodo}):']
for pref, nome, un, lo, hi in ITENS:
    linhas = [r for r in range(sh.nrows) if norm(sh.cell_value(r, 1)).startswith(pref)]
    if len(linhas) != 1:
        sys.exit(f'linha nao encontrada ou repetida: {pref}')
    v, ant, var = (float(sh.cell_value(linhas[0], col[c])) for c in ('MÉDIA', 'MSA', '%MSA'))
    if not lo <= v <= hi or abs((v / ant - 1) * 100 - var) > 0.1:
        sys.exit(f'valor fora do esperado: {pref} {v} {ant} {var}')
    out.append(f'- {nome} | {un} {br(v)} | {br(var)}% na semana (anterior: {br(ant)})')
print('\n'.join(out))
