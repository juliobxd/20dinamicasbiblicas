'use client';

import { Sailboat } from 'lucide-react';
import { Button } from '../ui/button';

export default function Header() {
  const scrollToOffers = () => {
    document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center gap-2">
          <Sailboat className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-bold text-foreground">Arca da Aliança Kids</span>
        </div>
        <Button onClick={scrollToOffers} className="hidden sm:flex">
          Ver Ofertas
        </Button>
      </div>
    </header>
  );
}
