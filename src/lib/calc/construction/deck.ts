import { DeckInput, DeckOutput } from '../schemas';

export function computeDeck(input: DeckInput): DeckOutput {
  const { length, width, joistSpacing, boardWidth, unitCost } = input;

  if (length <= 0 || width <= 0) {
    throw new Error('Length and width must be positive');
  }

  if (joistSpacing <= 0 || joistSpacing > width) {
    throw new Error('Joist spacing must be positive and less than width');
  }

  if (boardWidth <= 0) {
    throw new Error('Board width must be positive');
  }

  const area = length * width;
  
  // Calculate joists needed (including edge joists)
  const joistsNeeded = Math.ceil(width / joistSpacing) + 1;
  
  // Calculate boards needed
  const boardsNeeded = Math.ceil(length / boardWidth);
  
  const totalCost = area * unitCost;

  return {
    area,
    joistsNeeded,
    boardsNeeded,
    totalCost,
    joistSpacing
  };
}
