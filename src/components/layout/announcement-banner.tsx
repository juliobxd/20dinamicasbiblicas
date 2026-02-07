'use client';

import { useState, useEffect } from 'react';
import { Megaphone, X } from 'lucide-react';

const BANNER_STORAGE_KEY = 'announcement-banner-dismissed';

export default function AnnouncementBanner() {
  const [date, setDate] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(BANNER_STORAGE_KEY);
    if (!dismissed) {
      setIsVisible(true);
    }

    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };
    setDate(today.toLocaleDateString('pt-BR', options));
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(BANNER_STORAGE_KEY, 'true');
    setIsVisible(false);
  };

  if (!isVisible || !date) {
    return null;
  }

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-center justify-center px-4 py-3 text-center text-sm font-semibold">
        <Megaphone className="mr-3 inline-block h-5 w-5 flex-shrink-0" />
        <span className="flex-grow">OFERTA VÁLIDA SOMENTE HOJE ({date})</span>
        <button onClick={handleDismiss} className="ml-3 p-1" aria-label="Dispensar">
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
