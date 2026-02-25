import MiniLanding from "@/app/components/MiniLanding";

export const metadata = { title: 'Dashboard Corporativo — BG Solutions' };

export default function Page() {
  return (
    <MiniLanding
      title="Dashboard Corporativo"
      subtitle="Dados em tempo real para decisão"
      cover="/portfolio4.png"
      summary="Painel administrativo com métricas, gráficos, metas, times, unidades e relatórios exportáveis. Ideal para operação e diretoria."
      features={[
        'KPIs por unidade e por período',
        'Gráficos interativos (linhas, barras, pizza)',
        'Metas, alertas e comparativos',
        'Gestão de usuários e permissões',
        'Exportação CSV/PDF',
        'Integrações com APIs e planilhas',
      ]}
      benefits={[
        'Visão única do negócio',
        'Decisões rápidas baseadas em dados',
      ]}
      techs={['Next.js', 'Tailwind', 'Recharts', 'Supabase/Postgres', 'Vercel']}
    />
  );
}
