import React from 'react';

interface CarSelectorProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  scenesLength: number;
}

export default function CarSelector({ activeIndex, onSelect, scenesLength }: CarSelectorProps) {
  return (
    <div className="car-selector" style={{
      position: 'absolute',
      right: '40px',
      top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px',
      zIndex: 100,
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      padding: '24px 12px',
      borderRadius: '60px',
      border: '1px solid rgba(255,255,255,0.05)'
    }}>
      <button 
        className="magnetic"
        onClick={() => onSelect((activeIndex - 1 + scenesLength) % scenesLength)}
        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '4px' }}
        aria-label="Previous Car"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[0, 1, 2].map(i => {
          // Assuming order matches the scenes array: Black, Red, White
          const carColors = ['black', 'red', 'white'];
          return (
            <button
              key={i}
              className="magnetic"
              onClick={() => onSelect(i)}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: `url(/assets/images/car_${carColors[i]}.png) center/80% no-repeat`,
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: activeIndex === i ? '2px solid var(--accent-color)' : '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
                transition: 'border 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease',
                boxShadow: activeIndex === i ? '0 0 15px var(--glow-color)' : 'none',
                opacity: activeIndex === i ? 1 : 0.5,
              }}
              aria-label={`Select scene ${i + 1}`}
            />
          );
        })}
      </div>

      <button 
        className="magnetic"
        onClick={() => onSelect((activeIndex + 1) % scenesLength)}
        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '4px' }}
        aria-label="Next Car"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
    </div>
  );
}
