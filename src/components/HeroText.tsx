import React from 'react';

interface TextData {
  label: string;
  title1: string;
  title2: string;
  subtitle: string;
}

interface Scene {
  id: string;
  text: TextData;
}

interface HeroTextProps {
  scenes: Scene[];
  activeIndex: number;
}

export default function HeroText({ scenes, activeIndex }: HeroTextProps) {
  return (
    <div className="hero-text-wrapper" style={{ position: 'relative', width: '100%', height: '400px' }}>
      {scenes.map((scene, index) => (
        <div 
          key={scene.id} 
          id={`text-scene-${index}`}
          style={{ 
            position: 'absolute',
            top: 0,
            right: 0,
            width: '100%',
            opacity: index === activeIndex ? 1 : 0,
            visibility: index === activeIndex ? 'visible' : 'hidden',
            filter: index === activeIndex ? 'blur(0px)' : 'blur(6px)',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <div className="text-label stagger-up" style={{ 
            fontSize: '14px', 
            fontWeight: 700,
            color: 'var(--accent-color)',
            marginBottom: '16px',
            transition: 'color 0.4s ease'
          }}>
            {scene.text.label}
          </div>
          <div className="text-title stagger-up" style={{ 
            fontSize: '64px', 
            fontWeight: 900, 
            lineHeight: 1.1, 
            marginBottom: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <span>{scene.text.title1}</span>
            <span style={{ color: 'var(--accent-color)', transition: 'color 0.4s ease' }}>{scene.text.title2}</span>
          </div>
          <div className="text-subtitle stagger-up" style={{ fontSize: '18px', opacity: 0.8, maxWidth: '480px', marginBottom: '32px' }}>
            {scene.text.subtitle}
          </div>
          <div className="text-buttons stagger-up" style={{ display: 'flex', gap: '16px' }}>
            <button className="btn btn-primary magnetic" style={{ 
              backgroundColor: 'var(--accent-color)', 
              borderColor: 'var(--accent-color)',
              color: 'var(--btn-text-color)',
              transition: 'background-color 0.4s ease, border-color 0.4s ease, color 0.4s ease'
            }}>استعرض السيارات</button>
            <button className="btn btn-outline magnetic" style={{ borderColor: 'var(--text-color)', color: 'var(--text-color)' }}>احجز تجربة</button>
          </div>
        </div>
      ))}
    </div>
  );
}
