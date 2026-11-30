# AMS PoliMe — app iPhone (prova personale)

Questa cartella contiene il progetto iPhone dell'app. Il sito e la web app non cambiano.

**Come funziona.** All'apertura l'app carica la versione pubblicata su GitHub Pages, quindi i protocolli si aggiornano come adesso, senza reinstallare nulla. Se manca la rete, o se il sito non risponde entro 4 secondi, apre la copia offline inclusa nell'app (versione 30).

## Cosa serve

- Un Mac con **Xcode**, gratuito dall'App Store.
- Il tuo **Apple ID**. Basta quello gratuito.
- Il **cavo** dell'iPhone.

Node e il Terminale non servono.

## Prima installazione

1. **Scarica il progetto.** Apri https://github.com/dottvenanzi/antibioticoterapiaPolime, premi il pulsante verde **Code**, poi **Download ZIP**, e decomprimi il file.
2. **Apri il progetto.** Nella cartella decompressa apri `mobile/ios/App/App.xcodeproj` con un doppio clic. La prima volta Xcode scarica da internet il componente Capacitor: è l'avanzamento che vedi in alto, e richiede uno o due minuti.
3. **Aggiungi il tuo Apple ID.** Vai in Xcode → Settings → Accounts, premi **+** e scegli Apple ID.
4. **Imposta la firma.** Nella colonna di sinistra clicca **App** (l'icona blu in cima), poi il target **App**, poi la scheda **Signing & Capabilities**. In **Team** scegli il tuo nome con "(Personal Team)". Se Xcode segnala che il Bundle Identifier non è disponibile, aggiungi un suffisso, per esempio `.prova2`.
5. **Prepara l'iPhone.**
   - Collegalo al Mac con il cavo, sbloccalo e conferma "Autorizza questo computer".
   - Attiva la Modalità sviluppatore: Impostazioni → Privacy e sicurezza → Modalità sviluppatore → attiva. L'iPhone si riavvia.
6. **Installa.** In alto in Xcode scegli il tuo iPhone come destinazione e premi **▶** (Run).
7. **Autorizza l'app sull'iPhone.** Al primo avvio iOS la blocca. Vai in Impostazioni → Generali → VPN e gestione dispositivo → il tuo Apple ID → Autorizza. Poi riaprila.

## Ogni 7 giorni

Con l'Apple ID gratuito l'app smette di aprirsi dopo 7 giorni. Per rinnovarla ricollega l'iPhone, apri il progetto in Xcode e premi di nuovo **▶**. I dati non si perdono, anche perché l'app non ne salva.

## Limiti della prova

- Al massimo 3 app installate da Xcode per iPhone.
- Non si può dare ai colleghi. Per farlo serve l'abbonamento Apple Developer (99 dollari l'anno) e TestFlight.
- La copia offline resta alla versione 30 finché il progetto non viene rigenerato. Online vedi sempre l'ultima versione.

## Per chi sviluppa

Per aggiornare la copia offline, dalla cartella `mobile`:

```
npm install
npm run sync
```

Il comando copia l'app corrente del repository in `www/app` e la sincronizza nel progetto iOS.
