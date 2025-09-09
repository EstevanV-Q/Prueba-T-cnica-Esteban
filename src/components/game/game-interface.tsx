"use client";

import { useState } from 'react';
import type { Bet, RouletteNumber } from '@/lib/roulette';
import { calculateWinnings, getNumberProperties } from '@/lib/roulette';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { CasinoChipIcon } from '@/components/icons';
import { User, Wallet, Save, LogOut, PartyPopper, Frown, Languages, Check } from 'lucide-react';
import RouletteWheel from './roulette-wheel';
import BettingControls from './betting-controls';
import GameHistory from './game-history';
import RouletteBoard from './roulette-board';
import { useTranslation } from 'react-i18next';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface GameInterfaceProps {
  playerName: string;
  balance: number;
  onSave: () => void;
  onEnd: () => void;
  updateBalance: (newBalance: number) => void;
}

export default function GameInterface({ playerName, balance, onSave, onEnd, updateBalance }: GameInterfaceProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winningNumber, setWinningNumber] = useState<RouletteNumber | null>(null);
  const [lastBet, setLastBet] = useState<Bet | null>(null);
  const [winnings, setWinnings] = useState(0);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [history, setHistory] = useState<RouletteNumber[]>([]);
  const { t, i18n } = useTranslation();

  const handleSpin = (bet: Bet) => {
    if (bet.amount > balance) {
      alert(t('gameInterface.betExceedsBalance'));
      return;
    }
    
    setIsSpinning(true);
    setWinningNumber(null);
    setLastBet(bet);
    const newBalanceAfterBet = balance - bet.amount;
    updateBalance(newBalanceAfterBet);

    const spinResult = Math.floor(Math.random() * 37);
    const numberDetails = getNumberProperties(spinResult);
    
    setTimeout(() => {
      setWinningNumber(numberDetails);
      const newHistory = [numberDetails, ...history].slice(0, 20);
      setHistory(newHistory);
      
      const resultWinnings = calculateWinnings(bet, numberDetails);
      let finalWinnings = 0;
      if (resultWinnings > 0) {
        finalWinnings = bet.amount + resultWinnings; // Return original bet + winnings
        updateBalance(newBalanceAfterBet + finalWinnings);
        setWinnings(resultWinnings); // just the profit
      } else {
        setWinnings(0);
      }
      
      setIsResultModalOpen(true);
      setIsSpinning(false);
    }, 4000); // Corresponds to animation duration in RouletteWheel
  };

  const getResultColorClass = () => {
    if (!winningNumber) return 'text-gray-500';
    switch (winningNumber.color) {
      case 'red': return 'text-red-500';
      case 'black': return 'text-gray-300';
      case 'green': return 'text-green-500';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <CasinoChipIcon className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-3xl font-bold text-accent">Vegas Edge</h1>
        </div>
        <div className="flex items-center gap-4 sm:gap-6 text-sm">
            <div className="flex items-center gap-2 font-semibold">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{playerName}</span>
            </div>
            <div className="flex items-center gap-2 font-semibold">
                <Wallet className="h-4 w-4 text-muted-foreground" />
                <span>${balance.toLocaleString()}</span>
            </div>
            <div className="flex gap-2">
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Languages className="mr-2 h-4 w-4" />
                            {t('language.label')}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => i18n.changeLanguage('en')}>
                            {i18n.language === 'en' && <Check className="mr-2 h-4 w-4" />}
                            {t('language.english')}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => i18n.changeLanguage('es')}>
                             {i18n.language === 'es' && <Check className="mr-2 h-4 w-4" />}
                            {t('language.spanish')}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm" onClick={onSave}><Save className="mr-2 h-4 w-4"/>{t('gameInterface.save')}</Button>
                <Button variant="destructive" size="sm" onClick={onEnd}><LogOut className="mr-2 h-4 w-4"/>{t('gameInterface.endGame')}</Button>
            </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{t('gameInterface.rouletteTable')}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
              <RouletteWheel isSpinning={isSpinning} winningNumber={winningNumber} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{t('gameInterface.board')}</CardTitle>
            </CardHeader>
            <CardContent>
                <RouletteBoard
                    onNumberSelect={() => {}}
                    isSpinning={isSpinning}
                    winningNumber={winningNumber}
                />
            </CardContent>
          </Card>
        </div>
        
        <div className="flex flex-col gap-8">
          <BettingControls balance={balance} onSpin={handleSpin} isSpinning={isSpinning} />
          <GameHistory history={history} />
        </div>
      </main>

      <Dialog open={isResultModalOpen} onOpenChange={setIsResultModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            {winnings > 0 ? (
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                    <PartyPopper className="h-6 w-6 text-green-600" />
                </div>
            ) : (
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                    <Frown className="h-6 w-6 text-red-600" />
                </div>
            )}
            <DialogTitle className="text-center font-headline text-2xl mt-4">
              {winnings > 0 ? t('results.winTitle') : t('results.lossTitle')}
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              {t('results.ballLandedOn')} <strong className={getResultColorClass()}>{winningNumber?.number} {t(`colors.${winningNumber?.color}`)}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 text-center">
            <p>{t('results.yourBetWas', { amount: lastBet?.amount.toLocaleString() })} <span className="font-semibold capitalize">{lastBet?.type === 'number' ? `${t('results.betTypes.number')} ${lastBet.value}` : t(`results.betTypes.${lastBet?.value}`)}</span>.</p>
            {winnings > 0 ? (
              <p className="text-lg font-bold text-green-400">{t('results.youWon', { amount: winnings.toLocaleString() })}</p>
            ) : (
              <p className="text-lg font-bold text-red-400">{t('results.youLost', { amount: lastBet?.amount.toLocaleString() })}</p>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setIsResultModalOpen(false)} className="w-full">{t('results.continuePlaying')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
