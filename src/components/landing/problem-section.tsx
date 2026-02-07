import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Frown, Clock, Brain, MessageSquareWarning } from 'lucide-react';

const problems = [
  {
    icon: <Frown className="h-8 w-8 text-primary" />,
    title: 'Falta de Interesse',
    description: 'A criança se distrai rápido na aula bíblica e não demonstra interesse por histórias longas.',
  },
  {
    icon: <Brain className="h-8 w-8 text-primary" />,
    title: 'Dificuldade de Memorizar',
    description: 'Você sente que o ensino não está funcionando e a criança não consegue memorizar os ensinamentos.',
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: 'Pouco Tempo e Cansaço',
    description: 'A rotina é corrida e falta tempo (e energia) para preparar aulas criativas e diferentes.',
  },
  {
    icon: <MessageSquareWarning className="h-8 w-8 text-primary" />,
    title: 'Insegurança ao Ensinar',
    description: 'Medo de ensinar de forma errada, cansativa ou de não conseguir passar a mensagem de Deus.',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Você se identifica com alguma dessas situações?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ensinar a Palavra de Deus para os pequenos é um chamado lindo, mas nem sempre é uma tarefa fácil.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <Card key={problem.title} className="text-center bg-background">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {problem.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2 text-xl font-headline">{problem.title}</CardTitle>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
