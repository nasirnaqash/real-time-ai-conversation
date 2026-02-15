import React, { useMemo, CSSProperties } from 'react';
import { generateConfettiPieces } from '../utils/helpers';

interface Props {
  show: boolean;
  intensity?: string;
}

function Celebration({ show, intensity = 'medium' }: Props) {
  const confetti = useMemo(() => {
    if (!show) return [];
    return generateConfettiPieces(50, intensity);
  }, [show, intensity]);

  if (!show) return null;

  return (
    <div className="celebration-container">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            '--x': `${piece.x}%`,
            '--delay': `${piece.delay}s`,
            '--rotation': `${piece.rotation}deg`,
            '--scale': piece.scale,
            backgroundColor: piece.color
          } as CSSProperties}
        />
      ))}

      <div className="celebration-text">
        {intensity === 'big' && '🎉 AMAZING! 🎉'}
        {intensity === 'medium' && '⭐ Great job! ⭐'}
        {intensity === 'small' && '👍 Nice!'}
      </div>
    </div>
  );
}

export default Celebration;
