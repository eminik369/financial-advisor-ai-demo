"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  UserCheck,
  FileText,
  TrendingUp,
  MessageSquare,
  BarChart3,
  Globe,
  Target,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Brain,
  ChevronDown,
  Info,
} from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Onboarding Intelligente",
    subtitle: "Profilazione Cliente",
    description:
      "Guida i clienti attraverso un percorso intuitivo di raccolta dati. Genera profili strutturati, evidenzia priorità e prepara briefing pre-consulenza automatici.",
    gradient: "from-blue-500 to-cyan-400",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: FileText,
    title: "Analisi Documenti",
    subtitle: "Elaborazione Finanziaria",
    description:
      "Carica estratti conto, polizze, piani pensione e mutui. L'AI estrae, organizza e visualizza asset, costi, inefficienze e rischi di concentrazione.",
    gradient: "from-violet-500 to-purple-400",
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    icon: TrendingUp,
    title: "Scenari Previsionali",
    subtitle: "Diagnostica Portfolio",
    description:
      "Simulazioni su pensione, inflazione, stress di mercato e strategie di prelievo. Visualizzazioni chiare per decisioni consapevoli.",
    gradient: "from-emerald-500 to-teal-400",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: MessageSquare,
    title: "Report Automatici",
    subtitle: "Comunicazione Cliente",
    description:
      "Trasforma riunioni in verbali strutturati, punti chiave, azioni concordate ed email di follow-up pronte all'invio.",
    gradient: "from-amber-500 to-orange-400",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: BarChart3,
    title: "Previsioni Liquidità",
    subtitle: "Pianificazione PMI",
    description:
      "Analisi cash flow, pressioni stagionali, fabbisogno di capitale circolante e timing di finanziamento per clienti aziendali.",
    gradient: "from-rose-500 to-pink-400",
    color: "text-rose-500",
    bg: "bg-rose-50",
  },
  {
    icon: Globe,
    title: "Engagement Sito Web",
    subtitle: "Attrazione Clienti",
    description:
      "Assistente AI interattivo sul sito che guida i visitatori, identifica gap finanziari e genera snapshot personalizzati per convertire prospect.",
    gradient: "from-sky-500 to-blue-400",
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: Target,
    title: "Intelligence Prospect",
    subtitle: "Qualificazione & Outreach",
    description:
      "Valutazione lead, scoring, messaggi personalizzati e timing ottimale per follow-up basato su eventi e scadenze fiscali.",
    gradient: "from-indigo-500 to-violet-400",
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
];

const stats = [
  { value: "85%", label: "Riduzione tempo onboarding" },
  { value: "3x", label: "Più clienti gestiti" },
  { value: "60%", label: "Meno lavoro amministrativo" },
  { value: "95%", label: "Accuratezza analisi documenti" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <main className="relative">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 glass"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo-horizontal.png" alt="EE Partner" width={140} height={40} className="h-9 w-auto" />
          </div>
          <Link
            href="/demo"
            className="px-5 py-2 bg-[var(--accent)] text-white text-sm font-medium rounded-full hover:bg-[var(--accent-hover)] transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
          >
            Prova la Demo
          </Link>
        </div>
      </motion.nav>

      {/* Demo Banner */}
      <div className="fixed top-16 left-0 right-0 z-40 bg-blue-50/90 backdrop-blur-sm border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 py-2 flex items-center justify-center gap-2">
          <Info className="w-4 h-4 text-blue-500 flex-shrink-0" />
          <p className="text-xs text-blue-600 font-medium">
            Questa è una demo interattiva — Tutti i dati mostrati sono simulati a scopo dimostrativo
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background orbs */}
        <div className="orb w-[600px] h-[600px] bg-blue-400 top-[-200px] right-[-200px]" />
        <div className="orb w-[400px] h-[400px] bg-purple-400 bottom-[-100px] left-[-100px]" />
        <div className="orb w-[300px] h-[300px] bg-cyan-300 top-[30%] left-[20%]" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 md:px-16 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10"
          >
            <Image src="/logo-full.png" alt="EE Partner" width={200} height={200} className="h-32 w-auto mx-auto" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-600">Powered by AI</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.05] mb-6"
          >
            Le tue scelte meritano
            <br />
            <span className="gradient-text">chiarezza.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Un assistente AI per il consulente finanziario indipendente.
            Spiego, accompagno, metto ordine — con la potenza dell&apos;intelligenza artificiale.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[var(--accent)] text-white text-lg font-medium rounded-full hover:bg-[var(--accent-hover)] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:scale-105"
            >
              Esplora la Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur text-[var(--text-primary)] text-lg font-medium rounded-full border border-[var(--border)] hover:bg-white transition-all duration-300 hover:shadow-lg"
            >
              Scopri le Funzionalità
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-20"
          >
            <ChevronDown className="w-6 h-6 text-[var(--text-tertiary)] mx-auto animate-bounce" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Progettato per chi sceglie l&apos;indipendenza.
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Ogni aspetto è pensato per potenziare la consulenza fee-only.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Shield,
                title: "Indipendenza & Trasparenza",
                desc: "Fee-only, nessun conflitto di interesse. L'AI supporta una consulenza indipendente con totale trasparenza verso il cliente.",
              },
              {
                icon: Zap,
                title: "Efficienza Estrema",
                desc: "Automatizza analisi, report e follow-up. Concentrati su ciò che conta: ascoltare, spiegare, accompagnare.",
              },
              {
                icon: Brain,
                title: "Intelligenza Adattiva",
                desc: "L'AI si adatta al tuo stile di consulenza e ai bisogni di ogni cliente — dal giovane professionista all'imprenditore.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="relative p-8 rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border)]/50 card-hover"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Sette moduli.<br />Un unico ecosistema.
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Dall'onboarding al follow-up, ogni fase della consulenza è potenziata dall'AI.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                className={`relative p-8 rounded-[var(--radius-lg)] bg-white border border-[var(--border)]/30 card-hover overflow-hidden ${
                  i === features.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <div className={`w-full h-full bg-gradient-to-br ${feature.gradient} rounded-full blur-2xl`} />
                </div>
                <div className="relative">
                  <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center mb-5`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <div className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-1">
                    {feature.subtitle}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Come funziona.
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Tre passaggi per trasformare la tua consulenza.
            </p>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                step: "01",
                title: "Connetti",
                desc: "Il cliente completa l'onboarding guidato e carica i documenti finanziari. L'AI crea un profilo completo in pochi minuti.",
              },
              {
                step: "02",
                title: "Analizza",
                desc: "L'assistente elabora i dati, identifica pattern, rischi e opportunità. Genera scenari personalizzati e insights azionabili.",
              },
              {
                step: "03",
                title: "Agisci",
                desc: "Presenta raccomandazioni chiare ai clienti, automatizza report e follow-up. Concentrati sulla relazione, non sulla burocrazia.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-6 p-6 rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border)]/30"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg font-bold">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="orb w-[500px] h-[500px] bg-blue-400 top-[-100px] left-[50%] -translate-x-1/2" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 md:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image src="/logo-full.png" alt="EE Partner" width={160} height={160} className="h-24 w-auto mx-auto mb-8" />
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Pronto a fare<br />chiarezza?
            </h2>
            <p className="text-xl text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto">
              Esplora la demo interattiva e scopri come l&apos;AI può affiancare
              il consulente finanziario indipendente in ogni fase del lavoro.
            </p>
            <Link
              href="/demo"
              className="group inline-flex items-center gap-3 px-10 py-5 bg-[var(--text-primary)] text-white text-lg font-medium rounded-full hover:bg-[var(--text-primary)]/90 transition-all duration-300 hover:shadow-xl hover:scale-105"
            >
              Avvia la Demo Interattiva
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[var(--border)]/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-16 flex items-center justify-between text-sm text-[var(--text-tertiary)]">
          <div className="flex items-center gap-2">
            <Image src="/logo-horizontal.png" alt="EE Partner" width={100} height={28} className="h-7 w-auto" />
          </div>
          <span>Demo — Tutti i dati sono simulati</span>
        </div>
      </footer>
    </main>
  );
}
