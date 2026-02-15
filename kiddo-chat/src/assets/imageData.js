// assets/imageData.js
// Collection of engaging images for children to discuss

// using placeholder images - in production these would be actual hosted images
const IMAGE_COLLECTION = [
  {
    id: 'space-rocket',
    src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600',
    alt: 'A rocket launching into space with flames and smoke',
    topic: 'Space and rockets',
    starterPrompt: 'Look at this amazing rocket blasting off!'
  },
  {
    id: 'friendly-dog',
    src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600',
    alt: 'A happy golden retriever dog playing in a park',
    topic: 'Dogs and pets',
    starterPrompt: 'What a happy puppy!'
  },
  {
    id: 'rainbow',
    src: 'https://images.unsplash.com/photo-1507400492013-162706c8c05e?w=600',
    alt: 'A beautiful rainbow arching across the sky after rain',
    topic: 'Weather and rainbows',
    starterPrompt: 'Wow, look at all those colors!'
  },
  {
    id: 'ocean-fish',
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600',
    alt: 'Colorful tropical fish swimming in clear blue ocean water',
    topic: 'Ocean life and fish',
    starterPrompt: 'So many colorful fish swimming around!'
  },
  {
    id: 'dinosaur-museum',
    src: 'https://images.unsplash.com/photo-1519880772-53ac31e805c6?w=600',
    alt: 'A large dinosaur skeleton displayed in a museum',
    topic: 'Dinosaurs',
    starterPrompt: 'Look at this giant dinosaur!'
  },
  {
    id: 'butterfly',
    src: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600',
    alt: 'A colorful monarch butterfly resting on a flower',
    topic: 'Butterflies and nature',
    starterPrompt: 'What a pretty butterfly!'
  }
];

export function getRandomImage() {
  const randomIndex = Math.floor(Math.random() * IMAGE_COLLECTION.length);
  return IMAGE_COLLECTION[randomIndex];
}

export function getImageById(id) {
  return IMAGE_COLLECTION.find(img => img.id === id);
}

export function getAllImages() {
  return IMAGE_COLLECTION;
}

export default IMAGE_COLLECTION;
