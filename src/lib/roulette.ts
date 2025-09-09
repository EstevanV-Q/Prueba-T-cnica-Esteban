export type BetType = 'number' | 'color' | 'parity';
export type BetColor = 'red' | 'black';
export type BetParity = 'even' | 'odd';

export interface Bet {
  type: BetType;
  amount: number;
  value: number | BetColor | BetParity;
}

export interface RouletteNumber {
  number: number;
  color: 'red' | 'black' | 'green';
  parity: 'even' | 'odd' | 'none';
}

const ROULETTE_POCKETS: Record<number, 'red' | 'black' | 'green'> = {
  0: 'green',
  1: 'red', 2: 'black', 3: 'red', 4: 'black', 5: 'red', 6: 'black', 7: 'red', 8: 'black', 9: 'red', 10: 'black',
  11: 'black', 12: 'red', 13: 'black', 14: 'red', 15: 'black', 16: 'red', 17: 'black', 18: 'red',
  19: 'red', 20: 'black', 21: 'red', 22: 'black', 23: 'red', 24: 'black', 25: 'red', 26: 'black', 27: 'red',
  28: 'black', 29: 'black', 30: 'red', 31: 'black', 32: 'red', 33: 'black', 34: 'red', 35: 'black', 36: 'red',
};

export const getNumberProperties = (num: number): RouletteNumber => {
  if (num < 0 || num > 36) throw new Error('Invalid roulette number');
  const color = ROULETTE_POCKETS[num];
  const parity = num === 0 ? 'none' : num % 2 === 0 ? 'even' : 'odd';
  return { number: num, color, parity };
};

export const calculateWinnings = (bet: Bet, winningNumber: RouletteNumber): number => {
  let payoutMultiplier = 0;
  let won = false;

  switch (bet.type) {
    case 'number':
      if (bet.value === winningNumber.number) {
        payoutMultiplier = 35;
        won = true;
      }
      break;
    case 'color':
      if (bet.value === winningNumber.color) {
        payoutMultiplier = 1;
        won = true;
      }
      break;
    case 'parity':
      if (bet.value === winningNumber.parity) {
        payoutMultiplier = 1;
        won = true;
      }
      break;
    default:
      return -bet.amount;
  }

  if (won) {
    return bet.amount * payoutMultiplier;
  } else {
    // on a loss, the original bet amount is lost.
    // The balance is already reduced by bet.amount, so a return of 0 from winnings is correct for a loss
    // But the prompt wants to show how much was lost.
    // The winnings calculation should return the NET amount.
    // Bet $10, win $350. Net is $350. Balance becomes initial + $350.
    // Bet $10, win $10. Net is $10. Balance becomes initial + $10.
    // Bet $10, lose. Net is -$10. Balance becomes initial - $10.
    // I will adjust the logic in the main component.
    // Here, I will return the pure profit.
    return won ? bet.amount * payoutMultiplier : -bet.amount;
  }
};

export const ROULETTE_NUMBERS_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
