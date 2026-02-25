"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target, Star, Mail, Linkedin, Clock, User, ChevronRight,
  Phone, Calendar, TrendingUp, MessageSquare, CheckCircle2, Zap,
} from "lucide-react";

const leads = [
  {
    id: 1,
    name: "Andrea Colombo",
    company: "Colombo Consulting",
    score: 92,
    status: "hot",
    triggers: ["Vendita immobile commerciale", "Prossimo alla pensione (62 anni)"],
    value: "Alto",
    lastContact: "Mai contattato",
    suggested: "Email personalizzata su pianificazione post-vendita immobiliare",
  },
  {
    id: 2,
    name: "Giulia Ferrara",
    company: "Studio Ferrara & Partners",
    score: 78,
    status: "warm",
    triggers: ["Eredità ricevuta recentemente", "Richiesta info su sito web"],
    value: "Medio-Alto",
    lastContact: "Interazione sito web 3 giorni fa",
    suggested: "Follow-up con assessment patrimoniale gratuito",
  },
  {
    id: 3,
    name: "Roberto Neri",
    company: "NeriTech S.r.l.",
    score: 85,
    status: "hot",
    triggers: ["Crescita aziendale +40%", "Necessità pianificazione fiscale"],
    value: "Alto",
    lastContact: "Referral da cliente attivo",
    suggested: "Presentazione servizi advisory PMI",
  },
  {
    id: 4,
    name: "Francesca Rosso",
    company: "Privata",
    score: 65,
    status: "warm",
    triggers: ["Cambio lavoro", "Ricerca info fondi pensione"],
    value: "Medio",
    lastContact: "Download report dal sito",
    suggested: "Email educativa su pianificazione previdenziale",
  },
];

const outreachTemplates = {
  email: {
    subject: "Pianificazione patrimoniale personalizzata — Andrea Colombo",
    body: `Gentile Andrea,

Mi permetto di contattarla. Sono Marco Zanin, consulente finanziario indipendente (CFP®) a Verona, specializzato nella pianificazione patrimoniale per imprenditori e professionisti.

Ho notato che il mercato immobiliare commerciale nella sua zona sta attraversando una fase di particolare interesse, e molti imprenditori come lei stanno valutando strategie di diversificazione e ottimizzazione del patrimonio.

Le propongo un primo incontro conoscitivo gratuito di 30 minuti per:
• Analizzare la sua attuale struttura patrimoniale
• Identificare opportunità di ottimizzazione fiscale
• Esplorare strategie di pianificazione per i prossimi anni

Lavoro esclusivamente a parcella (fee-only): non percepisco commissioni da banche, assicurazioni o SGR. Il mio unico obiettivo è il suo interesse.

Sarebbe disponibile per un breve confronto la prossima settimana?

Cordiali saluti,
Marco Zanin, CFP®
Consulente Finanziario Indipendente — Verona
marcozanin.com`,
  },
  linkedin: `Buongiorno Andrea,

Sono Marco Zanin, consulente finanziario indipendente a Verona. Mi occupo di affiancare imprenditori e professionisti nella gestione e protezione del patrimonio, con un approccio fee-only — nessun conflitto di interesse, solo il suo interesse.

Ho visto il suo profilo e credo che potremmo avere degli spunti interessanti da condividere sulla pianificazione patrimoniale.

Le offro una prima consulenza conoscitiva gratuita, senza impegno. Le andrebbe un caffè (virtuale o reale) per conoscerci?`,
  followups: [
    { timing: "3 giorni dopo l'invio", action: "Follow-up email se non risponde" },
    { timing: "1 settimana", action: "Tentativo contatto LinkedIn con contenuto educativo" },
    { timing: "2 settimane", action: "Invio report gratuito 'I 5 errori più costosi nella gestione patrimoniale'" },
    { timing: "1 mese", action: "Check-in con aggiornamento sui mercati e invito a webinar" },
  ],
};

export default function ProspectModule() {
  const [selectedLead, setSelectedLead] = useState<number | null>(null);
  const [showOutreach, setShowOutreach] = useState(false);
  const [outreachType, setOutreachType] = useState<"email" | "linkedin" | "followup">("email");

  const handleSelectLead = (id: number) => {
    setSelectedLead(id);
    setShowOutreach(false);
  };

  const generateOutreach = () => {
    setShowOutreach(true);
  };

  const lead = leads.find((l) => l.id === selectedLead);

  return (
    <div className="space-y-6">
      {/* Lead scoring table */}
      <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Lead Qualificati</h3>
          <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
            <Zap className="w-3.5 h-3.5" />
            Scoring automatico AI
          </div>
        </div>

        <div className="space-y-2">
          {leads.map((l, i) => (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleSelectLead(l.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                selectedLead === l.id
                  ? "bg-indigo-50 border border-indigo-200"
                  : "bg-[var(--bg-secondary)] border border-transparent hover:border-indigo-200"
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {l.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">{l.name}</span>
                  <span className={`w-2 h-2 rounded-full ${l.status === "hot" ? "bg-red-500" : "bg-amber-500"}`} />
                </div>
                <p className="text-xs text-[var(--text-tertiary)] truncate">{l.company}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`text-lg font-bold ${l.score >= 85 ? "text-emerald-600" : l.score >= 70 ? "text-amber-600" : "text-gray-500"}`}>
                  {l.score}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">score</div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lead detail */}
      {lead && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center text-white font-bold">
                {lead.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h3 className="font-semibold">{lead.name}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{lead.company}</p>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-[var(--bg-secondary)]">
                <span className="text-[var(--text-tertiary)]">Score</span>
                <span className="font-bold">{lead.score}/100</span>
              </div>
              <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-[var(--bg-secondary)]">
                <span className="text-[var(--text-tertiary)]">Valore potenziale</span>
                <span className="font-medium">{lead.value}</span>
              </div>
              <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-[var(--bg-secondary)]">
                <span className="text-[var(--text-tertiary)]">Ultimo contatto</span>
                <span className="font-medium">{lead.lastContact}</span>
              </div>
            </div>

            <div className="mb-5">
              <h4 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
                Trigger identificati
              </h4>
              <div className="space-y-2">
                {lead.triggers.map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm p-2 rounded-lg bg-indigo-50 border border-indigo-100">
                    <Star className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                    <span className="text-indigo-800">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 mb-4">
              <p className="text-xs text-[var(--text-tertiary)] mb-1">Azione suggerita dall&apos;AI</p>
              <p className="text-sm text-emerald-800 font-medium">{lead.suggested}</p>
            </div>

            <button
              onClick={generateOutreach}
              className="w-full py-3 bg-[var(--accent)] text-white text-sm font-medium rounded-xl hover:bg-[var(--accent-hover)] transition-all"
            >
              Genera Messaggio Outreach
            </button>
          </div>

          {/* Outreach */}
          <AnimatePresence mode="wait">
            {showOutreach ? (
              <motion.div
                key="outreach"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex gap-1 p-1 rounded-xl bg-[var(--bg-secondary)]">
                  {[
                    { id: "email" as const, icon: Mail, label: "Email" },
                    { id: "linkedin" as const, icon: Linkedin, label: "LinkedIn" },
                    { id: "followup" as const, icon: Clock, label: "Follow-up" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setOutreachType(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all ${
                        outreachType === tab.id ? "bg-white shadow-sm" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      <tab.icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {outreachType === "email" && (
                  <div className="p-5 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                    <div className="mb-3 pb-3 border-b border-[var(--border)]/30">
                      <p className="text-xs text-[var(--text-tertiary)]">Oggetto</p>
                      <p className="text-sm font-medium">{outreachTemplates.email.subject}</p>
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-line text-[var(--text-secondary)]">
                      {outreachTemplates.email.body}
                    </div>
                    <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border)]/30">
                      <button className="px-4 py-2 bg-[var(--accent)] text-white text-xs font-medium rounded-lg">
                        Invia
                      </button>
                      <button className="px-4 py-2 bg-[var(--bg-secondary)] text-xs font-medium rounded-lg">
                        Modifica
                      </button>
                    </div>
                  </div>
                )}

                {outreachType === "linkedin" && (
                  <div className="p-5 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                    <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[var(--border)]/30">
                      <Linkedin className="w-4 h-4 text-blue-700" />
                      <span className="text-sm font-medium">Messaggio LinkedIn</span>
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-line text-[var(--text-secondary)]">
                      {outreachTemplates.linkedin}
                    </div>
                    <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border)]/30">
                      <button className="px-4 py-2 bg-blue-700 text-white text-xs font-medium rounded-lg">
                        Copia Messaggio
                      </button>
                    </div>
                  </div>
                )}

                {outreachType === "followup" && (
                  <div className="p-5 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                    <h4 className="font-semibold text-sm mb-4">Piano Follow-up Suggerito</h4>
                    <div className="space-y-3">
                      {outreachTemplates.followups.map((f, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              i === 0 ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-500"
                            }`}>
                              <span className="text-xs font-bold">{i + 1}</span>
                            </div>
                            {i < outreachTemplates.followups.length - 1 && (
                              <div className="w-px h-6 bg-[var(--border)]" />
                            )}
                          </div>
                          <div className="pt-1">
                            <p className="text-xs text-[var(--text-tertiary)]">{f.timing}</p>
                            <p className="text-sm font-medium">{f.action}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] text-center flex flex-col items-center justify-center min-h-[400px]"
              >
                <MessageSquare className="w-12 h-12 text-[var(--text-tertiary)] mb-3 opacity-30" />
                <h3 className="font-semibold mb-2">Outreach Personalizzato</h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-xs">
                  Seleziona un lead e genera messaggi personalizzati per email, LinkedIn e piani di follow-up
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
