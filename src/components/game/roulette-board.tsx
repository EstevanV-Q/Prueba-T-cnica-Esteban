"use client";

import { getNumberProperties } from '@/lib/roulette';
import { cn } from '@/lib/utils';

interface RouletteBoardProps {
  onNumberSelect: (number: number) => void;
  selectedNumber?: number;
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

export default function RouletteBoard({ onNumberSelect, selectedNumber }: RouletteBoardProps) {
  return (
    <div className="bg-green-800/20 p-4 rounded-lg border-2 border-green-800/50">
        <div className="grid grid-cols-[auto_1fr] gap-1">
            {/* Zero */}
            <div 
                className={cn(
                    "w-16 row-span-3 flex items-center justify-center text-lg font-bold rounded-l-md cursor-pointer transition-colors",
                    getNumberColorClass('green'),
                    selectedNumber === 0 && 'ring-4 ring-offset-2 ring-offset-card ring-accent'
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
                                        "h-12 flex items-center justify-center text-sm font-semibold cursor-pointer transition-colors",
                                        getNumberColorClass(properties.color),
                                        num >= 25 && num <= 36 ? 'rounded-r-md' : '',
                                        selectedNumber === num && 'ring-4 ring-offset-2 ring-offset-card ring-accent z-10'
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
