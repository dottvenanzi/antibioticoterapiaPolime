/* Estensioni v44: isolamento, frasario Polmoniti, aspetto chiaro/scuro.
   Compilato con esbuild (JSX classico -> __h) e inserito nel bundle prima di Pz. */
const __F = a.Fragment;
function __h(type, props, ...ch) {
  const p = props ? { ...props } : {};
  if (ch.length === 1) p.children = ch[0]; else if (ch.length > 1) p.children = ch;
  const k = p.key; if (k !== undefined) delete p.key;
  return a.jsx(type, p, k);
}

/* ---------- Aspetto (chiaro / scuro / automatico) ---------- */
function ThemeSwitch() {
  const [m, setM] = C.useState(() => { try { return localStorage.getItem("ams_theme") || "auto"; } catch (x) { return "auto"; } });
  const set = (v) => { setM(v); try { window.__setTheme && window.__setTheme(v); } catch (x) {} };
  const opts = [["auto", "Automatico"], ["light", "Chiaro"], ["dark", "Scuro"]];
  return (
    <div className="mt-5">
      <div className="text-[13px] font-medium text-slate-500 mb-1.5">Aspetto</div>
      <div className="grid grid-cols-3 rounded-lg border border-slate-300 overflow-hidden">
        {opts.map(([v, l], i) => (
          <button key={v} onClick={() => set(v)} aria-pressed={m === v}
            className={`h-11 text-[15px] ${i ? "border-l border-slate-300" : ""} ${m === v ? "bg-blue-700 text-white font-semibold" : "bg-white text-slate-800 font-medium"}`}>{l}</button>
        ))}
      </div>
      <p className="mt-1.5 text-[13px] text-slate-500">Automatico segue l'impostazione chiaro/scuro del telefono.</p>
    </div>
  );
}

/* ---------- Isolamento dei patogeni ---------- */
const ISO = __ISO_DATA__;
const ISO_TAG = { aerea: "Aerea", droplet: "Droplet", contatto: "Contatto", standard: "Standard" };
const ISO_ICON = {
  aerea: "M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7",
  droplet: "M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z",
  contatto: "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1V4.5a1.5 1.5 0 0 1 3 0V12m0-6.5a1.5 1.5 0 0 1 3 0V13c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.5L4 13.5a1.5 1.5 0 0 1 2.5-1.6L8 14",
  standard: "M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z",
};
function IsoTags({ tags }) {
  return (
    <span className="flex flex-wrap gap-1">
      {tags.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-700 border border-slate-300 rounded px-1.5 py-0.5">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ISO_ICON[t]} /></svg>
          {ISO_TAG[t]}
        </span>
      ))}
    </span>
  );
}
function IsoApp() {
  const [q, setQ] = C.useState("");
  const [f, setF] = C.useState(null);
  const [open, setOpen] = C.useState(null);
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const list = ISO.filter((x) => (!f || x.tags.includes(f)) && (!q.trim() || norm(x.name + " " + x.title + " " + x.tr).includes(norm(q.trim()))));
  const cur = open && ISO.find((x) => x.id === open);
  C.useEffect(() => { try { document.querySelectorAll("main").forEach((m) => (m.scrollTop = 0)); } catch (x) {} }, [open]);
  if (cur) {
    const sum = [["Isolamento", cur.iso], ["Trasmissione", cur.tr], ["Incubazione", cur.inc], ["Contagiosità", cur.cont], ["Durata delle precauzioni", cur.dur], ["Notifica", cur.not]];
    return (
      <div className="px-4 pt-3 pb-8">
        <button onClick={() => setOpen(null)} className="h-10 -ml-1 px-1 text-[15px] font-medium text-blue-700 flex items-center gap-1">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M15 6l-6 6 6 6" /></svg>Tutti i patogeni
        </button>
        <h2 className="text-[22px] font-semibold text-slate-900 leading-tight mt-1">{cur.title}</h2>
        <div className="mt-1 text-[13px] text-slate-500">Scheda {cur.n} · LG AzAI 04 Rev. 3/2024</div>
        <div className="mt-3"><IsoTags tags={cur.tags} /></div>
        <section className="mt-4 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {sum.map(([l, v]) => (
            <div key={l} className="px-3 py-2.5">
              <div className="text-[13px] font-medium text-slate-500">{l}</div>
              <div className="text-[15px] text-slate-900 leading-snug">{v}</div>
            </div>
          ))}
        </section>
        <h3 className="mt-6 mb-2 text-[15px] font-semibold text-slate-900">Scheda completa</h3>
        <section className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {cur.f.map(([l, v], i) => (
            <div key={i} className="px-3 py-3">
              <div className="text-[13px] font-medium text-slate-500">{l}</div>
              <div className="text-[15px] text-slate-900 leading-relaxed whitespace-pre-line">{v}</div>
            </div>
          ))}
        </section>
        <p className="mt-4 text-[13px] text-slate-500 leading-snug">In caso di dubbio prevale la scheda completa della LG AzAI 04. Notifica: tempi del DM 7/03/2022.</p>
      </div>
    );
  }
  const chips = [[null, "Tutti"], ["aerea", "Aerea"], ["droplet", "Droplet"], ["contatto", "Contatto"], ["standard", "Standard"]];
  return (
    <div className="px-4 pt-3 pb-8">
      <p className="text-[13px] text-slate-500 leading-snug">Precauzioni per patogeno dalla LG aziendale AzAI 04 Rev. 3/2024 (30 schede). Le precauzioni standard valgono sempre; qui sono indicate quelle aggiuntive.</p>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca patogeno o malattia" aria-label="Cerca patogeno"
        className="mt-3 w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-[17px] text-slate-900 outline-none focus:border-blue-700" />
      <div className="mt-2 flex gap-1.5 overflow-x-auto -mx-4 px-4 pb-1">
        {chips.map(([v, l]) => (
          <button key={l} onClick={() => setF(v)} className={`shrink-0 h-9 px-3 rounded-full border text-[15px] ${f === v ? "bg-blue-700 border-blue-700 text-white font-semibold" : "bg-white border-slate-300 text-slate-800 font-medium"}`}>{l}</button>
        ))}
      </div>
      <div className="mt-3 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
        {list.map((x) => (
          <button key={x.id} onClick={() => setOpen(x.id)} className="w-full text-left px-3 py-3 active:bg-slate-50">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[17px] font-semibold text-slate-900 leading-snug">{x.name}</span>
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 6l6 6-6 6" /></svg>
            </div>
            <div className="mt-1.5"><IsoTags tags={x.tags} /></div>
            {x.dur && x.dur !== "—" && <div className="mt-1.5 text-[13px] text-slate-600 leading-snug"><span className="font-medium text-slate-700">Fino a: </span>{x.dur}</div>}
          </button>
        ))}
        {list.length === 0 && <div className="px-3 py-4 text-[15px] text-slate-500">Nessun patogeno trovato.</div>}
      </div>
    </div>
  );
}

/* ---------- Frasario Polmoniti ---------- */
const __CLS = (n) => /cef/i.test(n) ? "cef" : /penem/i.test(n) ? "carba" : /aztreonam/i.test(n) ? "azt" : /cillin|amoxi|ampic|piperac/i.test(n) ? "pen" : null;
function __dose(it, band, renal) {
  const n = renal[it.key], hasNum = it.dose && /\d/.test(it.dose);
  const l = it.dose == null ? (n ? n.g60 : null) : hasNum ? it.dose : n ? `${n.g60} · ${it.dose}` : it.dose;
  let s = null;
  if (band !== "g60" && n && !/^Nessun aggiustamento/.test(n[band])) s = n[band];
  return s || l || "";
}
function __opts(d) {
  const out = [];
  const add = (g, kind) => {
    if (g.or && !g.all) g.items.forEach((it) => out.push({ kind, items: [it] }));
    else out.push({ kind, items: g.items, plus: g.plus && g.plus.mode === "+" ? g.plus.items : null });
  };
  (d.first || []).forEach((g) => add(g, "Prima scelta"));
  (d.alt || []).forEach((g) => add(g, "Alternativa"));
  return out;
}
function FrasePneumo({ s, d, band, highRisk }) {
  const ctx = C.useContext(pc);
  const opts = C.useMemo(() => __opts(d), [d]);
  const [ix, setIx] = C.useState(0);
  const [add, setAdd] = C.useState({});
  const [txt, setTxt] = C.useState("");
  const [ok, setOk] = C.useState(false);
  const bl = Oe.find((b) => b.id === band).label;
  const fmt = (it) => `${it.name}${__dose(it, band, ctx.renal) ? " " + __dose(it, band, ctx.renal) : ""}`;
  const build = () => {
    const o = opts[ix] || opts[0]; if (!o) return "";
    let items = [...o.items, ...(o.plus || [])];
    (d.addOn || []).forEach((g, i) => { if (add[i] && g.items[0]) items.push(g.items[0]); });
    const reg = items.map(fmt).join(" + ");
    const ck = s.checks || {};
    let q;
    if (s.type === "CAP") {
      const sev = { amb: `lieve (CURB-65 0–1), gestibile a domicilio o con ricovero breve${s.comorb ? ", con comorbilità, antibiotici negli ultimi 3 mesi o immunodepressione" : ", senza comorbilità né fattori di rischio"}`, ward: "moderata (CURB-65 ≥ 2), con indicazione al ricovero in reparto", icu: "severa, con indicazione alla Terapia Intensiva o shock settico" }[s.severity];
      q = `Polmonite acquisita in comunità (CAP) ${sev}`;
    } else {
      const nm = s.type === "VAP" ? "Polmonite associata a ventilazione meccanica (VAP)" : "Polmonite nosocomiale (HAP)";
      const mdr = (typeof ef !== "undefined" ? ef : []).filter((x) => s.mdr && s.mdr[x.id]).map((x) => x.label.toLowerCase());
      q = highRisk ? `${nm} a insorgenza tardiva o con fattori di rischio per germi multiresistenti${mdr.length ? " (" + mdr.join("; ") + ")" : ""} o shock` : `${nm} a insorgenza precoce, senza fattori di rischio per germi multiresistenti`;
    }
    const sus = [ck.pseudo && "P. aeruginosa", ck.mrsa && "MRSA", ck.acineto && "Acinetobacter", ck.esbl && "Enterobacterales ESBL"].filter(Boolean);
    if (sus.length) q += `; sospetto o rischio di ${sus.join(", ")}`;
    q += ".";
    const cls = [...new Set(items.map((it) => __CLS(it.name)).filter(Boolean))];
    let al;
    if (s.allergy === "none") al = "Non riferite allergie ai beta-lattamici.";
    else al = __allergyTxt(s.allergy === "mild" ? "mild" : "sev", items);
    const egfr = band === "g60" ? "Funzione renale: eGFR ≥ 60 mL/min." : `Funzione renale: eGFR ${bl} mL/min, dosi adeguate.`;
    const dur = d.duration ? ` Durata prevista: ${String(d.duration).replace(/\s*\((?:[^()]*?)(?:§|LG|ISS|IDSA|ESCMID|ATS)[^()]*\)/g, "").replace(/\s*§\s*[\d.]+/g, "").replace(/\s+/g, " ").trim()}.` : "";
    return `${q} ${al} ${egfr} Come da procedura aziendale si avvia terapia antibiotica empirica con ${reg}.${dur} Prelevati i campioni per le colture; rivalutazione a 48–72 ore per de-escalation sulla base degli esiti microbiologici e della risposta clinica.`.replace(/\.\./g, ".").replace(/\s{2,}/g, " ") + __ind([of, ...af, ...(s.type === "VAP" ? [tf] : [])]);
  };
  C.useEffect(() => { setTxt(build()); setOk(false); }, [ix, add, band, d, s]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(txt); setOk(true); }
    catch (x) { const t = document.getElementById("frase-pneumo"); if (t) { t.select(); try { document.execCommand("copy"); setOk(true); } catch (y) {} } }
    setTimeout(() => setOk(false), 2500);
  };
  if (!opts.length) return null;
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-3">
      <h3 className="text-[15px] font-semibold text-slate-900">Testo per cartella o consulenza</h3>
      {opts.length > 1 && (
        <div className="mt-2">
          <div className="text-[13px] font-medium text-slate-500 mb-1">Schema avviato</div>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {opts.map((o, i) => (
              <button key={i} onClick={() => setIx(i)} className="w-full text-left px-3 py-2 flex gap-2 items-start">
                <span className={`mt-1 w-4 h-4 rounded-full border shrink-0 ${ix === i ? "border-blue-700 bg-blue-700 shadow-[inset_0_0_0_3px_white]" : "border-slate-400"}`} />
                <span className="text-[15px] text-slate-900 leading-snug">{o.items.concat(o.plus || []).map((it) => it.name).join(" + ")}<span className="text-slate-500"> · {o.kind}</span></span>
              </button>
            ))}
          </div>
        </div>
      )}
      {(d.addOn || []).length > 0 && (
        <div className="mt-2 space-y-1">
          {d.addOn.map((g, i) => g.items[0] && (
            <label key={i} className="flex items-start gap-2 text-[15px] text-slate-900">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-blue-700" checked={!!add[i]} onChange={() => setAdd((p) => ({ ...p, [i]: !p[i] }))} />
              <span>Aggiungi {g.items[0].name}<span className="text-slate-500"> · {g.title}</span></span>
            </label>
          ))}
        </div>
      )}
      <textarea id="frase-pneumo" value={txt} onChange={(e) => setTxt(e.target.value)} rows={9}
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-[15px] leading-snug text-slate-900 outline-none focus:border-blue-700" />
      <div className="mt-2 flex items-center gap-2">
        <button onClick={copy} className="h-11 px-4 rounded-lg bg-blue-700 text-white font-semibold text-[15px] active:bg-blue-800">{ok ? "Copiato" : "Copia testo"}</button>
        <button onClick={() => setTxt(build())} className="h-11 px-3 rounded-lg border border-slate-300 bg-white text-[15px] font-medium text-slate-800">Ripristina</button>
      </div>
      <p className="mt-2 text-[13px] text-slate-500 leading-snug">Il testo si può modificare prima di copiarlo. Verificare peso, interazioni e dati del paziente.</p>
    </section>
  );
}

/* ---------- Frasario Allergie ---------- */
const AL_URG = ["Sepsi o shock settico", "Meningite", "Nessuna alternativa valida", "Gravidanza"];
const __penfast = (v) => v === 0 ? ["molto basso", "< 1 %"] : v < 3 ? ["basso", "circa 5 %"] : v === 3 ? ["moderato", "circa 20 %"] : ["alto", "circa 50 %"];
function __alTargets() { const o = []; AL_BL.forEach(([g, l]) => l.forEach((d) => o.push({ id: d[0], n: d[1], node: d[2], g }))); return o; }
async function __copyText(id, txt, done) {
  try { await navigator.clipboard.writeText(txt); done(true); }
  catch (x) { const t = document.getElementById(id); if (t) { t.select(); try { document.execCommand("copy"); done(true); } catch (y) {} } }
  setTimeout(() => done(false), 2500);
}
function FraseAllergia({ n, st, v, u, s, c, m, p }) {
  const bl = n.id.startsWith("bl:"), sulfa = n.id === "sulfa", cls = !!n.cls;
  const ready = cls || s || c || m;
  const targets = C.useMemo(__alTargets, []);
  const [desc, setDesc] = C.useState("");
  const [when, setWhen] = C.useState("");
  const [tg, setTg] = C.useState("");
  const [urg, setUrg] = C.useState(false);
  const [why, setWhy] = C.useState({});
  const [txt, setTxt] = C.useState("");
  const [ok, setOk] = C.useState(false);
  const t = targets.find((x) => x.id === tg);
  const status = t ? (t.node == null ? "na" : t.node === n.node || (AL_X[n.node] && AL_X[n.node][t.node]) ? "no" : "ok") : null;
  const build = () => {
    const tn = t ? t.n.replace(/ \(.*\)/, "").replace(/^./, (x) => x.toLowerCase()) : null;
    const reasons = AL_URG.filter((r) => why[r]).map((r) => r.toLowerCase());
    const urgTxt = urg ? `Considerata l'estrema urgenza e l'indicazione netta${reasons.length ? " (" + reasons.join(", ") + ")" : ""}` : "";
    let w = when.trim() ? `, avvenuta ${when.trim()}` : bl && m ? { y: ", avvenuta negli ultimi 5 anni", n: ", avvenuta più di 5 anni fa", u: ", in epoca non nota" }[st.five] || "" : "";
    const dn = n.n.replace(/ \(.*\)/, "").replace(/^./, (x) => x.toLowerCase());
    const out = [`Anamnesi positiva per reazione ${/^[aeiou]/i.test(dn) ? "ad" : "a"} ${dn}${desc.trim() ? " (" + desc.trim() + ")" : ""}${w}.`];
    if (cls) {
      out.push(`Si considera allergia di classe (${n.cls.toLowerCase()}): si evitano ${n.members.toLowerCase()}.`);
      out.push(urg ? `${urgTxt}, in assenza di alternative si richiede valutazione allergologica urgente per l'eventuale desensibilizzazione in ambiente protetto.` : "Si sceglie un antibiotico di altra classe; per allergie multiple o farmaco senza alternative si richiede valutazione allergologica.");
      return out.join(" ");
    }
    if (s) {
      out.push("Reazione grave non IgE-mediata (reazione cutanea grave o sistemica): test di provocazione controindicato.");
      out.push(sulfa ? "Si evitano il cotrimossazolo e gli altri sulfamidici antibatterici." : "Si evitano tutti i beta-lattamici.");
      out.push(urg ? `${urgTxt}, si avvia un'alternativa di altra classe; il farmaco non va somministrato nemmeno in urgenza. Si richiede consulenza allergologica.` : "Si sceglie un'alternativa di altra classe e si richiede consulenza allergologica.");
      return out.join(" ");
    }
    if (c) {
      out.push("Le caratteristiche riferite sono compatibili con un'intolleranza e non con un'allergia.");
      out.push(`Si ${tn ? "avvia " + tn : sulfa ? "somministra il cotrimossazolo" : "somministra il beta-lattamico previsto"} con monitoraggio di routine e si aggiorna la documentazione dell'allergia in cartella.`);
      return out.join(" ");
    }
    if (sulfa) {
      if (st.ana === "y") {
        out.push("Riferiti anafilassi o angioedema.");
        out.push(urg ? `${urgTxt}, si richiede valutazione allergologica urgente per provocazione in due tappe o desensibilizzazione in ambiente protetto.` : "Si evita il cotrimossazolo e si richiede consulenza allergologica; in caso di indicazione indispensabile (per esempio PJP o toxoplasmosi) provocazione in due tappe o desensibilizzazione in ambiente protetto.");
      } else {
        out.push("Non riferiti anafilassi né angioedema. Nelle reazioni remote, lievi o non note il 94 % dei pazienti tollera la provocazione diretta.");
        out.push("Si somministra il cotrimossazolo con osservazione clinica di 60 minuti dopo la prima dose.");
      }
      return out.join(" ");
    }
    // beta-lattamici
    const det = [st.ana === "y" ? "con anafilassi o angioedema" : "senza anafilassi né angioedema", { y: "con necessità di trattamento", n: "senza necessità di trattamento", u: "trattamento non noto" }[st.tx]].filter(Boolean).join(", ");
    out.push(`Reazione riferita ${det}.`);
    if (u) { const [r, pc] = __penfast(v); out.push(`PEN-FAST ${v}/5: rischio ${r} (probabilità di test allergologico positivo ${pc}).`); }
    if (!p) {
      out.push(`In assenza di criteri di rischio si ${tn ? "avvia " + tn : "somministra il beta-lattamico previsto"} con monitoraggio di routine; si aggiorna la documentazione dell'allergia.`);
      return out.join(" ");
    }
    if (!t) {
      out.push("Si sceglie un beta-lattamico con catena laterale diversa (reattività crociata trascurabile) o un antibiotico di altra classe, con monitoraggio clinico.");
    } else if (status === "ok") {
      const x = t.g === "Carbapenemi" ? "reattività crociata con i carbapenemi < 1 %" : t.g === "Monobattami" ? "nessuna reattività crociata con l'aztreonam (catena laterale in comune solo con il ceftazidime)" : n.pen && t.g === "Cefalosporine" ? "catena laterale diversa, reattività crociata trascurabile (tra penicilline e cefalosporine < 2 %)" : "catena laterale diversa, reattività crociata trascurabile";
      out.push(`Per ${tn}: ${x}. Vista la bassissima possibilità di reazione crociata si avvia ${tn} con monitoraggio clinico (se si preferisce cautela, in due tappe: un decimo della dose, poi la dose piena dopo 30 minuti, osservazione di 60 minuti).`);
      if (u && v >= 3) out.push("Si consiglia comunque valutazione allergologica per definire l'allergia.");
    } else {
      out.push(status === "no" ? `Per ${tn}: ${t.node === n.node ? "stessa catena laterale o stessa molecola" : "catena laterale simile"}, reattività crociata possibile.` : `Per ${tn}: reattività crociata non definita dalla tabella di riferimento.`);
      out.push(urg ? `${urgTxt}, in assenza di alternative si somministra ${tn} con somministrazione graduata o desensibilizzazione in ambiente protetto, previa valutazione allergologica urgente, con monitoraggio stretto.` : `Si sconsiglia ${tn} e si richiede consulenza allergologica con test prima dell'eventuale somministrazione; in alternativa si sceglie un beta-lattamico non cross-reattivo o un antibiotico di altra classe.`);
    }
    return out.join(" ");
  };
  C.useEffect(() => { if (ready) setTxt(build()); setOk(false); }, [ready, desc, when, tg, urg, why, st, v]);
  if (!ready) return null;
  const inp = "w-full h-11 rounded-lg border border-slate-300 bg-white px-2 text-[15px] text-slate-900 outline-none focus:border-blue-700";
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-3">
      <h3 className="text-[15px] font-semibold text-slate-900">Testo per cartella o consulenza</h3>
      <div className="mt-2 space-y-2">
        <label className="block"><span className="text-[13px] font-medium text-slate-500">Reazione riferita (facoltativo)</span>
          <input className={inp} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="es. orticaria generalizzata" /></label>
        <label className="block"><span className="text-[13px] font-medium text-slate-500">Quando (facoltativo)</span>
          <input className={inp} value={when} onChange={(e) => setWhen(e.target.value)} placeholder="es. nel 2015, in età pediatrica" /></label>
        {bl && !s && (
          <label className="block"><span className="text-[13px] font-medium text-slate-500">Antibiotico da somministrare</span>
            <select className={inp} value={tg} onChange={(e) => setTg(e.target.value)}>
              <option value="">Non specificato</option>
              {AL_BL.map(([g, l]) => <optgroup key={g} label={g}>{l.map((d) => <option key={d[0]} value={d[0]}>{d[1]}</option>)}</optgroup>)}
            </select></label>
        )}
        <label className="flex items-start gap-2 text-[15px] text-slate-900 pt-1">
          <input type="checkbox" className="mt-1 w-4 h-4 accent-blue-700" checked={urg} onChange={() => setUrg(!urg)} />
          <span>Estrema urgenza o indicazione netta</span>
        </label>
        {urg && (
          <div className="flex flex-wrap gap-1.5 pl-6">
            {AL_URG.map((r) => (
              <button key={r} onClick={() => setWhy((p) => ({ ...p, [r]: !p[r] }))} className={`h-8 px-2.5 rounded-full border text-[13px] ${why[r] ? "bg-blue-700 border-blue-700 text-white font-semibold" : "bg-white border-slate-300 text-slate-800 font-medium"}`}>{r}</button>
            ))}
          </div>
        )}
      </div>
      <textarea id="frase-allergia" value={txt} onChange={(e) => setTxt(e.target.value)} rows={8}
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-[15px] leading-snug text-slate-900 outline-none focus:border-blue-700" />
      <div className="mt-2 flex items-center gap-2">
        <button onClick={() => __copyText("frase-allergia", txt, setOk)} className="h-11 px-4 rounded-lg bg-blue-700 text-white font-semibold text-[15px] active:bg-blue-800">{ok ? "Copiato" : "Copia testo"}</button>
        <button onClick={() => setTxt(build())} className="h-11 px-3 rounded-lg border border-slate-300 bg-white text-[15px] font-medium text-slate-800">Ripristina</button>
      </div>
      <p className="mt-2 text-[13px] text-slate-500 leading-snug">Il testo si può modificare prima di copiarlo.</p>
    </section>
  );
}

/* ---------- Frasario generale (percorsi empirici e terapia mirata) ---------- */
const __SRC = /§|\b(?:19|20)\d{2}\b|Tabella|IDSA|ESC|ESCMID|ESICM|AHA|CDC|IUSTI|AAP|SIP|AHRQ|EHRA|ECIL|IWGDF|ERS|ALAT|WHO|OMS|NICE|SIMIT|ISS|Evidence|LG\b|guidelines|linee guida|MSD|Manuale/i;
function __clean(t) {
  let x = String(t == null ? "" : t);
  for (let k = 0; k < 3; k++) x = x.replace(/\s*\(([^()]*)\)/g, (m, inner) => (__SRC.test(inner) ? "" : m));
  x = x.replace(/^\s*(?:§\s*[\d.]+(?:\s*(?:e|\/|,)\s*§\s*[\d.]+)*\s*:?\s*)/, "").replace(/\s*§\s*[\d.]+(?:\s*(?:e|\/)\s*§?\s*[\d.]+)*/g, "");
  x = x.replace(/Non specificat[ao] nel(?:la)?\s*[·:]*\s*/gi, "").replace(/^[·:\s]+/, "");
  return x.replace(/\s+([.,;:])/g, "$1").replace(/\s{2,}/g, " ").trim();
}
const __str = (x) => (typeof x === "string" ? x : x && (x.text || x.title) ? String(x.text || x.title) : "");
function __groupsToOpts(groups) {
  const out = [];
  (groups || []).forEach((g) => {
    if (!g || !g.items || !g.items.length) return;
    if (g.or && !g.all) g.items.forEach((it) => out.push({ kind: g.kind || g.label || "", items: [it] }));
    else out.push({ kind: g.kind || g.label || "", items: g.items, plus: g.plus && g.plus.mode === "+" ? g.plus.items : null });
  });
  return out;
}
function __allergyTxt(code, items) {
  const cls = [...new Set(items.map((it) => __CLS(it.name)).filter(Boolean))];
  if (!code || code === "none") return "Non riferite allergie ai beta-lattamici.";
  if (code === "mild") {
    const r = [];
    if (cls.includes("cef")) r.push("con le cefalosporine < 2 %, legata alla catena laterale");
    if (cls.includes("carba")) r.push("con i carbapenemi < 1 %");
    if (cls.includes("azt")) r.push("nessuna con l'aztreonam (salvo allergia al ceftazidime)");
    if (cls.includes("pen")) return "Riferita allergia ai beta-lattamici di tipo non immediato e non grave. Lo schema contiene una penicillina: verificare la tollerabilità con lo strumento Allergie o scegliere l'alternativa.";
    return "Riferita allergia ai beta-lattamici di tipo non immediato e non grave." + (r.length ? ` Considerato il basso rischio di reazione crociata (${r.join("; ")}), si ritiene utilizzabile lo schema indicato, con osservazione clinica dopo la prima dose.` : cls.length ? "" : " Si sceglie uno schema privo di beta-lattamici.");
  }
  if (code === "pen") return "Riferita allergia ai beta-lattamici." + (cls.length ? "" : " Si sceglie uno schema privo di beta-lattamici.");
  return "Riferita allergia ai beta-lattamici di tipo I/immediata o grave: si evitano i beta-lattamici, salvo valutazione allergologica." + (cls.includes("azt") ? " L'aztreonam non presenta reattività crociata con le penicilline (attenzione in caso di allergia al ceftazidime)." : "");
}
function FraseBox({ id, opts, addOns, make, deps }) {
  const ctx = C.useContext(pc);
  const [ix, setIx] = C.useState(0);
  const [add, setAdd] = C.useState({});
  const [txt, setTxt] = C.useState("");
  const [ok, setOk] = C.useState(false);
  const fmt = (it, band) => { const d = __dose(it, band, ctx.renal); return `${it.name.replace(/^\+\s*/, "")}${d ? " " + d : ""}`; };
  const join = (arr) => arr.map((x, k) => (k && !/^±/.test(x) ? " + " : k ? " " : "") + x).join("");
  const build = () => {
    const o = opts[ix] || null;
    let items = o ? [...o.items, ...(o.plus || [])] : [];
    (addOns || []).forEach((g, i) => { if (add[i] && g.items && g.items[0]) items.push(g.items[0]); });
    return make(items, fmt, join);
  };
  C.useEffect(() => { setTxt(build()); setOk(false); }, [ix, add, ...deps]);
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-3">
      <h3 className="text-[15px] font-semibold text-slate-900">Testo per cartella o consulenza</h3>
      {opts.length > 1 && (
        <div className="mt-2">
          <div className="text-[13px] font-medium text-slate-500 mb-1">Schema avviato</div>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {opts.map((o, i) => (
              <button key={i} onClick={() => setIx(i)} className="w-full text-left px-3 py-2 flex gap-2 items-start">
                <span className={`mt-1 w-4 h-4 rounded-full border shrink-0 ${ix === i ? "border-blue-700 bg-blue-700 shadow-[inset_0_0_0_3px_white]" : "border-slate-400"}`} />
                <span className="text-[15px] text-slate-900 leading-snug">{o.items.concat(o.plus || []).map((it) => it.name.replace(/^\+\s*/, "")).join(" + ")}{o.kind ? <span className="text-slate-500"> · {__clean(o.kind)}</span> : null}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {(addOns || []).some((g) => g.items && g.items[0]) && (
        <div className="mt-2 space-y-1">
          {addOns.map((g, i) => g.items && g.items[0] && (
            <label key={i} className="flex items-start gap-2 text-[15px] text-slate-900">
              <input type="checkbox" className="mt-1 w-4 h-4 accent-blue-700" checked={!!add[i]} onChange={() => setAdd((p) => ({ ...p, [i]: !p[i] }))} />
              <span>Aggiungi {g.items[0].name.replace(/^\+\s*/, "")}{g.title ? <span className="text-slate-500"> · {__clean(g.title)}</span> : null}</span>
            </label>
          ))}
        </div>
      )}
      <textarea id={id} value={txt} onChange={(e) => setTxt(e.target.value)} rows={10}
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-[15px] leading-snug text-slate-900 outline-none focus:border-blue-700" />
      <div className="mt-2 flex items-center gap-2">
        <button onClick={() => __copyText(id, txt, setOk)} className="h-11 px-4 rounded-lg bg-blue-700 text-white font-semibold text-[15px] active:bg-blue-800">{ok ? "Copiato" : "Copia testo"}</button>
        <button onClick={() => setTxt(build())} className="h-11 px-3 rounded-lg border border-slate-300 bg-white text-[15px] font-medium text-slate-800">Ripristina</button>
      </div>
      <p className="mt-2 text-[13px] text-slate-500 leading-snug">Il testo si può modificare prima di copiarlo: le indicazioni diagnostiche sono riportate tutte, togliere quelle già eseguite o da rinviare.</p>
    </section>
  );
}
const __PREFIX = { ie: "Sospetta endocardite infettiva", fn: "Neutropenia febbrile", oa: "Infezione osteoarticolare", pd: "Infezione del piede diabetico", se: "", ca: "" };
const __GENERIC = /^(Dettagli|Scenario|Contesto|Indicazione|Nessun rischio|Nessuna condizione)$|allergia|No allergia/i;
const __egfr = (band) => band === "g60" ? "Funzione renale: eGFR ≥ 60 mL/min." : `Funzione renale: eGFR ${Oe.find((b) => b.id === band).label} mL/min, dosi adeguate.`;
const __ind = (list) => { const l = [...new Set(list.map(__clean).filter(Boolean))]; return l.length ? "\n\nIndicazioni:\n" + l.map((x) => "- " + x).join("\n") : ""; };
function FraseGen({ mod, r, e, band, chips }) {
  if (!r) return null;
  const opts = __groupsToOpts([...(r.first || []).map((g) => ({ ...g, kind: g.label || "Prima scelta" })), ...(r.alt || []).map((g) => ({ ...g, kind: g.label || "Alternativa" }))]);
  const make = (items, fmt, join) => {
    const ch = (chips || []).map((c) => (Array.isArray(c) ? c[0] : c)).filter((c) => c && !__GENERIC.test(c));
    let q = r.section ? __clean(r.section) : r.title ? __clean(r.title) : ch.join(", ");
    const pre = __PREFIX[mod];
    if (pre) q = q ? `${pre}: ${q.replace(/^./, (x) => x.toLowerCase())}` : pre;
    if (r.section && ch.length && mod !== "pneumo") { const W = (t) => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter((w) => w.length > 3); const qw = W(q); const extra = ch.filter((c) => { const cw = W(c); return cw.length && !cw.every((w) => qw.some((x) => x.startsWith(w.slice(0, 5)))); }); if (extra.length && extra.length <= 3) q += ` (${extra.join(", ")})`; }
    const parts = [q ? q.replace(/[.:]$/, "") + "." : ""];
    const code = e ? (e.allergy || e.al) : null;
    const fung = mod === "ca";
    if (!fung) parts.push(__allergyTxt(code === "type1" || code === "severe" || code === "sev" ? "sev" : code, items));
    parts.push(__egfr(band));
    if (r.timing && r.timing.time) parts.push(`Tempistica della prima dose: ${__clean(r.timing.time).replace(/^./, (x) => x.toLowerCase())}.`);
    if (items.length) {
      parts.push(`Come da procedura aziendale si avvia terapia ${fung ? "antifungina" : "antibiotica"} empirica con ${join(items.map((it) => fmt(it, band)))}.`);
      if (r.duration) parts.push(`Durata prevista: ${__clean(r.duration).replace(/\.$/, "")}.`);
      parts.push("Prelevati i campioni per le colture; rivalutazione a 48–72 ore per de-escalation sulla base degli esiti microbiologici e della risposta clinica.");
    } else if (r.stop) {
      parts.push(`${__clean(r.stop.title)}: ${(r.stop.lines || []).map(__clean).join(" ")}`);
    }
    const ind = [...(r.diag || []).map(__str), ...(r.banners || []).map((b) => { const L = (b.lines || []).map(__str).join(" "); return b.title && L ? (L.startsWith(b.title) ? L : __clean(b.title) + ": " + L) : (L || b.title || ""); }), ...(r.follow || []).map(__str), ...(r.notes || []).map(__str).filter((x) => !/^Da verificare|in preparazione/i.test(x))];
    if (r.stop && items.length) ind.push(`${r.stop.title}: ${(r.stop.lines || []).join(" ")}`);
    return parts.filter(Boolean).join(" ").replace(/\.\./g, ".") + __ind(ind);
  };
  return <FraseBox id={"frase-" + mod} opts={opts} addOns={r.addOn || []} make={make} deps={[r, e, band]} />;
}
function FraseMirata({ p, band, mod, kind }) {
  if (!p) return null;
  const groups = p.groups || (p.blocks || []).filter((b) => b.items).map((b) => ({ label: b.title, items: b.items, or: b.or == null ? true : b.or, all: b.all }));
  const texts = p.texts || (p.blocks || []).filter((b) => !b.items).map((b) => [b.title, b.text || (b.list || []).join(" ")]);
  const opts = __groupsToOpts(groups.map((g) => ({ ...g, kind: g.label })));
  const make = (items, fmt, join) => {
    const sb = p.sub ? __clean(p.sub) : "";
    const nm = __clean(p.name) + (sb ? ` (${sb})` : "");
    const parts = [kind === "speciale" ? `${nm}.` : `Isolamento di ${nm}.`, __egfr(band)];
    if (items.length) parts.push(`Come da procedura aziendale si avvia ${/profilassi/i.test(p.name) ? "profilassi" : "terapia " + (mod === "ca" ? "antifungina" : "antibiotica") + (kind === "speciale" ? "" : " mirata")} con ${join(items.map((it) => fmt(it, band)))}.`);
    parts.push("Rivalutazione clinica e microbiologica periodica; adeguare lo schema all'antibiogramma.");
    const ind = texts.filter(([t, x]) => x).map(([t, x]) => { const X = __str(x); return t && !X.toLowerCase().startsWith(String(t).toLowerCase()) ? __clean(t) + ": " + X : X; });
    return parts.join(" ") + __ind(ind);
  };
  return <FraseBox id={"frase-m-" + (mod || "x")} opts={opts} addOns={[]} make={make} deps={[p, band]} />;
}
