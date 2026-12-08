# Inserisce FraseGen nei risultati dei percorsi e FraseMirata nelle schede per patogeno.
import re
def scan_call_end(h, start):
    """start = indice di '(' ; ritorna indice dopo la ')' corrispondente."""
    i=start; depth=0; stack=[]
    while i < len(h):
        ch=h[i]
        if stack and stack[-1] in '"\'':
            if ch=='\\': i+=2; continue
            if ch==stack[-1]: stack.pop()
            i+=1; continue
        if stack and stack[-1]=='`':
            if ch=='\\': i+=2; continue
            if ch=='`': stack.pop(); i+=1; continue
            if h.startswith('${',i): stack.append('${'); depth+=1; i+=2; continue
            i+=1; continue
        if ch in '"\'`': stack.append(ch); i+=1; continue
        if ch in '([{': depth+=1; stack.append(ch) if False else None
        if ch=='{' and stack and stack[-1]=='${': pass
        if ch in ')]}':
            if ch=='}' and stack and stack[-1]=='${': stack.pop(); depth-=1; i+=1; continue
            depth-=1
            if depth==0: return i+1
        i+=1
    raise SystemExit('scan fail')
def fn_span(h, name):
    k=h.index('function '+name+'('); e=h.index('function ',k+10); return k,e
EMP={ 'cv':('ivu','r','s'), 'fv':('sk','r','c'), 'jv':('gi','r','[[l[1],0]]'), 'Dv':('se','r','c'), 'qv':('ie','l','c'),
      'Gv':('cns','r','s'), 'Wv':('fn','r','s'), '$v':('ist','r','d'), 'ob':('tc','r','s'), 'cb':('ab','r','s'),
      'Ob':('pd','r','[]'), 'o1':('oa','r','d'), 'R1':('ca','r','c') }
MIR={ 'dv':('ivu','n','speciale'), 'hv':('sk','n','speciale'), 'Cv':('gi','c','mirata'), 'kv':('se','n','mirata'), 'Tv':('ie','n','mirata'), 'Uv':('cns','n','mirata'), 'Kv':('fn','n','speciale') }
def apply(h):
    for fn,(mod,rv,ch) in EMP.items():
        k,e=fn_span(h,fn); seg=h[k:e]
        m=list(re.finditer(r'a\.jsx\("button",\{onClick:n,className:"w-full h-12 rounded-lg border border-slate-300 bg-white font-(?:semibold|medium) text-slate-800(?: active:bg-slate-100)?",children:"Ricomincia"\}\)',seg))
        if len(m)!=1: raise SystemExit(f'{fn}: {len(m)} Ricomincia')
        j=k+m[0].start()
        h=h[:j]+f'a.jsx(FraseGen,{{mod:"{mod}",r:{rv},e,band:i,chips:{ch}}}),'+h[j:]
    for fn,(mod,v,kd) in MIR.items():
        k,e=fn_span(h,fn); seg=h[k:e]
        m=list(re.finditer(re.escape(v)+r'\.blocks\.map\(',seg))
        if len(m)!=1: raise SystemExit(f'{fn}: {len(m)} blocks.map')
        st=k+m[0].end()-1; end=scan_call_end(h,st)
        h=h[:end]+f',a.jsx(FraseMirata,{{p:{v},band:e,mod:"{mod}",kind:"{kd}"}},{v}.id)'+h[end:]
    # polmoniti mirata
    a='"Non usare daptomicina nelle polmoniti (inattivata dal surfactante polmonare)."})]})'
    assert h.count(a)==1
    h=h.replace(a, a+',a.jsx(FraseMirata,{p:{name:c.name,sub:c.sub,groups:c.text?[]:[{label:"Prima scelta",items:c.first||[],or:!0},{label:"Alternativa",items:c.alt||[],or:!0}],texts:c.text?[["Indicazione",c.text]]:[]},band:e,mod:"pneumo"},c.id)')
    # osso e protesi mirata
    k,e=fn_span(h,'n1'); seg=h[k:e]; tail=']})]})}'
    assert seg.endswith(tail), seg[-60:]
    ins=',a.jsx(FraseMirata,{p:{name:n.name,groups:[{label:"Terapia EV iniziale",items:n.ev||[],or:!0},{label:"Orale / step-down",items:n.os||[],or:!0},{label:"Impianto mantenuto",items:n.implant||[],or:!0}],texts:[["Terapia EV",n.evNote],["Orale",n.osText],["Orale",n.osNote],["Impianto mantenuto",n.implantText],["",_b],...Hb.map(([x,y,w])=>[x,y+(w?" ("+w+")":"")]),...(Qb||[]).map(x=>["",x])]},band:e,mod:"oa"},n.id)'
    h=h[:e-len(tail)]+ins+tail+h[e:]
    return h
