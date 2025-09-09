"use client";

import { useState, useEffect } from 'react';
import type { RouletteNumber } from '@/lib/roulette';
import { getNumberProperties, ROULETTE_NUMBERS_ORDER } from '@/lib/roulette';
import { cn } from '@/lib/utils';

interface RouletteBoardProps {
  onNumberSelect: (number: number) => void;
  selectedNumber?: number;
  isSpinning?: boolean;
  winningNumber?: RouletteNumber | null;
}

const numbersGrid = [
    [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
    [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
    [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34],
];

const getNumberColorClass = (color: 'red' | 'black' | 'green') => {
  switch (color) {
    case 'red':
      return 'bg-red-600 hover:bg-red-700 text-white';
    case 'black':
      return 'bg-gray-800 hover:bg-gray-900 text-white';
    case 'green':
      return 'bg-green-600 hover:bg-green-700 text-white';
  }
};

export default function RouletteBoard({ onNumberSelect, selectedNumber, isSpinning, winningNumber }: RouletteBoardProps) {
  const [animatedNumber, setAnimatedNumber] = useState<number | null>(null);

  useEffect(() => {
    let animationInterval: NodeJS.Timeout | null = null;
    
    if (isSpinning) {
      let currentIndex = 0;
      animationInterval = setInterval(() => {
        setAnimatedNumber(ROULETTE_NUMBERS_ORDER[currentIndex]);
        currentIndex = (currentIndex + 1) % ROULETTE_NUMBERS_ORDER.length;
      }, 75);
    } else {
      setAnimatedNumber(null);
      if (winningNumber) {
        setAnimatedNumber(winningNumber.number);
      }
    }

    return () => {
      if (animationInterval) {
        clearInterval(animationInterval);
      }
    };
  }, [isSpinning, winningNumber]);
  
  const getHighlightClass = (num: number) => {
    const isSelected = selectedNumber === num;
    const isAnimated = animatedNumber === num;
    const isWinning = !isSpinning && winningNumber?.number === num;

    if(isWinning) return 'ring-4 ring-offset-2 ring-offset-card ring-yellow-400 scale-110 z-20';
    if(isAnimated) return 'ring-4 ring-offset-2 ring-offset-card ring-blue-400 z-10';
    if(isSelected) return 'ring-4 ring-offset-2 ring-offset-card ring-accent z-10';
    return '';
  }


  return (
    <div className="bg-green-800/20 p-4 rounded-lg border-2 border-green-800/50">
        <div className="grid grid-cols-[auto_1fr] gap-1">
            {/* Zero */}
            <div 
                className={cn(
                    "w-16 row-span-3 flex items-center justify-center text-lg font-bold rounded-l-md cursor-pointer transition-all duration-150",
                    getNumberColorClass('green'),
                    getHighlightClass(0)
                )}
                onClick={() => onNumberSelect(0)}
            >
                0
            </div>
            {/* Numbers Grid */}
            <div className="grid grid-rows-3 gap-1">
                {numbersGrid.map((row, rowIndex) => (
                    <div key={rowIndex} className="grid grid-cols-12 gap-1">
                        {row.map((num) => {
                            const properties = getNumberProperties(num);
                            return (
                                <div
                                    key={num}
                                    onClick={() => onNumberSelect(num)}
                                    className={cn(
                                        "h-12 flex items-center justify-center text-sm font-semibold cursor-pointer transition-all duration-150",
                                        getNumberColorClass(properties.color),
                                        getHighlightClass(num)
                                    )}
                                >
                                    {num}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}
