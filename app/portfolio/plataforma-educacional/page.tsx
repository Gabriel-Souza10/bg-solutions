import MiniLanding from "@/app/components/MiniLanding";

export const metadata = { title: 'Plataforma Educacional — BG Solutions' };

export default function Page() {
  return (
    <MiniLanding
      title="Plataforma Educacional"
      subtitle="Aulas, avaliações e certificados"
      cover="/portfolio3.png"
      summary="Ambiente EAD com vídeo aulas, transmissões ao vivo, trilhas, provas, emissão de certificados e área do aluno."
      features={[
        'Módulos, trilhas e progresso do aluno',
        'Aulas ao vivo (RTMP) e gravadas',
        'Banco de questões e provas',
        'Certificados com validação',
        'Área do aluno e do professor',
        'Pagamentos recorrentes (assinatura)',
      ]}
      benefits={[
        'Escala de cursos e monetização recorrente',
        'Engajamento com gamificação',
      ]}
      techs={['Next.js', 'Supabase', 'Tailwind', 'Mux/Livepeer', 'Stripe']}
    />
  );
}
