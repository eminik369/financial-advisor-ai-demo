"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, CheckCircle2, AlertTriangle, Lightbulb, ChevronRight, RotateCcw } from "lucide-react";

const questions = [
  {
    id: 1,
    question: "Qual è il suo obiettivo finanziario principale?",
    options: ["Pianificazione pensionistica", "Crescita del patrimonio", "Protezione familiare", "Ottimizzazione fiscale"],
  },
  {
    id: 2,
    question: "Qual è il suo orizzonte temporale di investimento?",
    options: ["1-3 anni", "3-5 anni", "5-10 anni", "Oltre 10 anni"],
  },
  {
    id: 3,
    question: "Come descriverebbe la sua tolleranza al rischio?",
    options: ["Conservativa", "Moderata", "Bilanciata", "Aggressiva"],
  },
  {
    id: 4,
    question: "Qual è la sua situazione familiare?",
    options: ["Single", "Coppia senza figli", "Famiglia con figli", "Prossimo alla pensione"],
  },
  {
    id: 5,
    question: "Ha già un portafoglio di investimenti?",
    options: ["No, parto da zero", "Sì, gestito autonomamente", "Sì, con altro consulente", "Sì, misto"],
  },
];

interface ProfileResult {
  name: string;
  initials: string;
  riskProfile: string;
  score: number;
  priorities: { label: string; level: "high" | "medium" }[];
  gaps: string[];
  services: string[];
}

function generateProfile(answers: Record<number, number>): ProfileResult {
  const objective = answers[1] ?? 0;
  const horizon = answers[2] ?? 0;
  const risk = answers[3] ?? 0;
  const family = answers[4] ?? 0;
  const portfolio = answers[5] ?? 0;

  // Name and initials based on family situation
  const profiles: Record<number, { name: string; initials: string }> = {
    0: { name: "Alessandro Forte", initials: "AF" },
    1: { name: "Marco e Sara Rossi", initials: "MR" },
    2: { name: "Famiglia Bianchi", initials: "FB" },
    3: { name: "Roberto Colombo", initials: "RC" },
  };
  const { name, initials } = profiles[family];

  // Risk profile
  const riskProfiles = ["Conservativo", "Moderato", "Bilanciato", "Dinamico"];
  const adjustedRisk = Math.min(3, Math.max(0, risk + (horizon >= 2 ? 1 : 0) - (family === 3 ? 1 : 0)));
  const riskProfile = riskProfiles[Math.min(3, adjustedRisk)];

  // Score calculation
  let score = 50;
  if (horizon >= 2) score += 10; // Long horizon is good
  if (portfolio === 0) score -= 15; // No portfolio = lower health
  if (portfolio === 2) score += 5; // Had a consultant = slightly better
  if (family === 2) score -= 5; // Family = more needs
  if (family === 3) score += 10; // Near retirement with awareness = good
  if (objective === 0) score += 5; // Pension planning = proactive
  score = Math.max(30, Math.min(95, score));

  // Priorities based on objective and family
  const allPriorities: { label: string; level: "high" | "medium" }[] = [];

  if (objective === 0) {
    allPriorities.push({ label: "Pianificazione previdenziale", level: "high" });
    allPriorities.push({ label: "Analisi gap pensionistico", level: "high" });
  } else if (objective === 1) {
    allPriorities.push({ label: "Strategia di crescita patrimoniale", level: "high" });
    allPriorities.push({ label: "Diversificazione investimenti", level: "high" });
  } else if (objective === 2) {
    allPriorities.push({ label: "Coperture assicurative", level: "high" });
    allPriorities.push({ label: "Pianificazione successoria", level: "high" });
  } else {
    allPriorities.push({ label: "Ottimizzazione fiscale", level: "high" });
    allPriorities.push({ label: "Pianificazione patrimoniale", level: "high" });
  }

  if (family === 2) allPriorities.push({ label: "Protezione nucleo familiare", level: "high" });
  if (family === 3) allPriorities.push({ label: "Transizione verso la pensione", level: "high" });
  if (horizon <= 1) allPriorities.push({ label: "Gestione liquidità a breve", level: "medium" });
  if (risk >= 2) allPriorities.push({ label: "Asset allocation dinamica", level: "medium" });

  // Gaps
  const gaps: string[] = [];
  if (portfolio === 0) gaps.push("Nessun investimento attivo — patrimonio non valorizzato");
  if (portfolio === 1) gaps.push("Gestione autonoma — rischio di bias comportamentali");
  if (family === 2 && objective !== 2) gaps.push("Famiglia con figli senza adeguata protezione assicurativa");
  if (objective !== 0 && family === 3) gaps.push("Prossimo alla pensione senza pianificazione previdenziale specifica");
  if (horizon <= 1 && risk >= 2) gaps.push("Orizzonte breve con tolleranza rischio elevata — disallineamento");
  if (gaps.length === 0) gaps.push("Nessun gap critico rilevato — buona impostazione generale");
  if (objective === 1 && portfolio <= 1) gaps.push("Concentrazione eccessiva e assenza di diversificazione");
  if (family >= 2) gaps.push("Nessun piano successorio definito");

  // Services
  const services: string[] = [];
  if (objective === 0 || family === 3) services.push("Consulenza previdenziale e analisi gap pensionistico");
  if (objective === 1) services.push("Costruzione portafoglio e asset allocation strategica");
  if (objective === 2 || family === 2) services.push("Risk management e coperture assicurative");
  if (objective === 3) services.push("Pianificazione fiscale e patrimoniale");
  if (portfolio <= 1) services.push("Prima consulenza e check-up finanziario completo");
  if (family >= 2) services.push("Pianificazione successoria");

  return {
    name,
    initials,
    riskProfile,
    score,
    priorities: allPriorities.slice(0, 4),
    gaps: gaps.slice(0, 3),
    services: services.slice(0, 3),
  };
}

export default function OnboardingModule() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [answerIndices, setAnswerIndices] = useState<Record<number, number>>({});
  const [showProfile, setShowProfile] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [profile, setProfile] = useState<ProfileResult | null>(null);

  const handleAnswer = (questionId: number, answer: string, idx: number) => {
    const newAnswers = { ...answers, [questionId]: answer };
    const newIndices = { ...answerIndices, [questionId]: idx };
    setAnswers(newAnswers);
    setAnswerIndices(newIndices);
    if (step < questions.length - 1) {
      setTimeout(() => setStep((s) => s + 1), 300);
    } else {
      setIsGenerating(true);
      setTimeout(() => {
        setProfile(generateProfile(newIndices));
        setIsGenerating(false);
        setShowProfile(true);
      }, 2000);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({});
    setAnswerIndices({});
    setShowProfile(false);
    setIsGenerating(false);
    setProfile(null);
  };

  const progress = (Object.keys(answers).length / questions.length) * 100;

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3">
        <div className="bg-white rounded-[var(--radius-lg)] border border-[var(--border)]/30 overflow-hidden shadow-sm">
          <div className="px-6 pt-6 pb-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-[var(--text-secondary)]">Progresso onboarding</span>
              <div className="flex items-center gap-3">
                <span className="font-medium">{Math.round(progress)}%</span>
                {showProfile && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1 text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Ricomincia
                  </button>
                )}
              </div>
            </div>
            <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="px-6 pb-6 min-h-[400px] flex flex-col">
            <AnimatePresence mode="wait">
              {!showProfile && !isGenerating && (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-center"
                >
                  <div className="flex items-start gap-3 mb-8">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-tertiary)] mb-1">
                        Domanda {step + 1} di {questions.length}
                      </div>
                      <h3 className="text-xl font-semibold">{questions[step].question}</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 ml-12">
                    {questions[step].options.map((option, idx) => (
                      <button
                        key={option}
                        onClick={() => handleAnswer(questions[step].id, option, idx)}
                        className={`group flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-200 ${
                          answers[questions[step].id] === option
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-[var(--border)]/50 hover:border-blue-300 hover:bg-blue-50/50"
                        }`}
                      >
                        <span className="font-medium text-sm">{option}</span>
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {isGenerating && (
                <motion.div
                  key="generating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center pulse-glow">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-1">Generazione profilo in corso...</h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Analisi risposte e creazione briefing pre-consulenza
                    </p>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-blue-500"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {showProfile && profile && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex-1"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="font-semibold text-emerald-600">Profilo generato con successo</span>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-secondary)]">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xl font-bold">
                        {profile.initials}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{profile.name}</h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                          Profilo rischio: {profile.riskProfile}
                        </p>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="text-2xl font-bold gradient-text">{profile.score}/100</div>
                        <div className="text-xs text-[var(--text-tertiary)]">Salute finanziaria</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">
                        Priorità Identificate
                      </h4>
                      <div className="space-y-2">
                        {profile.priorities.map((p) => (
                          <div
                            key={p.label}
                            className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)]"
                          >
                            <span className="text-sm font-medium">{p.label}</span>
                            <span
                              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                p.level === "high"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {p.level === "high" ? "Alta" : "Media"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">
                        Gap Identificati
                      </h4>
                      <div className="space-y-2">
                        {profile.gaps.map((gap) => (
                          <div
                            key={gap}
                            className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-100"
                          >
                            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-amber-800">{gap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">
                        Servizi Consigliati
                      </h4>
                      <div className="space-y-2">
                        {profile.services.map((s) => (
                          <div
                            key={s}
                            className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100"
                          >
                            <Lightbulb className="w-4 h-4 text-blue-500 flex-shrink-0" />
                            <span className="text-sm text-blue-800 font-medium">{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="p-6 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border)]/30">
          <h3 className="font-semibold mb-3">Come funziona</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            Il modulo di onboarding guida il cliente attraverso un questionario personalizzato.
            Ogni combinazione di risposte genera un profilo diverso con priorità, gap e servizi
            specifici per quella situazione.
          </p>
          <div className="space-y-3">
            {[
              "Profilo dinamico basato sulle risposte",
              "Score finanziario personalizzato",
              "Gap e priorità specifici per ogni profilo",
              "Briefing pre-consulenza automatico",
              "Suggerimento servizi su misura",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-[var(--radius-lg)] bg-gradient-to-br from-blue-500 to-cyan-400 text-white">
          <h3 className="font-semibold mb-2">Risultato per il Consulente</h3>
          <p className="text-sm text-white/80 leading-relaxed">
            Prima dell&apos;incontro, il consulente riceve un briefing completo con profilo rischio,
            priorità, gap identificati e suggerimenti di servizi — risparmiando fino al 70% del
            tempo di preparazione.
          </p>
        </div>

        {Object.keys(answers).length > 0 && (
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <h3 className="font-semibold mb-3 text-sm">Risposte raccolte</h3>
            <div className="space-y-2">
              {Object.entries(answers).map(([qId, answer]) => (
                <div key={qId} className="text-xs p-2 rounded-lg bg-[var(--bg-secondary)]">
                  <span className="text-[var(--text-tertiary)]">D{qId}:</span>{" "}
                  <span className="font-medium">{answer}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
