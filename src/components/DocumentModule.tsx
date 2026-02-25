"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload, FileText, CheckCircle2, AlertTriangle, PieChart,
  DollarSign, TrendingDown, Shield, RotateCcw, User,
} from "lucide-react";

interface ClientProfile {
  id: number;
  name: string;
  age: number;
  description: string;
  initials: string;
  documents: { name: string; type: string; size: string }[];
  analysis: {
    assets: { category: string; value: number; pct: number; color: string }[];
    totalAssets: number;
    totalLiabilities: number;
    netWorth: number;
    fees: { annual: number; pct: number; benchmark: number };
    issues: { type: "warning" | "info"; text: string }[];
  };
}

const clientProfiles: ClientProfile[] = [
  {
    id: 1,
    name: "Luca Martini, 34 anni",
    age: 34,
    description: "Giovane professionista — primo patrimonio",
    initials: "LM",
    documents: [
      { name: "Estratto_Conto_BancaOnline.pdf", type: "Estratto Conto", size: "1.2 MB" },
      { name: "Polizza_Auto_Kasko.pdf", type: "Polizza Assicurativa", size: "480 KB" },
      { name: "Busta_Paga_Ultimo_Trim.pdf", type: "Documento Reddito", size: "320 KB" },
    ],
    analysis: {
      assets: [
        { category: "Liquidità (C/C)", value: 42000, pct: 56, color: "#ff9500" },
        { category: "Fondo Pensione", value: 18000, pct: 24, color: "#34c759" },
        { category: "ETF Azionari", value: 15000, pct: 20, color: "#0071e3" },
      ],
      totalAssets: 75000,
      totalLiabilities: 0,
      netWorth: 75000,
      fees: { annual: 320, pct: 0.4, benchmark: 0.3 },
      issues: [
        { type: "warning", text: "Eccessiva liquidità sul conto corrente (56%) — inflazione erode il potere d'acquisto" },
        { type: "warning", text: "Nessuna copertura infortuni/invalidità professionale (TCM consigliata)" },
        { type: "info", text: "Fondo pensione: contribuzione sotto il massimo deducibile fiscale" },
        { type: "info", text: "Nessun piano di accumulo (PAC) attivo — ideale per orizzonte lungo" },
      ],
    },
  },
  {
    id: 2,
    name: "Marco e Sara Rossi, 45 anni",
    age: 45,
    description: "Famiglia con figli — patrimonio diversificato",
    initials: "MR",
    documents: [
      { name: "Estratto_Conto_Q3_2024.pdf", type: "Estratto Conto", size: "2.4 MB" },
      { name: "Polizza_Vita_Generali.pdf", type: "Polizza Assicurativa", size: "1.1 MB" },
      { name: "Piano_Pensione_Integrativa.pdf", type: "Piano Pensione", size: "890 KB" },
      { name: "Mutuo_Prima_Casa.pdf", type: "Contratto Mutuo", size: "3.2 MB" },
    ],
    analysis: {
      assets: [
        { category: "Azioni / Fondi", value: 145000, pct: 35, color: "#0071e3" },
        { category: "Obbligazioni", value: 120000, pct: 29, color: "#34c759" },
        { category: "Immobili", value: 95000, pct: 23, color: "#af52de" },
        { category: "Liquidità", value: 55000, pct: 13, color: "#ff9500" },
      ],
      totalAssets: 415000,
      totalLiabilities: 180000,
      netWorth: 235000,
      fees: { annual: 4200, pct: 1.8, benchmark: 0.9 },
      issues: [
        { type: "warning", text: "Concentrazione del 45% in un singolo settore (tech) nei fondi azionari" },
        { type: "warning", text: "Costi di gestione fondi 1.8% — quasi il doppio del benchmark fee-only (0.9%)" },
        { type: "info", text: "Polizza vita duplicata con stessa copertura (Generali + Intesa)" },
        { type: "info", text: "Gap assicurativo: nessuna copertura LTC (Long Term Care)" },
      ],
    },
  },
  {
    id: 3,
    name: "Roberto Colombo, 58 anni",
    age: 58,
    description: "Imprenditore pre-pensionamento — patrimonio complesso",
    initials: "RC",
    documents: [
      { name: "Bilancio_Colombo_Srl_2024.pdf", type: "Bilancio Aziendale", size: "4.8 MB" },
      { name: "Dossier_Titoli_Banca_Intesa.pdf", type: "Dossier Titoli", size: "2.1 MB" },
      { name: "Polizze_Vita_Ramo_I_III.pdf", type: "Polizze Assicurative", size: "1.8 MB" },
      { name: "Immobili_Visura_Catastale.pdf", type: "Patrimonio Immobiliare", size: "3.5 MB" },
      { name: "TFM_Atto_Costitutivo.pdf", type: "TFM / Previdenza", size: "720 KB" },
    ],
    analysis: {
      assets: [
        { category: "Immobili (3 unità)", value: 620000, pct: 41, color: "#af52de" },
        { category: "Polizze Ramo I/III", value: 310000, pct: 20, color: "#34c759" },
        { category: "Dossier Titoli", value: 280000, pct: 18, color: "#0071e3" },
        { category: "Partecipazioni Srl", value: 200000, pct: 13, color: "#ff3b30" },
        { category: "Liquidità", value: 110000, pct: 7, color: "#ff9500" },
      ],
      totalAssets: 1520000,
      totalLiabilities: 95000,
      netWorth: 1425000,
      fees: { annual: 14800, pct: 2.1, benchmark: 0.9 },
      issues: [
        { type: "warning", text: "Concentrazione immobiliare 41% — bassa liquidabilità e rischio locativo" },
        { type: "warning", text: "Costi complessivi 2.1% (€14.800/anno) — risparmio fee-only stimato €8.400/anno" },
        { type: "warning", text: "Nessun piano successorio strutturato — rischio fiscale per gli eredi" },
        { type: "info", text: "Polizze Ramo I in scadenza entro 18 mesi — opportunità di riallocazione" },
        { type: "info", text: "TFM non ancora liquidato — valutare tempistiche e fiscalità" },
        { type: "info", text: "Gap pensionistico stimato: €1.200/mese rispetto al tenore di vita attuale" },
      ],
    },
  },
];

export default function DocumentModule() {
  const [selectedProfile, setSelectedProfile] = useState<number | null>(null);
  const [phase, setPhase] = useState<"select" | "upload" | "processing" | "result">("select");
  const [processingDoc, setProcessingDoc] = useState(0);

  const profile = clientProfiles.find((p) => p.id === selectedProfile);

  const handleSelectProfile = (id: number) => {
    setSelectedProfile(id);
    setPhase("upload");
    setProcessingDoc(0);
  };

  const handleUpload = () => {
    if (!profile) return;
    setPhase("processing");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setProcessingDoc(i);
      if (i >= profile.documents.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("result"), 800);
      }
    }, 700);
  };

  const handleReset = () => {
    setSelectedProfile(null);
    setPhase("select");
    setProcessingDoc(0);
  };

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {phase === "select" && (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold mb-2">Seleziona un Profilo Cliente</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Ogni profilo simula documenti e situazioni patrimoniali diverse
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {clientProfiles.map((cp, i) => (
                <motion.button
                  key={cp.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => handleSelectProfile(cp.id)}
                  className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-left hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold mb-4 group-hover:scale-110 transition-transform">
                    {cp.initials}
                  </div>
                  <h4 className="font-semibold mb-1">{cp.name}</h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-3">{cp.description}</p>
                  <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                    <FileText className="w-3.5 h-3.5" />
                    {cp.documents.length} documenti
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {phase === "upload" && profile && (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                  {profile.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{profile.name}</h3>
                  <p className="text-xs text-[var(--text-tertiary)]">{profile.description}</p>
                </div>
              </div>
              <button onClick={handleReset} className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors" title="Cambia profilo">
                <RotateCcw className="w-4 h-4 text-[var(--text-tertiary)]" />
              </button>
            </div>

            <div
              onClick={handleUpload}
              className="cursor-pointer border-2 border-dashed border-[var(--border)] rounded-[var(--radius-lg)] p-16 text-center hover:border-blue-400 hover:bg-blue-50/30 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Carica Documenti Finanziari</h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Clicca per avviare l&apos;analisi dei documenti di {profile.name.split(",")[0]}
              </p>
            </div>

            <div className={`mt-6 grid gap-3 ${profile.documents.length <= 3 ? "grid-cols-3" : profile.documents.length <= 4 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"}`}>
              {profile.documents.map((doc) => (
                <div key={doc.name} className="p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)]/30">
                  <FileText className="w-8 h-8 text-violet-500 mb-2" />
                  <p className="text-xs font-medium truncate">{doc.name}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{doc.type} · {doc.size}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[var(--text-tertiary)] mt-4">
              Clicca sull&apos;area di upload per avviare l&apos;analisi demo con documenti simulati
            </p>
          </motion.div>
        )}

        {phase === "processing" && profile && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-12 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30"
          >
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold mb-6 text-center">Elaborazione documenti...</h3>
              <div className="space-y-4">
                {profile.documents.map((doc, i) => (
                  <div key={doc.name} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      i < processingDoc ? "bg-emerald-100" : i === processingDoc ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      {i < processingDoc ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : i === processingDoc ? (
                        <motion.div
                          className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-gray-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{doc.type}</p>
                    </div>
                    {i < processingDoc && (
                      <span className="text-xs text-emerald-600 font-medium">Completato</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {phase === "result" && profile && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Profile header + reset */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm">
                  {profile.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{profile.name}</h3>
                  <p className="text-xs text-[var(--text-tertiary)]">{profile.description}</p>
                </div>
              </div>
              <button onClick={handleReset} className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors text-sm text-[var(--text-secondary)]">
                <RotateCcw className="w-3.5 h-3.5" />
                Nuovo profilo
              </button>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Patrimonio Totale", value: `€${(profile.analysis.totalAssets / 1000).toFixed(0)}K`, icon: PieChart, color: "blue" },
                { label: "Patrimonio Netto", value: `€${(profile.analysis.netWorth / 1000).toFixed(0)}K`, icon: DollarSign, color: "emerald" },
                { label: "Costi Annuali", value: `€${profile.analysis.fees.annual.toLocaleString()}`, icon: TrendingDown, color: "amber" },
                { label: "Documenti Analizzati", value: `${profile.documents.length}`, icon: Shield, color: "violet" },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--border)]/30"
                >
                  <card.icon className={`w-5 h-5 mb-3 text-${card.color}-500`} />
                  <div className="text-2xl font-bold">{card.value}</div>
                  <div className="text-xs text-[var(--text-tertiary)] mt-1">{card.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Asset Allocation */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                <h3 className="font-semibold mb-4">Allocazione Patrimonio</h3>
                <div className="space-y-4">
                  {profile.analysis.assets.map((asset) => (
                    <div key={asset.category}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="font-medium">{asset.category}</span>
                        <span className="text-[var(--text-secondary)]">€{asset.value.toLocaleString()} ({asset.pct}%)</span>
                      </div>
                      <div className="h-3 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: asset.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${asset.pct}%` }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[var(--border)]/30">
                  <div className="flex -space-x-1">
                    {profile.analysis.assets.map((a) => (
                      <div key={a.category} className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: a.color }} />
                    ))}
                  </div>
                  <span className="text-xs text-[var(--text-tertiary)]">{profile.analysis.assets.length} classi di asset identificate</span>
                </div>
              </div>

              {/* Cost analysis */}
              <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
                <h3 className="font-semibold mb-4">Analisi Costi</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-amber-800">Costi attuali</span>
                      <span className="text-lg font-bold text-amber-700">{profile.analysis.fees.pct}%</span>
                    </div>
                    <div className="h-2 bg-amber-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-amber-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((profile.analysis.fees.pct / 2.5) * 100, 100)}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-emerald-800">Benchmark fee-only</span>
                      <span className="text-lg font-bold text-emerald-700">{profile.analysis.fees.benchmark}%</span>
                    </div>
                    <div className="h-2 bg-emerald-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-emerald-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((profile.analysis.fees.benchmark / 2.5) * 100, 100)}%` }}
                        transition={{ duration: 0.8 }}
                      />
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-center">
                    <p className="text-sm text-blue-800">
                      Risparmio potenziale con consulenza fee-only: <span className="font-bold">€{Math.round((profile.analysis.fees.pct - profile.analysis.fees.benchmark) / 100 * profile.analysis.totalAssets).toLocaleString()}/anno</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Issues & Flags */}
            <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
              <h3 className="font-semibold mb-4">Segnalazioni & Inefficienze</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {profile.analysis.issues.map((issue, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-start gap-3 p-4 rounded-xl ${
                      issue.type === "warning" ? "bg-amber-50 border border-amber-100" : "bg-blue-50 border border-blue-100"
                    }`}
                  >
                    <AlertTriangle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      issue.type === "warning" ? "text-amber-500" : "text-blue-500"
                    }`} />
                    <span className={`text-sm ${
                      issue.type === "warning" ? "text-amber-800" : "text-blue-800"
                    }`}>{issue.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
