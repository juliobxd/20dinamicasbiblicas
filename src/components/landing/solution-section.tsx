import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle2 } from 'lucide-react';

const mechanismPoints = [
  'O jogo prende a atenção naturalmente.',
  'O desafio gera curiosidade e engajamento.',
  'O erro vira uma oportunidade de aprendizado.',
  'A repetição acontece de forma divertida, sem tédio.',
];

export default function SolutionSection() {
  const solutionImage = PlaceHolderImages.find(img => img.id === 'solution-boardgame');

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

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="space-y-6">
            <h3 className="font-headline text-2xl font-bold">Por que as crianças aprendem enquanto jogam?</h3>
            <p className="text-muted-foreground">
              O segredo está no "mecanismo único" do nosso kit. Ele foi pensado para capturar a atenção dos pequenos e fixar o conhecimento de maneira lúdica e eficaz.
            </p>
            <ul className="space-y-4">
              {mechanismPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                {solutionImage && (
                  <Image
                    src={solutionImage.imageUrl}
                    alt={solutionImage.description}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={solutionImage.imageHint}
                  />
                )}
              </CardContent>
            </Card>
            <p className="text-center mt-2 text-sm text-muted-foreground">Conteúdo simples, lúdico e pensado para crianças, sem exigir preparo complicado.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
