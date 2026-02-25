'use client';

import Image from 'next/image';
import Link from 'next/link';

type Props = {
  title: string;
  subtitle?: string;
  cover: string;            // caminho em /public
  summary: string;
  features: string[];
  benefits?: string[];
  techs?: string[];
  primaryCtaHref?: string;
  primaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
};

export default function MiniLanding({
  title,
  subtitle = 'Case de demonstração',
  cover,
  summary,
  features,
  benefits = [],
  techs = [],
  primaryCtaHref = 'https://wa.me/5599999999999?text=Quero%20um%20projeto%20como%20este',
  primaryCtaLabel = 'Quero algo assim',
  secondaryCtaHref = '/#contato',
  secondaryCtaLabel = 'Falar com especialista',
}: Props) {
  return (
    <div className="bg-white text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(700px_240px_at_70%_-100px,rgba(29,78,216,0.12),transparent_60%)]" />
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {subtitle}
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
            <p className="mt-4 max-w-xl text-slate-600">{summary}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={primaryCtaHref}
                target="_blank"
                className="rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                {primaryCtaLabel} →
              </a>
              <Link
                href={secondaryCtaHref}
                className="rounded-lg border border-blue-700 px-5 py-3 text-center text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                {secondaryCtaLabel} →
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white p-3 shadow-lg">
            <Image
              src={cover}
              alt={title}
              width={1200}
              height={800}
              className="h-auto w-full rounded-xl object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-4 pb-6">
        <h2 className="text-2xl font-bold">Principais recursos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {features.map((f) => (
            <div key={f} className="rounded-xl border border-slate-200/70 bg-slate-50 p-4">
              <p className="text-sm text-slate-700">• {f}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS / TECHS */}
      {(benefits.length > 0 || techs.length > 0) && (
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2">
          {benefits.length > 0 && (
            <div className="rounded-2xl bg-blue-700 p-8 text-white shadow">
              <h3 className="text-xl font-bold">Resultados e Benefícios</h3>
              <ul className="mt-4 space-y-2 text-blue-100">
                {benefits.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          )}
          {techs.length > 0 && (
            <div className="rounded-2xl border border-slate-200/70 bg-white p-8 shadow">
              <h3 className="text-xl font-bold">Tecnologias</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {techs.map((t) => (
                  <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* CTA FINAL */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-xl bg-blue-700 p-8 text-center text-white shadow">
          <h3 className="text-2xl font-bold">Curtiu este projeto?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-blue-100">
            Vamos criar uma versão sob medida para o seu negócio.
          </p>
          <a
            href={primaryCtaHref}
            target="_blank"
            className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-base font-semibold text-blue-700 hover:bg-blue-100"
          >
            Falar no WhatsApp →
          </a>
        </div>
      </section>
    </div>
  );
}
