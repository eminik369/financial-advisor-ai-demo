"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, TrendingUp, TrendingDown, AlertTriangle, Info, BarChart2 } from "lucide-react";

const scenarios = [
  {
    id: "retirement",
    label: "Pensione",
    description: "Sostenibilità del reddito pensionistico nei prossimi 30 anni",
    icon: "🏖️",
  },
  {
    id: "inflation",
    label: "Inflazione",
    description: "Impatto dell'inflazione sul potere d'acquisto",
    icon: "📈",
  },
  {
    id: "crash",
    label: "Stress Test",
    description: "Simulazione crollo di mercato del 40%",
    icon: "📉",
  },
  {
    id: "withdrawal",
    label: "Prelievo",
    description: "Strategie ottimali di prelievo dal patrimonio",
    icon: "💰",
  },
];

const scenarioResults: Record<string, {
  title: string;
  summary: string;
  chartData: { year: string; optimistic: number; base: number; pessimistic: number }[];
  insights: { type: "success" | "warning" | "danger"; text: string }[];
  recommendation: string;
}> = {
  retirement: {
    title: "Proiezione Reddito Pensionistico",
    summary: "Con il tasso di risparmio attuale, il patrimonio copre il 78% del reddito desiderato in pensione.",
    chartData: [
      { year: "2025", optimistic: 415, base: 415, pessimistic: 415 },
      { year: "2030", optimistic: 520, base: 470, pessimistic: 390 },
      { year: "2035", optimistic: 650, base: 540, pessimistic: 350 },
      { year: "2040", optimistic: 780, base: 590, pessimistic: 300 },
      { year: "2045", optimistic: 900, base: 620, pessimistic: 240 },
      { year: "2050", optimistic: 980, base: 580, pessimistic: 160 },
      { year: "2055", optimistic: 920, base: 480, pessimistic: 80 },
    ],
    insights: [
      { type: "success", text: "Scenario ottimistico: patrimonio sufficiente fino a 85 anni" },
      { type: "warning", text: "Scenario base: gap del 22% dal reddito target dopo i 75 anni" },
      { type: "danger", text: "Scenario pessimistico: esaurimento fondi a 78 anni" },
    ],
    recommendation: "Aumentare il contributo previdenziale del 5% e diversificare verso asset a reddito fisso progressivamente dopo i 55 anni.",
  },
  inflation: {
    title: "Impatto Inflazione sul Patrimonio",
    summary: "Con un'inflazione media del 3%, il potere d'acquisto si riduce del 26% in 10 anni.",
    chartData: [
      { year: "2025", optimistic: 100, base: 100, pessimistic: 100 },
      { year: "2027", optimistic: 96, base: 94, pessimistic: 90 },
      { year: "2029", optimistic: 93, base: 88, pessimistic: 81 },
      { year: "2031", optimistic: 90, base: 82, pessimistic: 73 },
      { year: "2033", optimistic: 87, base: 77, pessimistic: 66 },
      { year: "2035", optimistic: 85, base: 74, pessimistic: 60 },
    ],
    insights: [
      { type: "warning", text: "La liquidità (13% del portfolio) perde valore reale ogni anno" },
      { type: "warning", text: "Obbligazioni a tasso fisso non proteggono dall'inflazione" },
      { type: "success", text: "Componente azionaria offre protezione parziale nel lungo periodo" },
    ],
    recommendation: "Considerare l'inserimento di TIPS, immobili e commodities come hedge inflazionistico.",
  },
  crash: {
    title: "Stress Test — Crollo di Mercato -40%",
    summary: "Un crollo del 40% ridurrebbe il patrimonio di €166.000 con il portafoglio attuale.",
    chartData: [
      { year: "Pre-crash", optimistic: 415, base: 415, pessimistic: 415 },
      { year: "Crollo", optimistic: 310, base: 249, pessimistic: 200 },
      { year: "+1 Anno", optimistic: 370, base: 280, pessimistic: 210 },
      { year: "+2 Anni", optimistic: 420, base: 320, pessimistic: 230 },
      { year: "+3 Anni", optimistic: 470, base: 360, pessimistic: 250 },
      { year: "+5 Anni", optimistic: 550, base: 410, pessimistic: 290 },
    ],
    insights: [
      { type: "danger", text: "Perdita massima stimata: -€166.000 (-40%)" },
      { type: "warning", text: "Tempo di recupero stimato: 3-5 anni (scenario base)" },
      { type: "success", text: "La componente obbligazionaria limiterebbe le perdite al 29%" },
    ],
    recommendation: "Incrementare la diversificazione e inserire strumenti decorrelati per limitare il drawdown massimo al 25%.",
  },
  withdrawal: {
    title: "Strategie di Prelievo Ottimali",
    summary: "La regola del 4% consente un prelievo annuo di €16.600 senza esaurire il capitale in 30 anni.",
    chartData: [
      { year: "Anno 1", optimistic: 415, base: 415, pessimistic: 415 },
      { year: "Anno 5", optimistic: 430, base: 380, pessimistic: 340 },
      { year: "Anno 10", optimistic: 450, base: 340, pessimistic: 260 },
      { year: "Anno 15", optimistic: 460, base: 300, pessimistic: 180 },
      { year: "Anno 20", optimistic: 440, base: 250, pessimistic: 100 },
      { year: "Anno 25", optimistic: 400, base: 190, pessimistic: 30 },
      { year: "Anno 30", optimistic: 350, base: 120, pessimistic: 0 },
    ],
    insights: [
      { type: "success", text: "Tasso di prelievo sicuro: 3.5-4% annuo (€14.500-€16.600)" },
      { type: "warning", text: "Prelievi al 5% esauriscono il capitale entro 22 anni" },
      { type: "success", text: "Strategia bucket riduce il rischio di sequenza dei rendimenti" },
    ],
    recommendation: "Adottare una strategia bucket a 3 livelli: liquidità (2 anni), obbligazioni (5 anni), azionario (lungo termine).",
  },
};

export default function PortfolioModule() {
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const runScenario = (id: string) => {
    setSelectedScenario(id);
    setShowResult(false);
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setShowResult(true);
    }, 1500);
  };

  const result = selectedScenario ? scenarioResults[selectedScenario] : null;

  return (
    <div className="space-y-6">
      {/* Scenario Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {scenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => runScenario(s.id)}
            className={`p-5 rounded-[var(--radius-md)] border text-left transition-all duration-300 card-hover ${
              selectedScenario === s.id
                ? "border-blue-500 bg-blue-50 shadow-md"
                : "border-[var(--border)]/30 bg-white hover:border-blue-300"
            }`}
          >
            <div className="text-3xl mb-3">{s.icon}</div>
            <h3 className="font-semibold text-sm mb-1">{s.label}</h3>
            <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">{s.description}</p>
          </button>
        ))}
      </div>

      {/* Loading */}
      {isRunning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-12 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center mx-auto mb-4 pulse-glow">
            <BarChart2 className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-lg font-semibold mb-1">Simulazione in corso...</h3>
          <p className="text-sm text-[var(--text-secondary)]">Calcolo scenari e proiezioni</p>
          <div className="flex gap-1 justify-center mt-4">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Result */}
      {showResult && result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <h3 className="text-xl font-bold mb-2">{result.title}</h3>
            <p className="text-[var(--text-secondary)]">{result.summary}</p>
          </div>

          {/* Chart */}
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-semibold">Proiezione Scenari</h4>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[var(--text-tertiary)]">Ottimistico</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-[var(--text-tertiary)]">Base</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1.5 rounded-full bg-red-400" />
                  <span className="text-[var(--text-tertiary)]">Pessimistico</span>
                </div>
              </div>
            </div>

            {/* Simple visual chart */}
            <div className="relative h-64 flex items-end gap-1">
              {result.chartData.map((d, i) => {
                const max = Math.max(...result.chartData.flatMap(r => [r.optimistic, r.base, r.pessimistic]));
                return (
                  <div key={d.year} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex items-end gap-0.5 h-48">
                      <motion.div
                        className="flex-1 bg-emerald-400 rounded-t-md"
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.optimistic / max) * 100}%` }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                      />
                      <motion.div
                        className="flex-1 bg-blue-400 rounded-t-md"
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.base / max) * 100}%` }}
                        transition={{ duration: 0.6, delay: i * 0.1 + 0.05 }}
                      />
                      <motion.div
                        className="flex-1 bg-red-300 rounded-t-md"
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.pessimistic / max) * 100}%` }}
                        transition={{ duration: 0.6, delay: i * 0.1 + 0.1 }}
                      />
                    </div>
                    <span className="text-[10px] text-[var(--text-tertiary)] mt-1">{d.year}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Insights & Recommendation */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
              <h4 className="font-semibold mb-4">Insights Chiave</h4>
              <div className="space-y-3">
                {result.insights.map((insight, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-xl ${
                      insight.type === "success" ? "bg-emerald-50 border border-emerald-100" :
                      insight.type === "warning" ? "bg-amber-50 border border-amber-100" :
                      "bg-red-50 border border-red-100"
                    }`}
                  >
                    {insight.type === "success" ? <TrendingUp className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> :
                     insight.type === "warning" ? <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" /> :
                     <TrendingDown className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />}
                    <span className={`text-sm ${
                      insight.type === "success" ? "text-emerald-800" :
                      insight.type === "warning" ? "text-amber-800" :
                      "text-red-800"
                    }`}>{insight.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-[var(--radius-lg)] bg-gradient-to-br from-emerald-500 to-teal-400 text-white">
              <h4 className="font-semibold mb-3">Raccomandazione AI</h4>
              <p className="text-sm text-white/90 leading-relaxed">{result.recommendation}</p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-white/70">
                  Questa raccomandazione è basata sull'analisi degli scenari simulati e dovrebbe essere
                  discussa con il consulente finanziario per una valutazione personalizzata.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Empty state */}
      {!selectedScenario && !isRunning && (
        <div className="p-12 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border)]/30 text-center">
          <Play className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Seleziona uno Scenario</h3>
          <p className="text-[var(--text-secondary)] text-sm">
            Scegli uno degli scenari sopra per avviare la simulazione previsionale
          </p>
        </div>
      )}
    </div>
  );
}
