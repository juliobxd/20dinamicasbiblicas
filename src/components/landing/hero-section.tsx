'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-children-learning');

  const scrollToOffers = () => {
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full py-20 md:py-32 lg:py-40">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      <div className="container relative mx-auto px-4 text-center text-foreground">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Ensine a Bíblia de um jeito que as crianças{' '}
          <span className="text-primary">amam: brincando.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/90 md:text-xl">
          Com nosso Kit de Jogos prontos, até as crianças mais agitadas aprendem com alegria e sem perceber que estão estudando. Ideal para pais e professores com pouco tempo!
        </p>
        <div className="mt-8">
          <Button size="lg" onClick={scrollToOffers}>
            Quero Ensinar Brincando Agora!
          </Button>
        </div>
      </div>
    </section>
  );
}
