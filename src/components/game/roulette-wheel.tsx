"use client";

import { useEffect, useState } from 'react';
import type { RouletteNumber } from '@/lib/roulette';
import { ROULETTE_NUMBERS_ORDER, getNumberProperties } from '@/lib/roulette';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

interface RouletteWheelProps {
  isSpinning: boolean;
  winningNumber: RouletteNumber | null;
}

const getNumberColorClass = (color: 'red' | 'black' | 'green') => {
  switch (color) {
    case 'red':
      return 'bg-red-600 text-white';
    case 'black':
      return 'bg-gray-800 text-white';
    case 'green':
      return 'bg-green-600 text-white';
  }
};

export default function RouletteWheel({ isSpinning, winningNumber }: RouletteWheelProps) {
  const [displayNumber, setDisplayNumber] = useState<RouletteNumber>(getNumberProperties(0));
  const { t } = useTranslation();
  
  useEffect(() => {
    let spinInterval: NodeJS.Timeout | null = null;
    if (isSpinning) {
      let currentIndex = 0;
      spinInterval = setInterval(() => {
        setDisplayNumber(getNumberProperties(ROULETTE_NUMBERS_ORDER[currentIndex]));
        currentIndex = (currentIndex + 1) % ROULETTE_NUMBERS_ORDER.length;
      }, 75);
    } else if (winningNumber) {
      setDisplayNumber(winningNumber);
    }
    
    return () => {
      if(spinInterval) clearInterval(spinInterval);
    };
  }, [isSpinning, winningNumber]);

  return (
    <div className="relative flex flex-col items-center justify-center bg-card-foreground/5 p-8 rounded-lg min-h-[300px] overflow-hidden border-2 border-dashed border-border">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-accent opacity-10 blur-2xl"></div>
        <div className="absolute w-full h-1 bg-accent/50 top-1/2 -translate-y-1/2"></div>
        <div className="absolute z-10 w-0 h-0 
            border-l-[10px] border-l-transparent
            border-r-[10px] border-r-transparent
            border-t-[15px] border-t-accent top-1/2 -translate-y-full -mt-[7.5rem]">
        </div>

      <div
        key={displayNumber.number}
        className={cn(
            "z-20 flex items-center justify-center w-40 h-40 rounded-full text-6xl font-headline font-bold shadow-2xl transition-all duration-300",
            isSpinning ? 'scale-95' : 'scale-110 border-4 border-accent',
            getNumberColorClass(displayNumber.color)
        )}
      >
        <span>{displayNumber.number}</span>
      </div>

      <div className="mt-8 z-20 text-center">
        <p className="text-muted-foreground">
          {isSpinning ? t('rouletteWheel.spinning') : t('rouletteWheel.placeBet')}
        </p>
        {!isSpinning && winningNumber && (
            <p className="text-lg font-semibold">
                {t('rouletteWheel.lastResult')}: <span className={cn('capitalize px-2 py-1 rounded-md text-sm', getNumberColorClass(winningNumber.color))}>{winningNumber.number} {t(`colors.${winningNumber.color}`)}</span>
            </p>
        )}
      </div>
    </div>
  );
}
