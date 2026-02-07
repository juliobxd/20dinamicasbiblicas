import { Card, CardContent } from '@/components/ui/card';
import { Gamepad2, Gift, InfinityIcon, Users } from 'lucide-react';

const deliverables = [
    {
        icon: <Gamepad2 className="h-8 w-8 text-primary" />,
        title: 'Jogos Bíblicos Prontos',
        description: 'Uma coleção de jogos infantis prontos para imprimir e usar, com perguntas e desafios adaptados.',
    },
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: 'Para Casa ou Igreja',
        description: 'Atividades versáteis que podem ser usadas em casa com a família, na EBD ou no ministério infantil.',
    },
    {
        icon: <InfinityIcon className="h-8 w-8 text-primary" />,
        title: 'Use Quantas Vezes Quiser',
        description: 'O material é seu para sempre. Use o mesmo jogo com crianças diferentes ou repita com a mesma turma.',
    },
    {
        icon: <Gift className="h-8 w-8 text-primary" />,
        title: 'Acesso Imediato + Bônus',
        description: 'Receba o material digital na hora e, na versão completa, ganhe bônus exclusivos para potencializar o ensino.',
    },
]

export default function WhatYouGetSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            O que você vai receber
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Um material completo e pensado para facilitar sua vida e abençoar a vida das crianças.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {deliverables.map((item) => (
                <Card key={item.title} className="bg-background">
                    <CardContent className="p-6 flex items-start gap-6">
                        <div className="flex-shrink-0 mt-1">{item.icon}</div>
                        <div>
                            <h3 className="text-xl font-bold font-headline">{item.title}</h3>
                            <p className="mt-1 text-muted-foreground">{item.description}</p>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
