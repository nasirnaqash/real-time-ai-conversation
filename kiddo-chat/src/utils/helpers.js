// utils/helpers.js
// General utility functions

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// confetti generation helper
export function generateConfettiPieces(count, intensity) {
  const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', '#FF8C42', '#A855F7'];
  const pieces = [];
  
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

// simple throttle for mic button spam prevention
export function throttle(fn, limit) {
  let inThrottle = false;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
