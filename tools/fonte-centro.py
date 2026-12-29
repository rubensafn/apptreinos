"""Centraliza as fontes pelo corpo da palavra (base ao topo da maiúscula), sem contar acento, til, cedilha nem perna do Q.
A altura da linha não muda. Rodar de novo só se trocar o arquivo da fonte."""
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
for n in ('anybody','archivo'):
    p=f'lib/{n}.woff2';f=TTFont(p);h,o=f['hhea'],f['OS/2'];g=f.getGlyphSet();b=BoundsPen(g);g[f.getBestCmap()[ord('H')]].draw(b);cap=round(b.bounds[3])
    tot=h.ascent-h.descent;a=round((tot+cap)/2)+{'archivo':13}.get(n,0);d=tot-a  # archivo: +13 compensa o arredondamento de pixel do navegador nos tamanhos de 12 a 15px
    print(n,'maiuscula',cap,'antes',h.ascent,h.descent,'depois',a,-d)
    h.ascent=o.sTypoAscender=a;h.descent=o.sTypoDescender=-d
    if 'MVAR' in f:
        print('  MVAR',[r.ValueTag for r in f['MVAR'].table.ValueRecord]);R=f['MVAR'].table;R.ValueRecord=[r for r in R.ValueRecord if r.ValueTag not in('hasc','hdsc','hlgp')];R.ValueRecordCount=len(R.ValueRecord)
    f.flavor='woff2';f.save(p)
