"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, MessageCircle, Send, Calendar, Download, TrendingUp } from "lucide-react";

interface Scenario {
  label: string;
  emoji: string;
  description: string;
  chatFlow: { type: "ai" | "user"; text: string; delay: number }[];
  result: {
    score: number;
    scoreLabel: string;
    areas: { name: string; score: number; status: "critical" | "warning" | "good"; icon: string }[];
    opportunities: string[];
  };
}

const scenarios: Scenario[] = [
  {
    label: "Giovane professionista",
    emoji: "👨‍💼",
    description: "30 anni, primo lavoro stabile, zero investimenti",
    chatFlow: [
      { type: "ai", text: "Benvenuto sul sito di Marco Zanin, consulente finanziario indipendente. Posso aiutarti a capire la tua situazione finanziaria in pochi minuti. Vuoi fare un rapido check-up?", delay: 500 },
      { type: "user", text: "Sì, mi interessa!", delay: 2000 },
      { type: "ai", text: "Perfetto! Qual è la tua fascia d'età?", delay: 1000 },
      { type: "user", text: "30 anni", delay: 2500 },
      { type: "ai", text: "Hai già un piano di risparmio o investimento attivo?", delay: 1000 },
      { type: "user", text: "No, ho solo il conto corrente. Non so da dove iniziare", delay: 2500 },
      { type: "ai", text: "Qual è la tua principale preoccupazione finanziaria?", delay: 1000 },
      { type: "user", text: "Vorrei iniziare a investire per il futuro ma non so come", delay: 2500 },
      { type: "ai", text: "Grazie! Sto preparando il tuo snapshot finanziario personalizzato...", delay: 1000 },
    ],
    result: {
      score: 42,
      scoreLabel: "Da impostare — grande potenziale di crescita",
      areas: [
        { name: "Pianificazione Pensionistica", score: 15, status: "critical", icon: "🏖️" },
        { name: "Investimenti", score: 10, status: "critical", icon: "📊" },
        { name: "Protezione Personale", score: 30, status: "critical", icon: "🛡️" },
        { name: "Fondo Emergenza", score: 60, status: "warning", icon: "🏦" },
        { name: "Efficienza Fiscale", score: 55, status: "warning", icon: "💶" },
      ],
      opportunities: [
        "Hai il tempo dalla tua parte: iniziare ora con un PAC (Piano di Accumulo) anche piccolo fa un'enorme differenza",
        "Un fondo pensione integrativo ti offre vantaggi fiscali immediati fino a €5.164/anno deducibili",
        "Una consulenza indipendente (fee-only) ti aiuta a partire con il piede giusto senza conflitti di interesse",
      ],
    },
  },
  {
    label: "Famiglia con figli",
    emoji: "👨‍👩‍👧‍👦",
    description: "42 anni, 2 figli, solo conto deposito",
    chatFlow: [
      { type: "ai", text: "Benvenuto sul sito di Marco Zanin, consulente finanziario indipendente. Posso aiutarti a capire la tua situazione finanziaria in pochi minuti. Vuoi fare un rapido check-up?", delay: 500 },
      { type: "user", text: "Sì, ne ho proprio bisogno", delay: 2000 },
      { type: "ai", text: "Ottimo. Qual è la tua fascia d'età?", delay: 1000 },
      { type: "user", text: "Ho 42 anni, sposato con 2 figli", delay: 2500 },
      { type: "ai", text: "Hai investimenti o piani di risparmio attivi?", delay: 1000 },
      { type: "user", text: "Solo un conto deposito. La banca mi ha proposto dei fondi ma non mi fido", delay: 2500 },
      { type: "ai", text: "Quale aspetto della tua situazione finanziaria ti preoccupa di più?", delay: 1000 },
      { type: "user", text: "La pensione e la protezione della mia famiglia se mi succedesse qualcosa", delay: 2500 },
      { type: "ai", text: "Capisco perfettamente. Sto generando il tuo snapshot personalizzato...", delay: 1000 },
    ],
    result: {
      score: 58,
      scoreLabel: "Migliorabile — alcune aree necessitano attenzione",
      areas: [
        { name: "Pianificazione Pensionistica", score: 35, status: "critical", icon: "🏖️" },
        { name: "Protezione Familiare", score: 40, status: "critical", icon: "🛡️" },
        { name: "Diversificazione", score: 30, status: "critical", icon: "📊" },
        { name: "Efficienza Fiscale", score: 65, status: "warning", icon: "💶" },
        { name: "Fondo Emergenza", score: 80, status: "good", icon: "🏦" },
      ],
      opportunities: [
        "Con 2 figli a carico, una TCM (assicurazione caso morte) è fondamentale — protegge la famiglia senza vincolare il patrimonio",
        "Il conto deposito rende meno dell'inflazione: anche una diversificazione prudente può fare la differenza nel medio termine",
        "La pianificazione successoria è importante: chi eredita cosa e come? Meglio definirlo ora con serenità",
      ],
    },
  },
  {
    label: "Pre-pensionamento",
    emoji: "🏖️",
    description: "57 anni, patrimonio da proteggere, pensione vicina",
    chatFlow: [
      { type: "ai", text: "Benvenuto sul sito di Marco Zanin, consulente finanziario indipendente. Posso aiutarti a capire la tua situazione finanziaria in pochi minuti. Vuoi fare un rapido check-up?", delay: 500 },
      { type: "user", text: "Sì grazie, sto cercando un consulente indipendente", delay: 2000 },
      { type: "ai", text: "Bene, la scelta di un consulente indipendente è un ottimo primo passo. Quanti anni hai?", delay: 1000 },
      { type: "user", text: "57 anni, penso di andare in pensione tra 5-7 anni", delay: 2500 },
      { type: "ai", text: "Hai un portafoglio di investimenti? Come è gestito attualmente?", delay: 1000 },
      { type: "user", text: "Sì, gestito dalla banca, ma i costi mi sembrano alti e non capisco cosa ho", delay: 2500 },
      { type: "ai", text: "Cosa ti preoccupa di più in vista della pensione?", delay: 1000 },
      { type: "user", text: "Che il mio patrimonio non basti e che l'inflazione eroda i risparmi", delay: 2500 },
      { type: "ai", text: "Comprensibile. Preparo il tuo snapshot finanziario...", delay: 1000 },
    ],
    result: {
      score: 68,
      scoreLabel: "Buona base, ma serve un check-up approfondito",
      areas: [
        { name: "Patrimonio Accumulato", score: 75, status: "good", icon: "💰" },
        { name: "Efficienza Costi", score: 40, status: "critical", icon: "📉" },
        { name: "Protezione Inflazione", score: 45, status: "critical", icon: "📊" },
        { name: "Pianificazione Pensionistica", score: 70, status: "good", icon: "🏖️" },
        { name: "Pianificazione Successoria", score: 55, status: "warning", icon: "📋" },
      ],
      opportunities: [
        "Un'analisi indipendente dei costi attuali potrebbe recuperare migliaia di euro all'anno — i costi bancari spesso superano il 2%",
        "A 5-7 anni dalla pensione, il ribilanciamento graduale verso strumenti meno volatili è strategico",
        "Definire ora la pianificazione successoria e le coperture LTC (Long-Term Care) è il momento ideale",
      ],
    },
  },
];

export default function WebsiteModule() {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);
  const [messages, setMessages] = useState<{ type: string; text: string; delay: number }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showSnapshot, setShowSnapshot] = useState(false);
  const [started, setStarted] = useState(false);

  const startChat = (scenarioIdx: number) => {
    setSelectedScenario(scenarioIdx);
    setStarted(true);
    setMessages([]);
    setShowSnapshot(false);
    playMessages(scenarioIdx, 0);
  };

  const playMessages = (scenarioIdx: number, index: number) => {
    const flow = scenarios[scenarioIdx].chatFlow;
    if (index >= flow.length) {
      setTimeout(() => setShowSnapshot(true), 1000);
      return;
    }
    const msg = flow[index];
    if (msg.type === "ai") {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [...prev, msg]);
        setTimeout(() => playMessages(scenarioIdx, index + 1), msg.delay || 1000);
      }, 800);
    } else {
      setTimeout(() => {
        setMessages((prev) => [...prev, msg]);
        setTimeout(() => playMessages(scenarioIdx, index + 1), 500);
      }, msg.delay || 1000);
    }
  };

  const currentResult = selectedScenario !== null ? scenarios[selectedScenario].result : null;

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
        <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[var(--border)]/30">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 mx-4 px-3 py-1 rounded-lg bg-[var(--bg-secondary)] text-xs text-[var(--text-tertiary)] text-center">
            www.marcozanin.com
          </div>
          <Globe className="w-4 h-4 text-[var(--text-tertiary)]" />
        </div>

        <div className="min-h-[420px] flex flex-col">
          {!started ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-400 flex items-center justify-center mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Assistente Sito Web</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6 max-w-xs">
                Scegli un profilo visitatore per simulare l&apos;esperienza sul sito del consulente
              </p>
              <div className="grid gap-3 w-full max-w-sm">
                {scenarios.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => startChat(i)}
                    className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)]/30 hover:border-blue-300 hover:bg-blue-50/50 text-left transition-all"
                  >
                    <span className="text-2xl">{s.emoji}</span>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{s.label}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{s.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 space-y-3 overflow-y-auto mb-4 pr-2">
                <AnimatePresence>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={msg.type === "user" ? "chat-bubble-user" : "chat-bubble-ai"}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="chat-bubble-ai">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full bg-gray-400"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--bg-secondary)]">
                <input type="text" placeholder="Scrivi un messaggio..." className="flex-1 bg-transparent text-sm outline-none" disabled />
                <Send className="w-4 h-4 text-[var(--text-tertiary)]" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <AnimatePresence mode="wait">
          {showSnapshot && currentResult ? (
            <motion.div
              key="snapshot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-center">
                <h3 className="text-sm font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-4">
                  Snapshot Salute Finanziaria
                </h3>
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#f0f0f0" strokeWidth="10" />
                    <motion.circle
                      cx="60" cy="60" r="50" fill="none"
                      stroke={currentResult.score >= 70 ? "#34c759" : currentResult.score >= 50 ? "#ff9500" : "#ff3b30"}
                      strokeWidth="10"
                      strokeDasharray={`${currentResult.score * 3.14} 314`}
                      strokeLinecap="round"
                      initial={{ strokeDasharray: "0 314" }}
                      animate={{ strokeDasharray: `${currentResult.score * 3.14} 314` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold">{currentResult.score}</span>
                    <span className="text-xs text-[var(--text-tertiary)]">/100</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  currentResult.score >= 70 ? "bg-emerald-100 text-emerald-700" :
                  currentResult.score >= 50 ? "bg-amber-100 text-amber-700" :
                  "bg-red-100 text-red-700"
                }`}>
                  {currentResult.scoreLabel}
                </span>
              </div>

              <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                <h3 className="font-semibold mb-4">Aree di Analisi</h3>
                <div className="space-y-3">
                  {currentResult.areas.map((area, i) => (
                    <motion.div
                      key={area.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium flex items-center gap-2">
                          <span>{area.icon}</span> {area.name}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          area.status === "good" ? "bg-emerald-100 text-emerald-700" :
                          area.status === "warning" ? "bg-amber-100 text-amber-700" :
                          "bg-red-100 text-red-700"
                        }`}>{area.score}/100</span>
                      </div>
                      <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            area.status === "good" ? "bg-emerald-500" :
                            area.status === "warning" ? "bg-amber-500" : "bg-red-400"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${area.score}%` }}
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-[var(--radius-lg)] bg-gradient-to-br from-sky-500 to-blue-400 text-white">
                <h3 className="font-semibold mb-3">Opportunità di Miglioramento</h3>
                <div className="space-y-2 mb-4">
                  {currentResult.opportunities.map((opp, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-white/90">
                      <TrendingUp className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{opp}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white text-sky-600 text-sm font-medium rounded-lg">
                    <Calendar className="w-4 h-4" />
                    Prenota Prima Consulenza Gratuita
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-white/20 text-white text-sm font-medium rounded-lg">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="waiting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-12 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border)]/30 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
            >
              <Globe className="w-12 h-12 text-[var(--text-tertiary)] mb-3 opacity-30" />
              <h3 className="font-semibold mb-2">Snapshot Finanziario</h3>
              <p className="text-sm text-[var(--text-secondary)] max-w-xs">
                Lo snapshot verrà generato al termine della conversazione con il visitatore
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
