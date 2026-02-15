export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

interface ConfettiPiece {
  id: number;
  color: string;
  x: number;
  delay: number;
  rotation: number;
  scale: number;
}

export function generateConfettiPieces(count: number, intensity: string): ConfettiPiece[] {
  const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#FF8C42', '#A855F7'];
  const pieces: ConfettiPiece[] = [];

  const multiplier = intensity === 'big' ? 1.5 : intensity === 'small' ? 0.6 : 1;
  const actualCount = Math.floor(count * multiplier);

  for (let i = 0; i < actualCount; i++) {
    pieces.push({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.5
    });
  }

  return pieces;
}
