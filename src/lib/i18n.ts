"use client";

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Define resources directly to avoid import issues
const resources = {
  en: {
    translation: {
      "playerSetup": {
        "title": "Vegas Edge",
        "description": "Welcome to the classic game of Roulette. Please set up your player to begin.",
        "newGame": "New Game",
        "loadGame": "Load Game",
        "startFresh": {
          "title": "Start a Fresh Game",
          "description": "Enter your name and starting balance to get started."
        },
        "playerName": "Player Name",
        "namePlaceholder": "e.g., John Doe",
        "initialBalance": "Initial Balance",
        "startPlaying": "Start Playing",
        "loadSession": {
          "title": "Load Saved Session",
          "description": "Enter the name you used previously to load your game."
        }
      },
      "gameInterface": {
        "rouletteTable": "Roulette Table",
        "board": "Betting Board",
        "save": "Save",
        "endGame": "End Game",
        "betExceedsBalance": "Bet amount cannot exceed your current balance."
      },
      "bettingControls": {
        "title": "Place Your Bets",
        "description": "Choose your bet type and amount, then spin the wheel.",
        "betAmount": "Bet Amount",
        "enterAmount": "Enter amount",
        "betType": "Bet Type",
        "selectBetType": "Select a bet type",
        "chooseColor": "Choose a color",
        "chooseParity": "Choose parity",
        "chooseNumber": "Choose a number (0-36)",
        "placeBetAndSpin": "Place Bet & Spin",
        "spinning": "Spinning...",
        "betExceedsBalance": "You cannot bet more than your available balance.",
        "betOptions": {
          "color": "Color",
          "parity": "Parity",
          "number": "Number"
        }
      },
      "gameHistory": {
        "spinHistory": "Spin History",
        "noSpins": "No spins have been recorded yet.",
        "last": "Last"
      },
      "rouletteWheel": {
        "spinning": "Spinning...",
        "placeBet": "Place your bet to start",
        "lastResult": "Last Result"
      },
      "results": {
        "winTitle": "Congratulations!",
        "lossTitle": "Better Luck Next Time",
        "ballLandedOn": "The ball landed on",
        "yourBetWas": "Your bet was {{amount}} on",
        "youWon": "You won {{amount}}!",
        "youLost": "You lost {{amount}}.",
        "continuePlaying": "Continue Playing",
        "betTypes": {
          "red": "Red",
          "black": "Black",
          "even": "Even",
          "odd": "Odd",
          "number": "number"
        }
      },
      "toast": {
        "gameResumed": {
          "title": "Game Resumed",
          "description": "Welcome back, {{name}}! Your balance is ${{balance}}."
        },
        "invalidName": {
          "title": "Invalid Name",
          "description": "Player name cannot be empty."
        },
        "invalidBalance": {
          "title": "Invalid Balance",
          "description": "Initial balance must be greater than zero."
        },
        "gameLoaded": {
          "title": "Game Loaded",
          "description": "Welcome back, {{name}}! Your game has been loaded with a balance of ${{balance}}."
        },
        "loadFailed": {
          "title": "Load Failed",
          "corrupted": "Could not load data for {{name}}. The save file may be corrupted.",
          "noSave": "No save data found for a player named {{name}}."
        },
        "gameSaved": {
          "title": "Game Saved",
          "description": "Your progress for {{name}} has been saved."
        },
        "newGame": {
          "title": "New Game Started",
          "description": "Feel free to start a new game anytime."
        }
      },
      "colors": {
        "red": "Red",
        "black": "Black",
        "green": "Green"
      },
      "parity": {
        "even": "Even",
        "odd": "Odd"
      },
      "language": {
        "label": "Language",
        "english": "English",
        "spanish": "Spanish"
      }
    }
  },
  es: {
    translation: {
      "playerSetup": {
        "title": "Vegas Edge",
        "description": "Bienvenido al juego clásico de la Ruleta. Por favor, configura tu jugador para comenzar.",
        "newGame": "Juego Nuevo",
        "loadGame": "Cargar Juego",
        "startFresh": {
          "title": "Comenzar un Juego Nuevo",
          "description": "Introduce tu nombre y saldo inicial para empezar."
        },
        "playerName": "Nombre del Jugador",
        "namePlaceholder": "Ej., Juan Pérez",
        "initialBalance": "Saldo Inicial",
        "startPlaying": "Empezar a Jugar",
        "loadSession": {
          "title": "Cargar Sesión Guardada",
          "description": "Introduce el nombre que usaste previamente para cargar tu partida."
        }
      },
      "gameInterface": {
        "rouletteTable": "Mesa de la Ruleta",
        "board": "Tablero de Apuestas",
        "save": "Guardar",
        "endGame": "Terminar Juego",
        "betExceedsBalance": "La cantidad de la apuesta no puede exceder tu saldo actual."
      },
      "bettingControls": {
        "title": "Hagan sus Apuestas",
        "description": "Elige tu tipo de apuesta y cantidad, luego gira la ruleta.",
        "betAmount": "Monto de la Apuesta",
        "enterAmount": "Introduce el monto",
        "betType": "Tipo de Apuesta",
        "selectBetType": "Selecciona un tipo de apuesta",
        "chooseColor": "Elige un color",
        "chooseParity": "Elige paridad",
        "chooseNumber": "Elige un número (0-36)",
        "placeBetAndSpin": "Apostar y Girar",
        "spinning": "Girando...",
        "betExceedsBalance": "No puedes apostar más de tu saldo disponible.",
        "betOptions": {
          "color": "Color",
          "parity": "Paridad",
          "number": "Número"
        }
      },
      "gameHistory": {
        "spinHistory": "Historial de Giros",
        "noSpins": "Aún no se han registrado giros.",
        "last": "Último"
      },
      "rouletteWheel": {
        "spinning": "Girando...",
        "placeBet": "Haz tu apuesta para empezar",
        "lastResult": "Último Resultado"
      },
      "results": {
        "winTitle": "¡Felicidades!",
        "lossTitle": "Mejor Suerte la Próxima Vez",
        "ballLandedOn": "La bola cayó en",
        "yourBetWas": "Tu apuesta fue de {{amount}} a",
        "youWon": "¡Ganaste {{amount}}!",
        "youLost": "Perdiste {{amount}}.",
        "continuePlaying": "Seguir Jugando",
        "betTypes": {
          "red": "Rojo",
          "black": "Negro",
          "even": "Par",
          "odd": "Impar",
          "number": "número"
        }
      },
      "toast": {
        "gameResumed": {
          "title": "Juego Reanudado",
          "description": "¡Bienvenido de nuevo, {{name}}! Tu saldo es de ${{balance}}."
        },
        "invalidName": {
          "title": "Nombre Inválido",
          "description": "El nombre del jugador no puede estar vacío."
        },
        "invalidBalance": {
          "title": "Saldo Inválido",
          "description": "El saldo inicial debe ser mayor que cero."
        },
        "gameLoaded": {
          "title": "Juego Cargado",
          "description": "¡Bienvenido de nuevo, {{name}}! Tu juego ha sido cargado con un saldo de ${{balance}}."
        },
        "loadFailed": {
          "title": "Error al Cargar",
          "corrupted": "No se pudieron cargar los datos de {{name}}. El archivo de guardado podría estar corrupto.",
          "noSave": "No se encontraron datos guardados para un jugador llamado {{name}}."
        },
        "gameSaved": {
          "title": "Juego Guardado",
          "description": "Tu progreso para {{name}} ha sido guardado."
        },
        "newGame": {
          "title": "Nuevo Juego Iniciado",
          "description": "Siéntete libre de empezar un nuevo juego cuando quieras."
        }
      },
      "colors": {
        "red": "Rojo",
        "black": "Negro",
        "green": "Verde"
      },
      "parity": {
        "even": "Par",
        "odd": "Impar"
      },
      "language": {
        "label": "Idioma",
        "english": "Inglés",
        "spanish": "Español"
      }
    }
  }
};


i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
    debug: process.env.NODE_ENV === 'development',
  });

export default i18n;
