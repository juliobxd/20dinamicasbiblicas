'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';

export default function GuaranteeSection() {
  const scrollToOffers = () => {
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <Card className="bg-accent/30">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary">
                <ShieldCheck className="h-16 w-16 text-primary-foreground" />
              </div>
              <div className="max-w-3xl">
                <h2 className="font-headline text-2xl font-bold sm:text-3xl">
                  Sua Satisfação ou seu Dinheiro de Volta!
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Temos tanta confiança de que nosso kit vai abençoar sua vida e a das crianças que oferecemos uma{' '}
                  <strong>Garantia Incondicional de 7 dias</strong>. Se, por qualquer motivo, você não ficar satisfeito,
                  basta nos enviar um e-mail e nós devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia. O
                  risco é todo nosso!
                </p>
                <Button onClick={scrollToOffers} className="mt-6">
                  Quero Meu Kit Com Garantia
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
