'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const PlanFeature = ({ children, included = true }: { children: React.ReactNode; included?: boolean }) => (
  <li className="flex items-center gap-3">
    {included ? (
      <Check className="h-5 w-5 flex-shrink-0 text-green-500" />
    ) : (
      <X className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
    )}
    <span className={!included ? 'text-muted-foreground' : ''}>{children}</span>
  </li>
);

export default function OffersSection() {
  return (
    <section id="ofertas" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Escolha o plano perfeito para você
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Acesso imediato e pagamento único. Comece a transformar seus ensinamentos hoje mesmo!
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:items-start">
          {/* Basic Offer */}
          <Card className="flex h-full flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Kit Básico</CardTitle>
              <CardDescription>Ideal para quem quer apenas começar e experimentar.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-6">
                <span className="text-4xl font-bold">R$10</span>
                <span className="text-sm text-muted-foreground">,00 pagamento único</span>
              </div>
              <ul className="space-y-3 text-sm">
                <PlanFeature>Jogos bíblicos infantis simples</PlanFeature>
                <PlanFeature>Ideal para introduzir o aprendizado</PlanFeature>
                <PlanFeature>Acesso imediato para usar</PlanFeature>
                <PlanFeature included={false}>Variedade de jogos e desafios</PlanFeature>
                <PlanFeature included={false}>Bônus Exclusivos</PlanFeature>
              </ul>
            </CardContent>
            <CardFooter>
              <a href="https://pay.lowify.com.br/checkout?product_id=q9ex4A" className="w-full" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">
                  Quero o Kit Básico
                </Button>
              </a>
            </CardFooter>
          </Card>

          {/* Complete Offer */}
          <Card className="relative flex h-full flex-col border-2 border-primary shadow-2xl scale-105">
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Mais Escolhida</Badge>
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-primary">Kit Completo</CardTitle>
              <CardDescription>A melhor opção para um ensino contínuo, divertido e eficaz.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-6">
                <span className="text-5xl font-bold">R$19</span>
                <span className="text-lg font-semibold text-muted-foreground">,90 pagamento único</span>
              </div>
              <p className="mb-4 text-center font-semibold text-primary">Acesso completo por apenas R$9,90 a mais!</p>
              <ul className="space-y-3 text-sm">
                <PlanFeature>
                  <strong>TODO o Kit Básico +</strong>
                </PlanFeature>
                <PlanFeature>Kit completo com mais variedade de jogos</PlanFeature>
                <PlanFeature>Estrutura pensada para manter a atenção</PlanFeature>
                <PlanFeature>Ideal para uso contínuo (casa e igreja)</PlanFeature>
                <PlanFeature>
                  <span className="font-bold">Bônus:</span> Guia Rápido de Aplicação
                </PlanFeature>
              </ul>
            </CardContent>
            <CardFooter>
               <a href="https://pay.lowify.com.br/checkout?product_id=zp2yye" className="w-full" target="_blank" rel="noopener noreferrer">
                <Button className="w-full" size="lg">
                  Quero o Kit Completo Agora!
                </Button>
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
