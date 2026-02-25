"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, FileText, Mail, CheckCircle2, Clock, User, Bot, RotateCcw } from "lucide-react";

interface MeetingScenario {
  id: number;
  label: string;
  description: string;
  initials: string;
  transcript: { speaker: "advisor" | "client"; text: string }[];
  summary: {
    date: string;
    duration: string;
    participants: string[];
    keyPoints: string[];
    actions: { text: string; responsible: string; deadline: string }[];
    followUpEmail: string;
    emailTo: string;
  };
}

const scenarios: MeetingScenario[] = [
  {
    id: 1,
    label: "Giovane professionista",
    description: "Prima consulenza — pianificazione e PAC",
    initials: "LM",
    transcript: [
      { speaker: "advisor", text: "Buongiorno Luca, benvenuto. Sono Marco Zanin, consulente finanziario indipendente. Come posso aiutarla oggi?" },
      { speaker: "client", text: "Buongiorno Marco. Ho 34 anni, ho messo da parte circa 75.000 euro ma sono quasi tutti sul conto corrente. Non so da dove iniziare." },
      { speaker: "advisor", text: "Capisco perfettamente. È una situazione molto comune. Il primo passo è capire i suoi obiettivi: ha progetti a breve termine, come l'acquisto di una casa, o ragiona su un orizzonte più lungo?" },
      { speaker: "client", text: "Vorrei comprare casa tra 3-4 anni, ma anche iniziare a pensare al futuro. Non ho mai investito, sono un po' titubante." },
      { speaker: "advisor", text: "È normale. Le spiego come lavoro: io sono fee-only, quindi il mio compenso è una parcella trasparente, non guadagno commissioni sui prodotti. Questo mi permette di consigliarle davvero il meglio per lei." },
      { speaker: "client", text: "Questo mi rassicura. Cosa mi consiglia concretamente?" },
      { speaker: "advisor", text: "Le propongo tre cose: primo, mettere da parte 30.000€ in un conto deposito vincolato per l'acquisto casa. Secondo, attivare un PAC di 500€/mese su ETF diversificati per il lungo periodo. Terzo, verificare il suo fondo pensione e ottimizzare la contribuzione per il vantaggio fiscale." },
    ],
    summary: {
      date: "25 Febbraio 2026",
      duration: "40 minuti",
      participants: ["Consulente: Marco Zanin, CFP®", "Cliente: Luca Martini"],
      keyPoints: [
        "Prima consulenza gratuita con cliente giovane professionista (34 anni)",
        "Patrimonio attuale €75.000 — 56% in liquidità non investita",
        "Obiettivo primario: acquisto prima casa in 3-4 anni",
        "Obiettivo secondario: iniziare un percorso di accumulo a lungo termine",
        "Proposto approccio fee-only con parcella trasparente",
      ],
      actions: [
        { text: "Preparare proposta conto deposito vincolato (30K, 3 anni)", responsible: "Marco Zanin", deadline: "Entro 3 giorni" },
        { text: "Selezionare ETF per PAC €500/mese (portafoglio bilanciato globale)", responsible: "Marco Zanin", deadline: "Entro 1 settimana" },
        { text: "Recuperare dettagli fondo pensione aziendale", responsible: "Luca Martini", deadline: "Entro 2 settimane" },
      ],
      followUpEmail: `Gentile Luca,

La ringrazio per l'incontro di oggi. È stato un piacere conoscerla e iniziare a mettere ordine nella sua situazione finanziaria.

Riepilogo delle azioni concordate:

• Riserva casa (€30.000): le invierò entro venerdì un confronto tra conti deposito vincolati a 3 anni con i migliori rendimenti netti
• Piano di Accumulo (€500/mese): preparerò una proposta di PAC su ETF globali diversificati, adatta al suo profilo e al suo orizzonte temporale
• Fondo pensione: le chiedo gentilmente di inviarmi l'estratto del suo fondo pensione aziendale per valutare la contribuzione ottimale e il risparmio fiscale

Come le ho spiegato, lavoro esclusivamente a parcella (fee-only), senza commissioni sui prodotti. La proposta formale includerà anche il dettaglio dei miei compensi.

Resto a disposizione per qualsiasi domanda.

Cordiali saluti,
Marco Zanin, CFP®
Consulente Finanziario Indipendente`,
      emailTo: "luca.martini@email.it",
    },
  },
  {
    id: 2,
    label: "Famiglia con patrimonio",
    description: "Revisione portfolio e costi nascosti",
    initials: "MR",
    transcript: [
      { speaker: "advisor", text: "Buongiorno Marco, Sara. Come state? Dall'analisi dei vostri documenti sono emerse alcune cose importanti di cui vorrei parlarvi." },
      { speaker: "client", text: "Buongiorno Marco. Sì, ci dica pure. Siamo curiosi di capire com'è messa la nostra situazione." },
      { speaker: "advisor", text: "Partiamo dai costi: state pagando l'1.8% annuo sui vostri fondi. Sono circa €4.200 all'anno. Con una consulenza fee-only e strumenti efficienti, potremmo dimezzare questi costi." },
      { speaker: "client", text: "€4.200? Non ce ne eravamo resi conto. La banca non ce l'ha mai detto in modo così chiaro." },
      { speaker: "advisor", text: "È il problema della consulenza legata alle commissioni. Inoltre, ho trovato una duplicazione: avete due polizze vita con la stessa copertura, una con Generali e una con Intesa. Possiamo eliminarne una e risparmiare circa €800/anno." },
      { speaker: "client", text: "E per i figli? Vorremmo iniziare a mettere qualcosa da parte per l'università." },
      { speaker: "advisor", text: "Ottimo pensiero. Con un orizzonte di 12-15 anni, un PAC dedicato di €200-300/mese su un portafoglio azionario globale potrebbe generare un capitale significativo. Vi preparerò una simulazione concreta." },
    ],
    summary: {
      date: "25 Febbraio 2026",
      duration: "50 minuti",
      participants: ["Consulente: Marco Zanin, CFP®", "Clienti: Marco e Sara Rossi"],
      keyPoints: [
        "Revisione completa situazione patrimoniale familiare (€415K attivi, €235K netto)",
        "Costi di gestione attuali 1.8% (€4.200/anno) — risparmio stimato €2.100+ con approccio fee-only",
        "Duplicazione polizza vita identificata — risparmio potenziale €800/anno",
        "Concentrazione settoriale 45% tech nei fondi azionari — necessario ribilanciamento",
        "Obiettivo educazione figli: PAC dedicato €200-300/mese",
        "Gap assicurativo: nessuna copertura LTC",
      ],
      actions: [
        { text: "Proposta ribilanciamento fondi (riduzione concentrazione tech)", responsible: "Marco Zanin", deadline: "Entro 1 settimana" },
        { text: "Analisi comparativa polizze vita per eliminare duplicazione", responsible: "Marco Zanin", deadline: "Entro 3 giorni" },
        { text: "Simulazione PAC educazione figli (3 scenari contribuzione)", responsible: "Marco Zanin", deadline: "Entro 1 settimana" },
        { text: "Valutare fabbisogno copertura LTC", responsible: "Marco e Sara Rossi", deadline: "Entro 2 settimane" },
      ],
      followUpEmail: `Gentili Marco e Sara,

Vi ringrazio per l'incontro di oggi. È stato molto utile analizzare insieme la vostra situazione patrimoniale.

Ecco un riepilogo dei punti principali:

• Costi di gestione: state pagando circa €4.200/anno (1.8%). Con strumenti più efficienti possiamo ridurre significativamente questa cifra
• Polizze duplicate: una delle due polizze vita è ridondante — vi invierò un confronto per decidere quale mantenere (risparmio ~€800/anno)
• Ribilanciamento: la concentrazione al 45% nel settore tech è un rischio — vi proporrò una diversificazione graduale
• Educazione figli: preparerò 3 simulazioni di PAC dedicato con orizzonti e contributi diversi
• Copertura LTC: vi chiedo di riflettere sulle vostre esigenze di protezione a lungo termine

Tutti i documenti saranno pronti entro la prossima settimana. Come sapete, il mio approccio è fee-only: il mio unico interesse è ottimizzare la vostra situazione.

A presto,
Marco Zanin, CFP®
Consulente Finanziario Indipendente`,
      emailTo: "marco.rossi@email.it",
    },
  },
  {
    id: 3,
    label: "Imprenditore pre-pensione",
    description: "Pianificazione successoria e uscita",
    initials: "RC",
    transcript: [
      { speaker: "advisor", text: "Buongiorno Roberto. Ho completato l'analisi del suo patrimonio complessivo. Ci sono aspetti molto positivi, ma anche alcune aree che richiedono attenzione." },
      { speaker: "client", text: "Mi dica tutto, Marco. Ho 58 anni e vorrei iniziare a pianificare la transizione dalla mia azienda nei prossimi 5 anni." },
      { speaker: "advisor", text: "Il suo patrimonio netto è di circa €1,4 milioni, ma il 41% è concentrato in immobili. Questo crea un problema di liquidità e di rischio. Inoltre, non vedo un piano successorio strutturato." },
      { speaker: "client", text: "Ha ragione, non ci ho mai pensato seriamente. I miei figli non sono interessati all'azienda." },
      { speaker: "advisor", text: "Dobbiamo lavorare su tre fronti: primo, preparare la cessione della quota societaria massimizzando il valore e minimizzando l'impatto fiscale. Secondo, diversificare il patrimonio immobiliare — tre immobili è troppa concentrazione." },
      { speaker: "client", text: "E il terzo?" },
      { speaker: "advisor", text: "Colmare il gap pensionistico. Dalle mie stime, le mancheranno circa €1.200 al mese rispetto al suo tenore di vita. Inoltre, i costi che sta pagando sono molto alti: €14.800 all'anno. Possiamo risparmiarne almeno €8.000 con un approccio fee-only e strumenti più efficienti." },
    ],
    summary: {
      date: "25 Febbraio 2026",
      duration: "55 minuti",
      participants: ["Consulente: Marco Zanin, CFP®", "Cliente: Roberto Colombo"],
      keyPoints: [
        "Patrimonio netto €1.425.000 — concentrazione immobiliare 41%",
        "Pianificazione uscita dall'azienda (Colombo S.r.l.) in 5 anni — figli non interessati alla successione",
        "Gap pensionistico stimato: €1.200/mese rispetto al tenore di vita",
        "Costi attuali €14.800/anno (2.1%) — risparmio fee-only stimato €8.400/anno",
        "Polizze Ramo I in scadenza tra 18 mesi — opportunità di riallocazione",
        "Nessun piano successorio strutturato — rischio fiscale significativo per gli eredi",
        "TFM non ancora liquidato — valutare tempistiche ottimali",
      ],
      actions: [
        { text: "Studio di fattibilità cessione quota Colombo S.r.l.", responsible: "Marco Zanin", deadline: "Entro 2 settimane" },
        { text: "Piano di dismissione graduale immobili (1 su 3)", responsible: "Marco Zanin", deadline: "Entro 1 mese" },
        { text: "Simulazione gap pensionistico e strategie integrative", responsible: "Marco Zanin", deadline: "Entro 1 settimana" },
        { text: "Proposta piano successorio con consulente tributario", responsible: "Marco Zanin", deadline: "Entro 3 settimane" },
        { text: "Raccogliere documentazione TFM e polizze in scadenza", responsible: "Roberto Colombo", deadline: "Entro 2 settimane" },
      ],
      followUpEmail: `Gentile Roberto,

La ringrazio per l'incontro approfondito di oggi. La sua situazione patrimoniale ha delle solide basi, e con una pianificazione accurata possiamo ottimizzarla significativamente.

Le aree su cui lavoreremo:

• Uscita dall'azienda: preparerò uno studio di fattibilità per la cessione della quota, con attenzione alla fiscalità e ai tempi ottimali
• Patrimonio immobiliare: valuteremo la dismissione graduale di almeno un immobile per migliorare la diversificazione e la liquidità
• Gap pensionistico (€1.200/mese): le invierò entro una settimana 3 scenari integrativi con costi e benefici di ciascuno
• Piano successorio: coinvolgeremo un consulente tributario per strutturare un piano che tuteli i suoi eredi
• Costi: il passaggio a un modello fee-only le farà risparmiare circa €8.400/anno — risorse che reinvestiremo nel suo patrimonio

Le chiedo gentilmente di raccogliere la documentazione del TFM e delle polizze in scadenza.

Come le ho detto, il mio lavoro è questo: spiego, accompagno, metto ordine.

Cordiali saluti,
Marco Zanin, CFP®
Consulente Finanziario Indipendente`,
      emailTo: "roberto.colombo@email.it",
    },
  },
];

export default function MeetingModule() {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState<number>(0);
  const [showSummary, setShowSummary] = useState(false);
  const [activeTab, setActiveTab] = useState<"summary" | "email">("summary");
  const [isGenerating, setIsGenerating] = useState(false);

  const scenario = scenarios.find((s) => s.id === selectedScenario);

  const startRecording = () => {
    setIsRecording(true);
    setVisibleMessages(0);
    setShowSummary(false);
  };

  const handleReset = () => {
    setSelectedScenario(null);
    setIsRecording(false);
    setVisibleMessages(0);
    setShowSummary(false);
    setIsGenerating(false);
  };

  useEffect(() => {
    if (scenario && isRecording && visibleMessages < scenario.transcript.length) {
      const timer = setTimeout(() => {
        setVisibleMessages((v) => v + 1);
      }, 1200);
      return () => clearTimeout(timer);
    } else if (scenario && isRecording && visibleMessages >= scenario.transcript.length) {
      setIsRecording(false);
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
        setShowSummary(true);
      }, 2000);
    }
  }, [isRecording, visibleMessages, scenario]);

  if (!scenario) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-2">Seleziona uno Scenario di Riunione</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Ogni scenario simula un incontro diverso con trascrizione e report automatico
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {scenarios.map((s, i) => (
            <motion.button
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedScenario(s.id)}
              className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-left hover:border-amber-300 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-white font-bold mb-4 group-hover:scale-110 transition-transform">
                {s.initials}
              </div>
              <h4 className="font-semibold mb-1">{s.label}</h4>
              <p className="text-sm text-[var(--text-secondary)]">{s.description}</p>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Scenario header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-white font-bold text-xs">
            {scenario.initials}
          </div>
          <div>
            <h3 className="font-semibold text-sm">{scenario.label}</h3>
            <p className="text-xs text-[var(--text-tertiary)]">{scenario.description}</p>
          </div>
        </div>
        <button onClick={handleReset} className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors text-sm text-[var(--text-secondary)]">
          <RotateCcw className="w-3.5 h-3.5" />
          Cambia scenario
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Meeting transcript */}
        <div className="space-y-6">
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isRecording ? "bg-red-500 animate-pulse" : "bg-gray-300"}`} />
                <span className="font-semibold">{isRecording ? "Registrazione in corso..." : "Trascrizione Riunione"}</span>
              </div>
              <button
                onClick={startRecording}
                disabled={isRecording}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isRecording
                    ? "bg-red-100 text-red-600"
                    : "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                }`}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording ? "In ascolto..." : "Avvia Simulazione"}
              </button>
            </div>

            <div className="space-y-4 min-h-[350px]">
              <AnimatePresence>
                {scenario.transcript.slice(0, visibleMessages).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-3 ${msg.speaker === "client" ? "flex-row-reverse" : ""}`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.speaker === "advisor" ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      {msg.speaker === "advisor" ? (
                        <Bot className="w-4 h-4 text-blue-600" />
                      ) : (
                        <User className="w-4 h-4 text-gray-600" />
                      )}
                    </div>
                    <div className={msg.speaker === "advisor" ? "chat-bubble-ai" : "chat-bubble-user"}>
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {visibleMessages === 0 && !isRecording && (
                <div className="flex flex-col items-center justify-center h-[300px] text-[var(--text-tertiary)]">
                  <Mic className="w-12 h-12 mb-3 opacity-30" />
                  <p className="text-sm">Clicca &quot;Avvia Simulazione&quot; per vedere la trascrizione in tempo reale</p>
                </div>
              )}

              {isRecording && visibleMessages < scenario.transcript.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-sm text-[var(--text-tertiary)]"
                >
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-blue-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                  <span>In ascolto...</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Generated output */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {isGenerating && (
              <motion.div
                key="gen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center mx-auto mb-4 pulse-glow">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold mb-1">Generazione report...</h3>
                <p className="text-sm text-[var(--text-secondary)]">Analisi della conversazione e creazione documenti</p>
              </motion.div>
            )}

            {showSummary && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex gap-1 p-1 rounded-xl bg-[var(--bg-secondary)]">
                  <button
                    onClick={() => setActiveTab("summary")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === "summary" ? "bg-white shadow-sm" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    Verbale
                  </button>
                  <button
                    onClick={() => setActiveTab("email")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === "email" ? "bg-white shadow-sm" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    Email Follow-up
                  </button>
                </div>

                {activeTab === "summary" ? (
                  <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 space-y-5">
                    <div className="flex items-center gap-4 text-xs text-[var(--text-tertiary)]">
                      <div className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{scenario.summary.date}</div>
                      <div className="flex items-center gap-1"><Mic className="w-3.5 h-3.5" />{scenario.summary.duration}</div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-3">Punti Chiave</h4>
                      <div className="space-y-2">
                        {scenario.summary.keyPoints.map((kp, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{kp}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-3">Azioni Concordate</h4>
                      <div className="space-y-2">
                        {scenario.summary.actions.map((a, i) => (
                          <div key={i} className="p-3 rounded-xl bg-[var(--bg-secondary)] text-sm">
                            <p className="font-medium mb-1">{a.text}</p>
                            <div className="flex items-center gap-3 text-xs text-[var(--text-tertiary)]">
                              <span>{a.responsible}</span>
                              <span>·</span>
                              <span>{a.deadline}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[var(--border)]/30">
                      <Mail className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-sm font-medium">A: {scenario.summary.emailTo}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">Oggetto: Riepilogo incontro — {scenario.summary.date}</p>
                      </div>
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-line text-[var(--text-secondary)]">
                      {scenario.summary.followUpEmail}
                    </div>
                    <div className="mt-4 pt-4 border-t border-[var(--border)]/30 flex gap-2">
                      <button className="px-4 py-2 bg-[var(--accent)] text-white text-xs font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors">
                        Invia Email
                      </button>
                      <button className="px-4 py-2 bg-[var(--bg-secondary)] text-xs font-medium rounded-lg hover:bg-gray-200 transition-colors">
                        Modifica
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {!showSummary && !isGenerating && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-12 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border)]/30 text-center"
              >
                <FileText className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-3 opacity-30" />
                <h3 className="font-semibold mb-2">Report Automatico</h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  Il verbale e l&apos;email di follow-up verranno generati automaticamente al termine della simulazione
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
