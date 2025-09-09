"use client";

import type { RouletteNumber } from '@/lib/roulette';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface GameHistoryProps {
    history: RouletteNumber[];
}

const getNumberColorClass = (color: 'red' | 'black' | 'green', element: 'bg' | 'text' | 'border' = 'bg') => {
    switch (color) {
        case 'red':
            return { bg: 'bg-red-600', text: 'text-white', border: 'border-red-400' }[element];
        case 'black':
            return { bg: 'bg-gray-800', text: 'text-white', border: 'border-gray-600' }[element];
        case 'green':
            return { bg: 'bg-green-600', text: 'text-white', border: 'border-green-400' }[element];
    }
};

export default function GameHistory({ history }: GameHistoryProps) {
    const { t } = useTranslation();
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                    <History className="h-6 w-6" />
                    {t('gameHistory.spinHistory')}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {history.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">{t('gameHistory.noSpins')}</p>
                ) : (
                    <ScrollArea className="w-full whitespace-nowrap">
                        <div className="flex w-max space-x-4 pb-4">
                            {history.map((item, index) => (
                                <div key={index} className="flex flex-col items-center gap-1">
                                    <div
                                        className={cn(
                                            "flex h-10 w-10 items-center justify-center rounded-full font-bold text-lg shadow-md border-2",
                                            getNumberColorClass(item.color, 'bg'),
                                            getNumberColorClass(item.color, 'text'),
                                            getNumberColorClass(item.color, 'border')
                                        )}
                                        title={`${item.number} ${item.color}`}
                                    >
                                        {item.number}
                                    </div>
                                    <span className="text-xs text-muted-foreground">{index === 0 ? t('gameHistory.last') : `${index + 1}`}</span>
                                </div>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
}
