import React from 'react';
import { getAllImages } from '../assets/imageData';
import { ImagePrompt } from '../types';

interface Props {
  selectedImage: ImagePrompt | null;
  onSelect: (img: ImagePrompt) => void;
  disabled: boolean;
}

function ImagePicker({ selectedImage, onSelect, disabled }: Props) {
  const images = getAllImages();

  return (
    <div className="image-picker">
      <h3>Pick a Picture! 🖼️</h3>
      <div className="image-grid">
        {images.map((img) => (
          <button
            key={img.id}
            className={`image-option ${selectedImage?.id === img.id ? 'selected' : ''}`}
            onClick={() => onSelect(img)}
            disabled={disabled}
          >
            <img src={img.src} alt={img.alt} loading="lazy" />
            <span className="image-label">{img.topic}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ImagePicker;
