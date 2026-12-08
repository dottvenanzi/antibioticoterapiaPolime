# Estensioni v44

Sorgenti delle aggiunte della v44, applicate al bundle `index.html` della v43:

- `ext.jsx`: sezione Isolamento patogeni (dati in `iso.json`, dalla LG AzAI 04 Rev. 3/2024), frasario delle Polmoniti, selettore Aspetto (chiaro, scuro, automatico).
- `build.py`: compila `ext.jsx` con esbuild (JSX classico, `__h`) e lo inserisce nel bundle con sostituzioni ancorate.
- `darkcss.cjs`: genera le regole `html.dark` per le classi colore Tailwind usate.
