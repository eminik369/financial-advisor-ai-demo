"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, AlertTriangle, TrendingUp, TrendingDown, Calendar, DollarSign, ArrowRight, RotateCcw } from "lucide-react";

interface CompanyProfile {
  id: number;
  name: string;
  sector: string;
  employees: number;
  revenue: string;
  cashFlowData: { month: string; income: number; expenses: number; balance: number }[];
  kpis: { label: string; value: string; trend: string; positive: boolean }[];
  alerts: { severity: "high" | "medium" | "low"; title: string; description: string; action: string }[];
}

const companies: CompanyProfile[] = [
  {
    id: 1,
    name: "TechSolutions S.r.l.",
    sector: "PMI — Servizi IT · 25 dipendenti",
    employees: 25,
    revenue: "€1.1M",
    cashFlowData: [
      { month: "Gen", income: 85, expenses: 72, balance: 13 },
      { month: "Feb", income: 78, expenses: 80, balance: -2 },
      { month: "Mar", income: 92, expenses: 75, balance: 17 },
      { month: "Apr", income: 88, expenses: 90, balance: -2 },
      { month: "Mag", income: 95, expenses: 78, balance: 17 },
      { month: "Giu", income: 110, expenses: 85, balance: 25 },
      { month: "Lug", income: 70, expenses: 82, balance: -12 },
      { month: "Ago", income: 45, expenses: 78, balance: -33 },
      { month: "Set", income: 105, expenses: 80, balance: 25 },
      { month: "Ott", income: 98, expenses: 88, balance: 10 },
      { month: "Nov", income: 102, expenses: 95, balance: 7 },
      { month: "Dic", income: 120, expenses: 110, balance: 10 },
    ],
    kpis: [
      { label: "Fatturato Annuo", value: "€1.088K", trend: "+8%", positive: true },
      { label: "Margine Operativo", value: "12.4%", trend: "+1.2%", positive: true },
      { label: "Giorni Medi Incasso", value: "47 gg", trend: "+5 gg", positive: false },
      { label: "Burn Rate Mensile", value: "€84K", trend: "-2%", positive: true },
    ],
    alerts: [
      {
        severity: "high",
        title: "Crisi di liquidità prevista — Agosto",
        description: "Calo stagionale dei ricavi combinato con costi fissi genera un deficit di €33.000. Necessario anticipo linea di credito.",
        action: "Attivare fido bancario entro Giugno",
      },
      {
        severity: "medium",
        title: "Pressione fiscale — Aprile & Novembre",
        description: "Scadenze IVA e acconti IRPEF coincidono con mesi di margine ridotto.",
        action: "Accantonare riserva fiscale mensile di €8.000",
      },
      {
        severity: "low",
        title: "Opportunità di investimento — Giugno/Settembre",
        description: "Picchi di liquidità offrono opportunità per investimenti a breve termine.",
        action: "Valutare depositi vincolati o fondi monetari",
      },
    ],
  },
  {
    id: 2,
    name: "Studio Legale Bianchi & Associati",
    sector: "Studio professionale · 8 professionisti",
    employees: 8,
    revenue: "€580K",
    cashFlowData: [
      { month: "Gen", income: 35, expenses: 42, balance: -7 },
      { month: "Feb", income: 48, expenses: 40, balance: 8 },
      { month: "Mar", income: 55, expenses: 45, balance: 10 },
      { month: "Apr", income: 42, expenses: 48, balance: -6 },
      { month: "Mag", income: 50, expenses: 43, balance: 7 },
      { month: "Giu", income: 62, expenses: 46, balance: 16 },
      { month: "Lug", income: 58, expenses: 44, balance: 14 },
      { month: "Ago", income: 20, expenses: 38, balance: -18 },
      { month: "Set", income: 45, expenses: 42, balance: 3 },
      { month: "Ott", income: 52, expenses: 44, balance: 8 },
      { month: "Nov", income: 48, expenses: 50, balance: -2 },
      { month: "Dic", income: 65, expenses: 55, balance: 10 },
    ],
    kpis: [
      { label: "Fatturato Annuo", value: "€580K", trend: "+3%", positive: true },
      { label: "Margine Operativo", value: "17.2%", trend: "+0.8%", positive: true },
      { label: "Giorni Medi Incasso", value: "72 gg", trend: "+12 gg", positive: false },
      { label: "Burn Rate Mensile", value: "€45K", trend: "+3%", positive: false },
    ],
    alerts: [
      {
        severity: "high",
        title: "Tempi di incasso critici — 72 giorni",
        description: "I tempi di incasso sono oltre la media del settore (45 gg). Rischio di tensione di cassa nei mesi con poche fatturazioni.",
        action: "Implementare politica di sollecito a 30/60 giorni e acconti su incarichi",
      },
      {
        severity: "high",
        title: "Deficit Agosto — Chiusura estiva",
        description: "La chiusura estiva riduce i ricavi del 65% ma i costi fissi rimangono. Deficit previsto €18.000.",
        action: "Costituire riserva di €20.000 entro Giugno",
      },
      {
        severity: "medium",
        title: "Scadenze fiscali Aprile e Novembre",
        description: "Le scadenze IRPEF e contributi previdenziali coincidono con mesi di margine basso.",
        action: "Pianificare accantonamenti mensili di €5.000 per il fisco",
      },
    ],
  },
  {
    id: 3,
    name: "Colombo Import-Export S.r.l.",
    sector: "Commercio internazionale · 40 dipendenti",
    employees: 40,
    revenue: "€3.2M",
    cashFlowData: [
      { month: "Gen", income: 180, expenses: 210, balance: -30 },
      { month: "Feb", income: 220, expenses: 200, balance: 20 },
      { month: "Mar", income: 310, expenses: 240, balance: 70 },
      { month: "Apr", income: 280, expenses: 260, balance: 20 },
      { month: "Mag", income: 250, expenses: 230, balance: 20 },
      { month: "Giu", income: 200, expenses: 220, balance: -20 },
      { month: "Lug", income: 190, expenses: 210, balance: -20 },
      { month: "Ago", income: 120, expenses: 180, balance: -60 },
      { month: "Set", income: 350, expenses: 280, balance: 70 },
      { month: "Ott", income: 380, expenses: 300, balance: 80 },
      { month: "Nov", income: 340, expenses: 290, balance: 50 },
      { month: "Dic", income: 300, expenses: 320, balance: -20 },
    ],
    kpis: [
      { label: "Fatturato Annuo", value: "€3.120K", trend: "+12%", positive: true },
      { label: "Margine Operativo", value: "8.1%", trend: "-0.5%", positive: false },
      { label: "Giorni Medi Incasso", value: "58 gg", trend: "+8 gg", positive: false },
      { label: "Burn Rate Mensile", value: "€245K", trend: "+6%", positive: false },
    ],
    alerts: [
      {
        severity: "high",
        title: "Crisi liquidità Agosto — Deficit €60K",
        description: "Il calo stagionale degli ordini combinato con pagamenti fornitori esteri genera il peggior deficit dell'anno.",
        action: "Negoziare dilazione pagamenti fornitori e attivare anticipo fatture",
      },
      {
        severity: "high",
        title: "Rischio cambio — Esposizione USD/EUR",
        description: "Il 35% degli acquisti è in dollari. Fluttuazioni del cambio possono erodere il margine di 2-3 punti.",
        action: "Valutare copertura con contratti forward per il Q3-Q4",
      },
      {
        severity: "medium",
        title: "Margine operativo in calo",
        description: "Il margine è sceso al 8.1% (-0.5%) per aumento costi logistici e materie prime.",
        action: "Revisione listino prezzi e rinegoziazione contratti di trasporto",
      },
      {
        severity: "low",
        title: "Picco liquidità Settembre-Novembre",
        description: "I mesi autunnali generano surplus per €200K. Opportunità di investimento temporaneo.",
        action: "Pianificare investimenti a breve termine con scadenza Gennaio",
      },
    ],
  },
];

export default function LiquidityModule() {
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);

  const company = companies.find((c) => c.id === selectedCompany);

  const runAnalysis = () => {
    setShowAnalysis(false);
    setSelectedMonth(null);
    setTimeout(() => setShowAnalysis(true), 1500);
  };

  const handleReset = () => {
    setSelectedCompany(null);
    setShowAnalysis(false);
    setSelectedMonth(null);
  };

  if (!company) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-2">Seleziona un&apos;Azienda Cliente</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Ogni azienda ha un profilo di cash flow diverso con criticità e opportunità specifiche
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {companies.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedCompany(c.id)}
              className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 text-left hover:border-rose-300 hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold mb-1">{c.name}</h4>
              <p className="text-sm text-[var(--text-secondary)] mb-3">{c.sector}</p>
              <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                <DollarSign className="w-3.5 h-3.5" />
                Fatturato {c.revenue}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  const maxValue = Math.max(...company.cashFlowData.map((d) => Math.max(d.income, d.expenses)));

  return (
    <div className="space-y-6">
      {/* Company header */}
      <div className="flex items-center justify-between p-5 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-400 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">{company.name}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{company.sector} · Fatturato {company.revenue}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors" title="Cambia azienda">
            <RotateCcw className="w-4 h-4 text-[var(--text-tertiary)]" />
          </button>
          <button
            onClick={runAnalysis}
            className="px-5 py-2.5 bg-[var(--accent)] text-white text-sm font-medium rounded-full hover:bg-[var(--accent-hover)] transition-all hover:shadow-lg"
          >
            Analizza Cash Flow
          </button>
        </div>
      </div>

      {showAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {company.kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-[var(--radius-md)] bg-white border border-[var(--border)]/30"
              >
                <p className="text-xs text-[var(--text-tertiary)] mb-1">{kpi.label}</p>
                <p className="text-2xl font-bold mb-1">{kpi.value}</p>
                <div className={`flex items-center gap-1 text-xs font-medium ${kpi.positive ? "text-emerald-600" : "text-red-500"}`}>
                  {kpi.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.trend}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cash Flow Chart */}
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold">Previsione Cash Flow 12 Mesi</h3>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[var(--text-tertiary)]">Entrate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1.5 rounded-full bg-rose-400" />
                  <span className="text-[var(--text-tertiary)]">Uscite</span>
                </div>
              </div>
            </div>

            <div className="flex items-end gap-2 h-56">
              {company.cashFlowData.map((d, i) => (
                <div
                  key={d.month}
                  className="flex-1 flex flex-col items-center cursor-pointer group"
                  onClick={() => setSelectedMonth(i)}
                >
                  <div className="w-full flex items-end gap-0.5 h-44 relative">
                    <motion.div
                      className="flex-1 bg-emerald-400 rounded-t-md group-hover:bg-emerald-500 transition-colors"
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.income / maxValue) * 100}%` }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                    />
                    <motion.div
                      className="flex-1 bg-rose-300 rounded-t-md group-hover:bg-rose-400 transition-colors"
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.expenses / maxValue) * 100}%` }}
                      transition={{ duration: 0.5, delay: i * 0.05 + 0.1 }}
                    />
                    {d.balance < 0 && (
                      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                      </div>
                    )}
                  </div>
                  <span className={`text-[10px] mt-2 ${
                    selectedMonth === i ? "font-bold text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                  }`}>
                    {d.month}
                  </span>
                </div>
              ))}
            </div>

            {selectedMonth !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 p-4 rounded-xl bg-[var(--bg-secondary)] grid grid-cols-3 gap-4 text-center"
              >
                <div>
                  <p className="text-xs text-[var(--text-tertiary)]">Entrate</p>
                  <p className="text-lg font-bold text-emerald-600">€{company.cashFlowData[selectedMonth].income}K</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-tertiary)]">Uscite</p>
                  <p className="text-lg font-bold text-rose-500">€{company.cashFlowData[selectedMonth].expenses}K</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-tertiary)]">Saldo</p>
                  <p className={`text-lg font-bold ${company.cashFlowData[selectedMonth].balance >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {company.cashFlowData[selectedMonth].balance >= 0 ? "+" : ""}€{company.cashFlowData[selectedMonth].balance}K
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Alerts */}
          <div className="p-6 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30">
            <h3 className="font-semibold mb-4">Alert & Raccomandazioni</h3>
            <div className="space-y-3">
              {company.alerts.map((alert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className={`p-4 rounded-xl border ${
                    alert.severity === "high"
                      ? "bg-red-50 border-red-100"
                      : alert.severity === "medium"
                      ? "bg-amber-50 border-amber-100"
                      : "bg-emerald-50 border-emerald-100"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        alert.severity === "high" ? "text-red-500" : alert.severity === "medium" ? "text-amber-500" : "text-emerald-500"
                      }`}
                    />
                    <div>
                      <h4 className="font-semibold text-sm mb-1">{alert.title}</h4>
                      <p className="text-xs text-[var(--text-secondary)] mb-2">{alert.description}</p>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                        <ArrowRight className="w-3 h-3" />
                        {alert.action}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {!showAnalysis && (
        <div className="p-12 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] text-center">
          <Calendar className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-3 opacity-30" />
          <h3 className="font-semibold mb-2">Analisi Cash Flow</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Clicca &quot;Analizza Cash Flow&quot; per generare la previsione di liquidità a 12 mesi
          </p>
        </div>
      )}
    </div>
  );
}
