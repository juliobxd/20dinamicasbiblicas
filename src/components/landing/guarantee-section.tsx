'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';

export default function GuaranteeSection() {
  const guaranteeImage = PlaceHolderImages.find(img => img.id === 'guarantee-seal');
  const scrollToOffers = () => {
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <Card className="bg-accent/30">
          <CardContent className="p-8 md:p-12">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
              <div className="flex justify-center md:justify-start">
                {guaranteeImage && (
                  <div className="relative h-48 w-48">
                    <Image
                      src={guaranteeImage.imageUrl}
                      alt={guaranteeImage.description}
                      data-ai-hint={guaranteeImage.imageHint}
                      fill
                      className="object-cover rounded-full"
                    />
                     <div className="absolute -bottom-2 -right-2 flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                        <ShieldCheck className="h-10 w-10 text-primary-foreground" />
                    </div>
                  </div>
                )}
              </div>
              <div className="text-center md:col-span-2 md:text-left">
                <h2 className="font-headline text-2xl font-bold sm:text-3xl">
                  Sua Satisfação ou seu Dinheiro de Volta!
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Temos tanta confiança de que nosso kit vai abençoar sua vida e a das crianças que oferecemos uma <strong>Garantia Incondicional de 7 dias</strong>. Se, por qualquer motivo, você não ficar satisfeito, basta nos enviar um e-mail e nós devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso!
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
