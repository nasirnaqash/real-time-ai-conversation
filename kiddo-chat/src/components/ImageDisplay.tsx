import React, { CSSProperties } from 'react';
import { ImagePrompt } from '../types';

interface Props {
  image: ImagePrompt | null;
  highlightArea: string | null;
}

function ImageDisplay({ image, highlightArea }: Props) {
  if (!image) {
    return (
      <div className="image-container empty">
        <div className="placeholder">
          <span>🖼️</span>
          <p>Pick an image to start!</p>
        </div>
      </div>
    );
  }

  const getHighlightStyle = (): CSSProperties => {
    if (!highlightArea) return {};

    const positions: Record<string, CSSProperties> = {
      top: { top: '5%', left: '25%', width: '50%', height: '35%' },
      bottom: { top: '60%', left: '25%', width: '50%', height: '35%' },
      left: { top: '20%', left: '5%', width: '35%', height: '60%' },
      right: { top: '20%', left: '60%', width: '35%', height: '60%' },
      center: { top: '25%', left: '25%', width: '50%', height: '50%' }
    };

    return positions[highlightArea] || positions.center;
  };

  return (
    <div className="image-container">
      <img
        src={image.src}
        alt={image.alt}
        className="main-image"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="%23f0f0f0" width="400" height="300"/><text x="200" y="150" text-anchor="middle" fill="%23999">Image</text></svg>';
        }}
      />

      {highlightArea && (
        <div className="highlight-overlay" style={getHighlightStyle()}>
          <div className="highlight-pulse"></div>
        </div>
      )}

      <div className="image-topic">
        <span className="topic-badge">{image.topic}</span>
      </div>
    </div>
  );
}

export default ImageDisplay;
