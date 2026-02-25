import MiniLanding from "@/app/components/MiniLanding";

export const metadata = { title: 'App de Delivery — BG Solutions' };

export default function Page() {
  return (
    <MiniLanding
      title="App de Delivery"
      subtitle="Pedidos e rastreamento em tempo real"
      cover="/portfolio2.png"
      summary="Aplicativo completo de delivery com cardápio dinâmico, carrinho, pagamento online e rastreamento do pedido até a entrega."
      features={[
        'Cadastro de restaurantes/lojas',
        'Catálogo e combos promocionais',
        'Pagamento integrado e status do pedido',
        'Rastreamento em tempo real',
        'Avaliações e fidelidade',
        'Painel administrativo',
      ]}
      benefits={[
        'Menos custos com comissões de marketplaces',
        'Mais recorrência via programa de pontos',
      ]}
      techs={['Next.js', 'React Native ou Expo', 'Tailwind', 'Maps API', 'Stripe']}
    />
  );
}
