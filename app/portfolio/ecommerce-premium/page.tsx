import MiniLanding from "@/app/components/MiniLanding";

export const metadata = { title: 'E-commerce Premium — BG Solutions' };

export default function Page() {
  return (
    <MiniLanding
      title="E-commerce Premium"
      subtitle="Loja virtual de alta conversão"
      cover="/portfolio1.png"
      summary="Loja virtual completa com checkout otimizado, gateway de pagamento integrado e gestão de estoque. Foco em performance, SEO e conversão."
      features={[
        'Checkout transparente (Pix, cartão e boleto)',
        'Carrinho persistente e recuperação de abandono',
        'CMS de produtos e cupons',
        'Relatórios de vendas e funil',
        'SEO técnico + páginas ultra rápidas',
        'Integração com ERP/CRM',
      ]}
      benefits={[
        'Aumento de conversão e ticket médio',
        'Menos atrito no checkout',
        'Operação simplificada para o time',
      ]}
      techs={['Next.js', 'React', 'Tailwind', 'Stripe/Mercado Pago', 'Vercel']}
    />
  );
}
