import confetti from 'canvas-confetti';
/**
 * Trigger a celebratory confetti particle burst when marking a goal or task as completed.
 * Automatically adapts origin to the user's click coordinate if provided.
 */
export const triggerTaskCompletedConfetti = event => {
  try {
    let origin = { x: 0.5, y: 0.65 };
    if (event && typeof window !== 'undefined') {
      const x = Math.max(0.1, Math.min(0.9, event.clientX / window.innerWidth));
      const y = Math.max(0.1, Math.min(0.9, event.clientY / window.innerHeight));
      origin = { x, y };
    }
    // Primary celebratory burst
    confetti({
      particleCount: 55,
      spread: 60,
      startVelocity: 30,
      origin,
      colors: ['#8257F5', '#5B35D5', '#10B981', '#F59E0B', '#38BDF8', '#EC4899'],
      disableForReducedMotion: true,
      scalar: 0.9,
      ticks: 200
    });
    // Subtle follow-up micro shimmer
    setTimeout(() => {
      confetti({
        particleCount: 25,
        spread: 45,
        startVelocity: 22,
        origin: { x: origin.x, y: Math.max(0.05, origin.y - 0.05) },
        colors: ['#C7B8FF', '#A7F3D0', '#FDE68A', '#BAE6FD'],
        disableForReducedMotion: true,
        scalar: 0.75,
        ticks: 150
      });
    }, 120);
  } catch (err) {
    console.debug('Confetti animation fallback:', err);
  }
};
/**
 * Multi-directional cannon burst for saving a completed study session or daily reflection milestone.
 */
export const triggerMilestoneCelebrationConfetti = () => {
  try {
    const end = Date.now() + 550;
    const colors = ['#8257F5', '#5B35D5', '#10B981', '#F59E0B', '#38BDF8'];
    const frame = () => {
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors
      });
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  } catch (err) {
    console.debug('Milestone confetti fallback:', err);
  }
};
