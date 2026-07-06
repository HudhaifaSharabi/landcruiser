import React from 'react';

interface CarVisualProps {
  src: string;
  alt: string;
  id: string;
}

export default function CarVisual({ src, alt, id }: CarVisualProps) {
  return (
    <div id={id} className="car-image-container" style={{ opacity: 0, visibility: 'hidden' }}>
      <img src={src} alt={alt} className="car-image" />
      <div className="car-shadow"></div>
      <img src={src} alt={`${alt} reflection`} className="car-reflection" />
    </div>
  );
}
