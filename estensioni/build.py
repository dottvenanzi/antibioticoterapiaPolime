# Applica le estensioni v44 al bundle v43 pubblicato.
import re, sys, json
from inject2 import apply as inject2
src, out = sys.argv[1], sys.argv[2]
h = open(src).read()
ext = open('ext.js').read(); dark = open('dark.css').read(); extcss = open('ext.css').read()
def R(old, new, n=1):
    global h
    c = h.count(old)
    if c != n: raise SystemExit(f"ancora trovata {c} volte (attese {n}): {old[:90]}")
    h = h.replace(old, new)
theme = """<script>(function(){var mq=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');function ap(){var m='auto';try{m=localStorage.getItem('ams_theme')||'auto'}catch(e){}var d=m==='dark'||(m==='auto'&&mq&&mq.matches);document.documentElement.classList.toggle('dark',d);var t=document.querySelector('meta[name=theme-color]');if(t)t.setAttribute('content',d?'#0f172a':'#ffffff')}window.__setTheme=function(m){try{localStorage.setItem('ams_theme',m)}catch(e){}ap()};if(mq&&mq.addEventListener)mq.addEventListener('change',ap);ap()})();</script>"""
R('<meta name="theme-color" content="#ffffff" />', '<meta name="theme-color" content="#ffffff" />\n<meta name="robots" content="noindex, nofollow, noarchive" />\n' + theme)
R('</head>', '<style id="ext-css">' + extcss + '</style>\n<style id="dark-css">' + dark + '</style>\n</head>')
R('function Pz(){', ext + '\nfunction Pz(){')
R('["al","Allergie agli antibiotici"],...Dg]', '["al","Allergie agli antibiotici"],["iso","Isolamento patogeni"],...Dg]')
R('a.jsx("p",{className:"mt-4 text-[13px] text-slate-500 text-center",children:"Versione 43 · 7 dicembre 2026"})',
  'a.jsx(ThemeSwitch,{}),a.jsx("p",{className:"mt-4 text-[13px] text-slate-500 text-center",children:"Versione 48 · 10 dicembre 2026"})')
R('e==="al"?"Allergie":Rz[e]', 'e==="al"?"Allergie":e==="iso"?"Isolamento":Rz[e]')
R('e!=="ams"&&e!=="dr"&&e!=="al"&&p.push', 'e!=="ams"&&e!=="dr"&&e!=="al"&&e!=="iso"&&p.push', 2)
R('e==="al"&&t===1&&a.jsx(AlAlg,{})]', 'e==="al"&&t===1&&a.jsx(AlAlg,{}),e==="iso"&&a.jsx(IsoApp,{})]', 2)
R('e!=="dr"&&a.jsx("nav"', 'e!=="dr"&&e!=="iso"&&a.jsx("nav"')
R('a.jsx("button",{onClick:s,className:"w-full h-12 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 active:bg-slate-100",children:"Ricomincia"})]})}function yz(',
  'a.jsx(FrasePneumo,{s:e,d,band:i,highRisk:o}),a.jsx("button",{onClick:s,className:"w-full h-12 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 active:bg-slate-100",children:"Ricomincia"})]})}function yz(')
R('a.jsxs("details",{className:"bg-white border border-slate-200 rounded-lg p-3 text-[13px] text-slate-600",children:[a.jsx("summary",{className:"font-semibold text-slate-800",children:"Fonti"})',
  'n&&a.jsx(FraseAllergia,{n,st:i,v,u,s,c,m,p},i.c),a.jsxs("details",{className:"bg-white border border-slate-200 rounded-lg p-3 text-[13px] text-slate-600",children:[a.jsx("summary",{className:"font-semibold text-slate-800",children:"Fonti"})')
h = inject2(h)
open(out, 'w').write(h)
print("ok", len(h))
