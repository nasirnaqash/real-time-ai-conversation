// components/ImagePicker.jsx
// Grid of images for the child to choose from

import React from 'react';
import { getAllImages } from '../assets/imageData';

function ImagePicker({ selectedImage, onSelect, disabled }) {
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
            <img 
              src={img.src} 
              alt={img.alt}
              loading="lazy"
            />
            <span className="image-label">{img.topic}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ImagePicker;
