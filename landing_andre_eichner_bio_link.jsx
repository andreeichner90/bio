import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  MessageCircle,
  Mail,
  ArrowRight,
  ShieldCheck,
  LineChart,
  PiggyBank,
  ClipboardList,
  Phone,
  Globe,
  Star,
  Quote,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// === CONFIGURAÇÕES RÁPIDAS (substitua pelos seus links) ===
const LINKS = {
  agenda: "#", // ex.: https://cal.com/seuusuario/30min ou https://calendly.com/...
  whatsapp: "https://wa.me/55XXXXXXXXXXX?text=Olá%20André,%20vim%20do%20Instagram%20e%20quero%20conversar%20sobre%20planejamento%20financeiro.",
  email: "mailto:contato@andreeichner.com.br?subject=Planejamento%20Financeiro",
  diagnosticoRapido: "#", // ex.: link do Google Forms de diagnóstico simplificado
  instagram: "https://instagram.com/andreeichner", // ajuste
  linkedin: "https://www.linkedin.com/in/andreeichner/", // ajuste
  youtube: "#", // ajuste
  site: "#", // se houver um site principal
};

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AndreEichnerBioLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 text-slate-900 dark:text-slate-100">
      {/* Hero */}
      <header className="max-w-6xl mx-auto px-6 pt-16">
        <motion.div
          className="flex flex-col items-center text-center"
          initial="initial"
          animate="animate"
          variants={fadeUp}
        >
          {/* Avatar inicial (substituir por foto futuramente) */}
          <div className="w-24 h-24 rounded-full bg-slate-200 dark:bg-slate-800 grid place-items-center shadow-inner mb-6">
            <span className="text-2xl font-semibold tracking-wide">AE</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            André Eichner
          </h1>
          <p className="mt-2 text-base md:text-lg text-slate-600 dark:text-slate-300">
            Planejador Financeiro Pessoal · CEA
          </p>

          <p className="mt-6 max-w-3xl text-lg md:text-xl text-slate-700 dark:text-slate-200">
            Clareza, estratégia e execução para transformar decisões financeiras em qualidade de vida.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="secondary" className="text-slate-700 dark:text-slate-200">
              <ShieldCheck className="inline-block size-4 mr-1" /> CEA® Certificado
            </Badge>
            <Badge variant="outline" className="text-slate-700 dark:text-slate-200">
              Metodologia baseada no CFP® (Planejar)
            </Badge>
            <Badge variant="outline" className="text-slate-700 dark:text-slate-200">
              Atuação remota e presencial (RS)
            </Badge>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" className="group" asChild>
              <a href={LINKS.agenda} target="_blank" rel="noreferrer">
                Agendar uma conversa
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href={LINKS.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 size-5" /> WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={LINKS.email}>
                <Mail className="mr-2 size-5" /> E-mail
              </a>
            </Button>
          </div>
        </motion.div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        {/* Proposta de Valor */}
        <motion.section className="mt-16" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeUp}>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                icon: <ClipboardList className="size-5" />, title: "Diagnóstico 360°",
                desc: "Mapeamento completo de orçamento, patrimônio, riscos e objetivos para decisões com base em dados.",
              },
              {
                icon: <LineChart className="size-5" />, title: "Política de Investimentos (IPS)",
                desc: "Alocação alinhada ao seu perfil, liquidez e metas — com governança e revisões periódicas.",
              },
              {
                icon: <PiggyBank className="size-5" />, title: "Planos de Aposentadoria",
                desc: "Cenários de independência financeira, otimização tributária e disciplina de aportes.",
              },
              {
                icon: <ShieldCheck className="size-5" />, title: "Proteção e Riscos",
                desc: "Análise de seguros e blindagem financeira para preservar o que importa.",
              },
            ].map((item, i) => (
              <Card key={i} className="border-slate-200/60 dark:border-slate-700/60">
                <CardHeader className="space-y-2">
                  <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                    {item.icon}
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* Seção: Quem eu atendo */}
        <motion.section className="mt-16" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeUp}>
          <Card className="border-slate-200/60 dark:border-slate-700/60">
            <CardHeader>
              <CardTitle>Para quem é</CardTitle>
              <CardDescription>
                Profissionais e famílias que desejam organizar finanças, investir com método e tomar decisões com serenidade.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: "Organização & Fluxo de Caixa", text: "Controle total do dinheiro para estancar vazamentos e priorizar o que importa." },
                  { title: "Acumulação & Projetos de Vida", text: "Planos claros para curto, médio e longo prazos com marcos de progresso." },
                  { title: "Investimentos com Propósito", text: "Carteiras simples, eficientes e aderentes ao seu momento e horizonte." },
                ].map((b, idx) => (
                  <div key={idx} className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-5">
                    <h4 className="font-semibold mb-1">{b.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{b.text}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Depoimentos (placeholders) */}
        <motion.section className="mt-16" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeUp}>
          <h3 className="text-xl font-semibold mb-4">O que dizem</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <Card key={n} className="border-slate-200/60 dark:border-slate-700/60">
                <CardContent className="pt-6">
                  <Quote className="size-5 mb-3 opacity-60" />
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    “Depoimento do cliente #{n}. Texto breve destacando clareza no processo, disciplina de execução e confiança no acompanhamento.”
                  </p>
                  <div className="mt-3 text-xs text-slate-500">Cliente #{n} · Profissão</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* CTA Diagnóstico Rápido */}
        <motion.section className="mt-16" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeUp}>
          <Card className="border-slate-200/60 dark:border-slate-700/60 overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 md:p-10 grid md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-semibold">Diagnóstico Rápido (3 min)</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    Descubra seu momento financeiro e receba uma sugestão objetiva de próximos passos.
                  </p>
                </div>
                <div className="flex md:justify-end">
                  <Button size="lg" asChild>
                    <a href={LINKS.diagnosticoRapido} target="_blank" rel="noreferrer">
                      Acessar formulário
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Rodapé */}
        <motion.footer className="mt-20" initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeUp}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="font-semibold">André Eichner</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                Planejador Financeiro Pessoal · CEA
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" size="sm" asChild>
                <a href={LINKS.instagram} target="_blank" rel="noreferrer"><Globe className="mr-1 size-4" /> Instagram</a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Globe className="mr-1 size-4" /> LinkedIn</a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href={LINKS.youtube} target="_blank" rel="noreferrer"><Globe className="mr-1 size-4" /> YouTube</a>
              </Button>
              {LINKS.site !== "#" && (
                <Button variant="outline" size="sm" asChild>
                  <a href={LINKS.site} target="_blank" rel="noreferrer"><Globe className="mr-1 size-4" /> Site</a>
                </Button>
              )}
            </div>
          </div>
          <div className="mt-6 text-xs text-slate-500 leading-relaxed">
            Informações apresentadas têm caráter educacional e não constituem oferta ou recomendação de investimento. Decisões financeiras envolvem riscos e devem considerar seu perfil e objetivos. 
          </div>
          <div className="mt-2 text-xs text-slate-500">
            © {new Date().getFullYear()} André Eichner. Todos os direitos reservados.
          </div>
        </motion.footer>
      </main>

      {/* JSON-LD básico para SEO/Cartão */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "André Eichner",
            jobTitle: "Planejador Financeiro Pessoal",
            url: LINKS.site !== "#" ? LINKS.site : LINKS.instagram,
            sameAs: [LINKS.instagram, LINKS.linkedin, LINKS.youtube],
          }),
        }}
      />
    </div>
  );
}
