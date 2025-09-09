"use client";

import { useState, useEffect } from 'react';
import PlayerSetup from '@/components/game/player-setup';
import GameInterface from '@/components/game/game-interface';
import { useToast } from '@/hooks/use-toast';
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from '@/locales/en/translation.json';
import esTranslation from '@/locales/es/translation.json';
import { useTranslation } from 'react-i18next';

// Initialize i18n here
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      es: { translation: esTranslation },
    },
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

function App() {
  const [gameState, setGameState] = useState({
    playerName: '',
    balance: 0,
    gameStarted: false,
  });
  const { toast } = useToast();
  const { t } = useTranslation();

  useEffect(() => {
    // Check for a player in localStorage on initial load to potentially resume
    const savedPlayer = localStorage.getItem('vegas-edge-current-player');
    if (savedPlayer) {
      const playerData = localStorage.getItem(`vegas-edge-game-${savedPlayer}`);
      if (playerData) {
        try {
          const { balance } = JSON.parse(playerData);
          setGameState({
            playerName: savedPlayer,
            balance: balance,
            gameStarted: true,
          });
          toast({
            title: t('toast.gameResumed.title'),
            description: t('toast.gameResumed.description', { name: savedPlayer, balance: balance.toLocaleString() }),
          });
        } catch (error) {
          console.error("Failed to parse saved game data:", error);
          localStorage.removeItem('vegas-edge-current-player');
          localStorage.removeItem(`vegas-edge-game-${savedPlayer}`);
        }
      }
    }
  }, [toast, t]);

  const handleStartGame = (name: string, initialBalance: number) => {
    if (!name.trim()) {
      toast({
        variant: 'destructive',
        title: t('toast.invalidName.title'),
        description: t('toast.invalidName.description'),
      });
      return;
    }
    if (initialBalance <= 0) {
       toast({
        variant: 'destructive',
        title: t('toast.invalidBalance.title'),
        description: t('toast.invalidBalance.description'),
      });
      return;
    }
    setGameState({
      playerName: name,
      balance: initialBalance,
      gameStarted: true,
    });
    localStorage.setItem('vegas-edge-current-player', name);
    localStorage.setItem(`vegas-edge-game-${name}`, JSON.stringify({ balance: initialBalance }));
  };

  const handleLoadGame = (name: string) => {
    const playerData = localStorage.getItem(`vegas-edge-game-${name}`);
    if (playerData) {
      try {
        const { balance } = JSON.parse(playerData);
        setGameState({
          playerName: name,
          balance: balance,
          gameStarted: true,
        });
        localStorage.setItem('vegas-edge-current-player', name);
        toast({
          title: t('toast.gameLoaded.title'),
          description: t('toast.gameLoaded.description', { name, balance: balance.toLocaleString() }),
        });
      } catch (error) {
        console.error("Failed to parse saved game data on load:", error);
        toast({
          variant: 'destructive',
          title: t('toast.loadFailed.title'),
          description: t('toast.loadFailed.corrupted', { name }),
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: t('toast.loadFailed.title'),
        description: t('toast.loadFailed.noSave', { name }),
      });
    }
  };

  const handleSaveGame = () => {
    if (gameState.playerName) {
      localStorage.setItem(`vegas-edge-game-${gameState.playerName}`, JSON.stringify({ balance: gameState.balance }));
      toast({
        title: t('toast.gameSaved.title'),
        description: t('toast.gameSaved.description', { name: gameState.playerName }),
      });
    }
  };

  const handleEndGame = () => {
    localStorage.removeItem('vegas-edge-current-player');
    setGameState({
      playerName: '',
      balance: 0,
      gameStarted: false,
    });
    toast({
      title: t('toast.newGame.title'),
      description: t('toast.newGame.description'),
    });
  };

  const updateBalance = (newBalance: number) => {
    setGameState(prev => ({...prev, balance: newBalance}));
    // Auto-save on balance change
    if (gameState.playerName) {
      localStorage.setItem(`vegas-edge-game-${gameState.playerName}`, JSON.stringify({ balance: newBalance }));
    }
  };


  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background">
      {!gameState.gameStarted ? (
        <PlayerSetup onStart={handleStartGame} onLoad={handleLoadGame} />
      ) : (
        <GameInterface
          playerName={gameState.playerName}
          balance={gameState.balance}
          onSave={handleSaveGame}
          onEnd={handleEndGame}
          updateBalance={updateBalance}
        />
      )}
    </main>
  );
}


export default function Home() {
  return (
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>
  );
}
