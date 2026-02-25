'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
/* ─── Inline icon components ─────────────────────────────── */
const IconArrow = ({ cls = 'h-4 w-4' }: { cls?: string }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const IconCheck = ({ cls = 'h-4 w-4' }: { cls?: string }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.122 1.526 5.856L.057 23.215a.75.75 0 0 0 .91.91l5.36-1.469A11.947 11.947 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.154-1.434l-.37-.22-3.83 1.049 1.049-3.83-.22-.37A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

/* ─── Data ────────────────────────────────────────────────── */
const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#portfolio', label: 'Portfólio' },
  { href: '#contato', label: 'Contato' },
];

const services = [
  {
    gradient: 'from-blue-500 to-blue-700',
    title: 'Sites & Landing Pages',
    desc: 'Criamos sites responsivos, rápidos e otimizados para converter visitantes em clientes.',
    features: ['Design responsivo', 'Otimização SEO', 'Velocidade otimizada', 'Analytics integrado'],
    href: '/servicos/criacao-sites',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    gradient: 'from-violet-500 to-violet-700',
    title: 'Automação & Chatbots',
    desc: 'Automatizamos atendimentos via WhatsApp, e-mail e redes sociais com inteligência artificial.',
    features: ['Chatbots com IA', 'Integração CRM', 'Respostas automáticas', 'Métricas em tempo real'],
    href: '/servicos/automacao',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    gradient: 'from-emerald-500 to-emerald-700',
    title: 'Sistemas & ERPs',
    desc: 'Desenvolvemos sistemas robustos e painéis personalizados para a sua operação.',
    features: ['ERPs e gestão', 'Web e mobile apps', 'Integrações de API', 'Painéis personalizados'],
    href: '/servicos/desenvolvimento-sistemas',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 10h8M8 14h4" />
      </svg>
    ),
  },
  {
    gradient: 'from-orange-500 to-orange-700',
    title: 'Aplicativos Mobile',
    desc: 'Apps nativos e híbridos para Android e iOS com experiência de usuário premium.',
    features: ['Android e iOS', 'UI/UX moderna', 'Integração com APIs', 'Publicação nas lojas'],
    href: '/servicos/criacao-aplicativos',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    gradient: 'from-pink-500 to-rose-600',
    title: 'Imagens e Vídeos com IA',
    desc: 'Criamos conteúdo visual de alta qualidade com IA generativa para redes sociais, anúncios e campanhas.',
    features: ['Imagens para redes sociais', 'Vídeos gerados com IA', 'Motion graphics', 'Conteúdo para anúncios'],
    href: '/servicos/criacao-ia',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
];

const portfolio = [
  {
    img: 'https://image.thum.io/get/width/1200/crop/700/https://dra-kayenni-site.vercel.app',
    tag: 'Site Médico',
    title: 'Dra. Kayenni',
    desc: 'Site profissional para médica com design moderno, apresentação de especialidades e agendamento online.',
    href: 'https://dra-kayenni-site.vercel.app',
    result: 'Entregue no prazo',
    external: true,
  },
  {
    img: '',
    tag: 'Plataforma',
    title: 'Tallents',
    desc: 'Plataforma de conexão entre talentos e oportunidades com design moderno e experiência de usuário premium.',
    href: 'https://tallents-platform.vercel.app',
    result: 'Entregue no prazo',
    external: true,
  },
  {
    img: 'https://picsum.photos/seed/educacao-bg/1200/700',
    tag: 'Plataforma',
    title: 'Plataforma Educacional',
    desc: 'LMS completo com aulas ao vivo, avaliações e certificados digitais automáticos.',
    href: '/portfolio/plataforma-educacional',
    result: '5.000+ alunos',
    external: false,
  },
  {
    img: 'https://picsum.photos/seed/dashboard-bg/1200/700',
    tag: 'Dashboard',
    title: 'Dashboard Corporativo',
    desc: 'Painel administrativo com analytics em tempo real e relatórios automatizados.',
    href: '/portfolio/dashboard-corporativo',
    result: '-60% retrabalho',
    external: false,
  },
];

const steps = [
  { n: '01', t: 'Descoberta', d: 'Entendemos seus objetivos, público-alvo e diferenciais para construir a estratégia ideal.' },
  { n: '02', t: 'Planejamento', d: 'Criamos um roadmap claro com escopo, prazos e entregáveis definidos em detalhes.' },
  { n: '03', t: 'Desenvolvimento', d: 'Nossa equipe executa com metodologia ágil, mantendo você informado em cada etapa.' },
  { n: '04', t: 'Entrega & Suporte', d: 'Lançamos o projeto e oferecemos suporte contínuo para garantir sucesso a longo prazo.' },
];

const WA_LINK =
  'https://wa.me/5511963965967?text=Ol%C3%A1!%20Tenho%20interesse%20em%20uma%20solu%C3%A7%C3%A3o%20digital';

/* ─── Page ────────────────────────────────────────────────── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="bg-white text-slate-900">

      {/* ════════════════════════════════ HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/robot-logo.png" alt="BG Solutions" width={40} height={40} className="h-10 w-10 object-contain" />
            <span className="text-xl font-extrabold tracking-tight">
              BG<span className="text-blue-600">Solutions</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a href="#contato" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
              Fale Conosco
            </a>
          </div>

          <button
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200/60 bg-white md:hidden">
            <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3">
              {navLinks.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  {n.label}
                </a>
              ))}
              <div className="mt-2 grid gap-2">
                <a href="#contato" onClick={() => setMenuOpen(false)} className="rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white">
                  Fale Conosco
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ════════════════════════════════ HERO */}
      <section className="relative overflow-hidden bg-slate-950">
        {/* Glow blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />
          <div className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-violet-600/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-24 lg:grid-cols-2 lg:px-8 lg:py-36">
          {/* Left */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
              Agência de Tecnologia Digital
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Soluções digitais que{' '}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                impulsionam resultados
              </span>
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-400">
              Desenvolvemos sites, automações e sistemas sob medida para transformar
              seu negócio na era digital com tecnologia de ponta.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
              >
                Solicitar orçamento grátis <IconArrow />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Ver portfólio
              </a>
            </div>

            {/* Pilares */}
            <div className="mt-10 flex flex-wrap gap-6 border-t border-slate-800 pt-8">
              {[
                { icon: '✅', label: 'Entrega no prazo' },
                { icon: '💬', label: 'Comunicação clara' },
                { icon: '🔧', label: 'Suporte pós-entrega' },
                { icon: '🚀', label: 'Qualidade garantida' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="text-lg">{icon}</span>
                  <span className="text-sm font-medium text-slate-300">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — code mockup */}
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/20 to-violet-600/10 blur-2xl" />
            <div className="relative rounded-2xl border border-slate-700/60 bg-slate-900/70 p-3 shadow-2xl">

              {/* Editor chrome */}
              <div className="overflow-hidden rounded-xl">
                <div className="flex items-center gap-1.5 bg-slate-800/80 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  <div className="ml-3 flex gap-1">
                    <span className="rounded px-3 py-0.5 text-[10px] font-medium text-white bg-slate-700">page.tsx</span>
                    <span className="px-3 py-0.5 text-[10px] text-slate-500">globals.css</span>
                    <span className="px-3 py-0.5 text-[10px] text-slate-500">layout.tsx</span>
                  </div>
                </div>

                {/* Code lines */}
                <div className="bg-slate-950 px-5 py-5 font-mono text-[11px] leading-[1.85] select-none">
                  <div><span className="text-violet-400">import</span> <span className="text-sky-300">&#123; useState &#125;</span> <span className="text-violet-400">from</span> <span className="text-emerald-400">&apos;react&apos;</span></div>
                  <div><span className="text-violet-400">import</span> <span className="text-sky-300">Link</span> <span className="text-violet-400">from</span> <span className="text-emerald-400">&apos;next/link&apos;</span></div>
                  <div className="mt-3"><span className="text-violet-400">export default function</span> <span className="text-yellow-300">Home</span><span className="text-slate-400">() &#123;</span></div>
                  <div className="pl-5"><span className="text-violet-400">return</span> <span className="text-slate-400">(</span></div>
                  <div className="pl-9"><span className="text-blue-400">&lt;main</span> <span className="text-emerald-300">className</span><span className="text-slate-400">=</span><span className="text-orange-300">&quot;bg-slate-950&quot;</span><span className="text-blue-400">&gt;</span></div>
                  <div className="pl-14"><span className="text-blue-400">&lt;Hero</span> <span className="text-emerald-300">title</span><span className="text-slate-400">=</span><span className="text-orange-300">&quot;BG Solutions&quot;</span> <span className="text-blue-400">/&gt;</span></div>
                  <div className="pl-14"><span className="text-blue-400">&lt;Services</span> <span className="text-emerald-300">data</span><span className="text-slate-400">=&#123;</span><span className="text-sky-300">services</span><span className="text-slate-400">&#125;</span> <span className="text-blue-400">/&gt;</span></div>
                  <div className="pl-14"><span className="text-blue-400">&lt;Portfolio</span> <span className="text-emerald-300">items</span><span className="text-slate-400">=&#123;</span><span className="text-sky-300">portfolio</span><span className="text-slate-400">&#125;</span> <span className="text-blue-400">/&gt;</span></div>
                  <div className="pl-14"><span className="text-blue-400">&lt;Contact</span> <span className="text-blue-400">/&gt;</span></div>
                  <div className="pl-9"><span className="text-blue-400">&lt;/main&gt;</span></div>
                  <div className="pl-5"><span className="text-slate-400">)</span></div>
                  <div><span className="text-slate-400">&#125;</span></div>
                  <div className="mt-3 flex items-center gap-2 border-t border-slate-800/60 pt-3">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    <span className="text-slate-500 text-[10px]">Compiled successfully &mdash; 94ms</span>
                  </div>
                </div>
              </div>

              {/* Floating perf badge top-right */}
              <div className="absolute -right-5 -top-5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-2xl">
                <p className="text-[10px] text-slate-400">Performance</p>
                <p className="text-xl font-extrabold text-green-400">99<span className="text-sm text-slate-400">/100</span></p>
              </div>

            </div>

            {/* Floating badge bottom-left */}
            <div className="absolute -bottom-5 -left-5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/20">
                  <IconCheck cls="h-5 w-5 text-green-400" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Projeto entregue!</p>
                  <p className="text-xs text-slate-400">No prazo e com qualidade</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ TECH STRIP */}
      <section className="border-y border-slate-100 bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Tecnologias que dominamos
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'React Native', 'PostgreSQL', 'AWS'].map((t) => (
              <span key={t} className="text-sm font-bold text-slate-400 transition hover:text-blue-600">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ SOBRE */}
      <section id="sobre" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Text */}
            <div>
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                Sobre nós
              </span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 lg:text-4xl">
                Uma agência técnica focada em{' '}
                <span className="text-blue-600">resultados mensuráveis</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Somos especialistas em transformar desafios digitais em soluções eficientes.
                Nossa equipe combina experiência técnica com visão estratégica para entregar
                projetos que geram impacto real no seu negócio.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Equipe certificada com experiência em projetos internacionais',
                  'Metodologia ágil com entregas contínuas e transparentes',
                  'Suporte pós-lançamento incluso em todos os projetos',
                  'Código limpo, escalável e bem documentado',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100">
                      <IconCheck cls="h-3 w-3 text-blue-600" />
                    </span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contato" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                Fale com nossa equipe <IconArrow />
              </a>
            </div>

            {/* Commitment cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '✅', title: 'Entrega no Prazo', desc: 'Comprometimento real com os prazos acordados desde o início.', bg: 'bg-blue-50 border-blue-100' },
                { emoji: '💬', title: 'Comunicação Clara', desc: 'Atualizações constantes em cada etapa do desenvolvimento.', bg: 'bg-violet-50 border-violet-100' },
                { emoji: '🔧', title: 'Suporte Pós-entrega', desc: 'Acompanhamento dedicado após o lançamento do seu projeto.', bg: 'bg-emerald-50 border-emerald-100' },
                { emoji: '🚀', title: 'Qualidade no Código', desc: 'Código limpo, escalável e preparado para crescer com você.', bg: 'bg-orange-50 border-orange-100' },
              ].map(({ emoji, title, desc, bg }) => (
                <div key={title} className={`rounded-2xl border p-6 ${bg}`}>
                  <div className="mb-3 text-3xl">{emoji}</div>
                  <div className="text-base font-extrabold text-slate-900">{title}</div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ COMO TRABALHAMOS */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-400">
              Nosso processo
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-white lg:text-4xl">Como trabalhamos</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Um processo claro e eficiente para garantir que seu projeto seja entregue com qualidade e dentro do prazo.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="group relative rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500/50"
              >
                <div className="mb-3 text-5xl font-extrabold text-blue-600/25 transition group-hover:text-blue-500/40">
                  {s.n}
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{s.t}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ SERVIÇOS */}
      <section id="servicos" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              Nossos serviços
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 lg:text-4xl">Soluções Digitais Completas</h2>
            <p className="mt-4 max-w-xl text-slate-600">
              Desenvolvemos tecnologias que impulsionam o crescimento do seu negócio.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} text-white`}>
                  {s.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                <ul className="mb-6 space-y-1.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                      <IconCheck cls="h-3.5 w-3.5 shrink-0 text-blue-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={s.href} className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition group-hover:gap-2">
                  Saiba mais <IconArrow />
                </Link>
              </div>
            ))}
          </div>

          {/* Services CTA */}
          <div className="mt-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-center text-white shadow-xl md:p-12">
            <h3 className="text-2xl font-extrabold md:text-3xl">Não encontrou o que precisa?</h3>
            <p className="mx-auto mt-3 max-w-xl text-blue-200">
              Cada desafio é único. Fale com a gente e criaremos uma solução personalizada para o seu negócio.
            </p>
            <a href="#contato" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
              Falar com especialista <IconArrow />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ PORTFÓLIO */}
      <section id="portfolio" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              Portfólio
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 lg:text-4xl">
              Projetos que geraram resultados
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              Conheça alguns dos projetos que desenvolvemos e os resultados alcançados para nossos clientes.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {portfolio.map((p) => (
              <article
                key={p.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Preview area */}
                {p.external ? (
                  <div className="overflow-hidden rounded-t-2xl border-b border-slate-200">
                    {/* Browser chrome */}
                    <div className="flex items-center gap-2 bg-slate-900 px-3 py-2">
                      <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                      </div>
                      <div className="flex-1 truncate rounded bg-slate-700 px-2 py-0.5 text-center text-xs text-slate-400">
                        {p.href.replace('https://', '')}
                      </div>
                    </div>
                    {/* Scaled iframe */}
                    <div className="relative h-52 overflow-hidden bg-slate-100">
                      <iframe
                        src={p.href}
                        title={p.title}
                        style={{
                          overflow: 'hidden',
                          width: '200%',
                          height: '200%',
                          transform: 'scale(0.5)',
                          transformOrigin: 'top left',
                          pointerEvents: 'none',
                          border: 'none',
                        }}
                      />
                      {/* Badges */}
                      <div className="absolute left-3 top-3">
                        <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          {p.tag}
                        </span>
                      </div>
                      <div className="absolute right-3 top-3">
                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                          {p.result}
                        </span>
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ pointerEvents: 'auto' }}
                          className="translate-y-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-slate-900 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          Abrir site completo ↗
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative overflow-hidden">
                    <Image
                      src={p.img}
                      width={1200}
                      height={700}
                      alt={p.title}
                      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {p.tag}
                      </span>
                    </div>
                    <div className="absolute right-4 top-4">
                      <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                        {p.result}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold text-slate-900">{p.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                  {p.external ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition group-hover:gap-2"
                    >
                      Ver site ao vivo <IconArrow />
                    </a>
                  ) : (
                    <Link href={p.href} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 transition group-hover:gap-2">
                      Ver detalhes <IconArrow />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="#contato" className="inline-flex items-center gap-2 rounded-xl border-2 border-blue-600 px-7 py-3 text-sm font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white">
              Quero um projeto como esses <IconArrow />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ CTA BANNER */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            Pronto para começar?
          </span>
          <h2 className="mt-6 text-3xl font-extrabold text-white lg:text-5xl">
            Vamos construir algo{' '}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              incrível juntos
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
            Entre em contato agora e receba um orçamento gratuito e personalizado para o seu projeto.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="#contato" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500">
              Solicitar orçamento grátis <IconArrow />
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-green-500 hover:text-green-400"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ CONTATO */}
      <section id="contato" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              Contato
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 lg:text-4xl">Fale com nossa equipe</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-600">
              Preencha o formulário e entraremos em contato em até 24 horas com uma proposta personalizada.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Info panel */}
            <div className="space-y-5 lg:col-span-2">
              <div className="rounded-2xl bg-slate-950 p-8 text-white">
                <h3 className="mb-6 text-xl font-bold">Informações de contato</h3>
                <div className="space-y-5">
                  {[
                    {
                      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
                      label: 'Telefone', value: '(11) 96396-5967',
                    },
                    {
                      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
                      label: 'E-mail', value: 'bgsolutionsdigital@gmail.com',
                    },
                    {
                      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
                      label: 'Endereço', value: 'Av. Tecnologia, 123 – São Paulo, SP',
                    },
                    {
                      icon: <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
                      label: 'Horário', value: 'Seg–Sex: 9h–18h | Sáb: 9h–13h',
                    },
                  ].map((info) => (
                    <div key={info.label} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">{info.label}</p>
                        <p className="text-sm font-medium text-white">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-slate-800 pt-6">
                  <h4 className="mb-3 text-sm font-semibold text-slate-300">Dúvidas Frequentes</h4>
                  <ul className="space-y-3 text-sm text-slate-400">
                    <li><strong className="text-slate-200">Prazo médio?</strong> De 7 a 30 dias conforme a complexidade.</li>
                    <li><strong className="text-slate-200">Como funciona o orçamento?</strong> Enviamos proposta em até 24h.</li>
                    <li><strong className="text-slate-200">Atendimento remoto?</strong> Sim, atendemos todo o Brasil.</li>
                  </ul>
                </div>
              </div>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-green-500 p-4 font-bold text-white shadow-lg shadow-green-500/20 transition hover:bg-green-600"
              >
                <WhatsAppIcon /> Falar pelo WhatsApp
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="flex h-full min-h-[400px] items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-12 text-center">
                  <div>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                      <IconCheck cls="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">Mensagem enviada!</h3>
                    <p className="mt-2 text-slate-600">Recebemos seu contato e responderemos em até 24 horas.</p>
                    <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-blue-600 hover:underline">
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Nome completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        required type="text" placeholder="Seu nome"
                        value={form.name}
                        onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        E-mail <span className="text-red-500">*</span>
                      </label>
                      <input
                        required type="email" placeholder="seu@email.com"
                        value={form.email}
                        onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">Telefone / WhatsApp</label>
                      <input
                        type="tel" placeholder="(11) 99999-9999"
                        value={form.phone}
                        onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">Serviço de interesse</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm((s) => ({ ...s, service: e.target.value }))}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Selecione...</option>
                        <option>Site / Landing Page</option>
                        <option>Automação / Chatbot</option>
                        <option>Sistema / ERP</option>
                        <option>Aplicativo Mobile</option>
                        <option>Imagens e Vídeos com IA</option>
                        <option>Outro</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Mensagem <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required rows={5} placeholder="Descreva seu projeto ou necessidade..."
                      value={form.message}
                      onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-4 w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Enviar mensagem →
                  </button>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    Respondemos em até 24 horas. Seus dados estão protegidos.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ FOOTER */}
      <footer className="bg-slate-950 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2">
                <Image src="/robot-logo.png" alt="BG Solutions" width={40} height={40} className="h-10 w-10 object-contain" />
                <span className="text-xl font-extrabold text-white">
                  BG<span className="text-blue-400">Solutions</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed">
                Soluções digitais que transformam ideias em resultados reais para o seu negócio.
              </p>
              <div className="mt-6 flex gap-3">
                {[
                  {
                    label: 'Instagram',
                    icon: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>,
                  },
                  {
                    label: 'LinkedIn',
                    icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
                  },
                  {
                    label: 'GitHub',
                    icon: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-blue-500 hover:text-blue-400"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      {s.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">Links Rápidos</h4>
              <ul className="space-y-2.5 text-sm">
                {[{ href: '/', l: 'Home' }, { href: '#sobre', l: 'Sobre' }, { href: '#servicos', l: 'Serviços' }, { href: '#portfolio', l: 'Portfólio' }, { href: '#contato', l: 'Contato' }].map((n) => (
                  <li key={n.l}><a href={n.href} className="transition hover:text-white">{n.l}</a></li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">Serviços</h4>
              <ul className="space-y-2.5 text-sm">
                {['Criação de Sites', 'Automação WhatsApp', 'Sistemas & ERPs', 'Aplicativos Mobile', 'Consultoria Digital'].map((s) => (
                  <li key={s} className="transition hover:text-white">{s}</li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">Contato</h4>
              <ul className="space-y-3 text-sm">
                {[
                  { icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />, text: '(11) 96396-5967' },
                  { icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>, text: 'bgsolutionsdigital@gmail.com' },
                  { icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>, text: 'Av. Tecnologia, 123 – SP' },
                ].map((c) => (
                  <li key={c.text} className="flex items-center gap-2">
                    <svg className="h-4 w-4 shrink-0 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{c.icon}</svg>
                    {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs sm:flex-row">
            <span>© {new Date().getFullYear()} BG Solutions. Todos os direitos reservados.</span>
            <div className="flex gap-6">
              <a href="#" className="transition hover:text-white">Termos de Uso</a>
              <a href="#" className="transition hover:text-white">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
