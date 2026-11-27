import confetti from 'canvas-confetti';

/**
 * Fires a high-energy celebratory confetti burst in official Hexaware brand colors.
 * Perfect for the 'Magic Moment' when a report finishes generating on stage.
 */
export const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.75 },
      colors: ['#3C2CDA', '#14CBDE', '#1D86FF', '#F4CB4E'],
    });
  } catch (err) {
    // Non-blocking fallback
  }
};
