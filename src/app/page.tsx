"use client";

import { useState, useEffect } from 'react';
import PlayerSetup from '@/components/game/player-setup';
import GameInterface from '@/components/game/game-interface';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [gameState, setGameState] = useState({
    playerName: '',
    balance: 0,
    gameStarted: false,
  });
  const { toast } = useToast();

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
            title: "Game Resumed",
            description: `Welcome back, ${savedPlayer}! Your balance is $${balance.toLocaleString()}.`,
          });
        } catch (error) {
          console.error("Failed to parse saved game data:", error);
          localStorage.removeItem('vegas-edge-current-player');
          localStorage.removeItem(`vegas-edge-game-${savedPlayer}`);
        }
      }
    }
  }, [toast]);

  const handleStartGame = (name: string, initialBalance: number) => {
    if (!name.trim()) {
      toast({
        variant: 'destructive',
        title: 'Invalid Name',
        description: 'Player name cannot be empty.',
      });
      return;
    }
    if (initialBalance <= 0) {
       toast({
        variant: 'destructive',
        title: 'Invalid Balance',
        description: 'Initial balance must be greater than zero.',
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
          title: "Game Loaded",
          description: `Welcome back, ${name}! Your balance is $${balance.toLocaleString()}.`,
        });
      } catch (error) {
        console.error("Failed to parse saved game data on load:", error);
        toast({
          variant: 'destructive',
          title: 'Load Failed',
          description: `Could not load data for "${name}". It may be corrupted.`,
        });
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Load Failed',
        description: `No saved game found for player "${name}".`,
      });
    }
  };

  const handleSaveGame = () => {
    if (gameState.playerName) {
      localStorage.setItem(`vegas-edge-game-${gameState.playerName}`, JSON.stringify({ balance: gameState.balance }));
      toast({
        title: "Game Saved!",
        description: `Your progress for ${gameState.playerName} has been saved.`,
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
      title: "New Game",
      description: "Starting a new session. Enter player details to begin."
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
