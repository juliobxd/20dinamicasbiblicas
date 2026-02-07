import { CheckCircle } from 'lucide-react';

const mechanismPoints = [
  'O jogo prende a atenção naturalmente.',
  'O desafio gera curiosidade e engajamento.',
  'O erro vira uma oportunidade de aprendizado.',
  'A repetição acontece de forma divertida, sem tédio.',
];

export default function SolutionSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Apresentamos a solução: <span className="text-primary">O Kit de Jogos Bíblicos</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Nós transformamos o ensino da Bíblia em jogos e desafios que as crianças amam, tornando o aprendizado uma consequência da diversão.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="space-y-6">
            <h3 className="font-headline text-2xl font-bold">Por que as crianças aprendem enquanto jogam?</h3>
            <p className="text-muted-foreground">
              O segredo está no "mecanismo único" do nosso kit. Ele foi pensado para capturar a atenção dos pequenos e fixar o conhecimento de maneira lúdica e eficaz.
            </p>
            <ul className="space-y-4">
              {mechanismPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
