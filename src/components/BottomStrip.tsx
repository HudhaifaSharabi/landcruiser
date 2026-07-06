import React from 'react';

const ShieldIcon = ({ color }: { color: string }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
);

const ToolsIcon = ({ color }: { color: string }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const RosetteIcon = ({ color }: { color: string }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7"/>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
  </svg>
);

const CrownIcon = ({ color }: { color: string }) => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>
  </svg>
);

export interface Stat {
  id: string;
  number: string;
  label: string;
  sublabel: string;
}

interface BottomStripProps {
  stats: Stat[];
}

export default function BottomStrip({ stats }: BottomStripProps) {
  const renderIcon = (id: string) => {
    const color = "var(--accent-color)";
    switch(id) {
      case 'shield': return <ShieldIcon color={color} />;
      case 'tools': return <ToolsIcon color={color} />;
      case 'rosette': return <RosetteIcon color={color} />;
      case 'crown': return <CrownIcon color={color} />;
      default: return null;
    }
  };

  return (
    <div className="bottom-strip-anim" style={{
      position: 'absolute',
      bottom: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '1280px',
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderRadius: '16px',
      padding: '24px 32px',
      border: '1px solid rgba(255,255,255,0.05)',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '24px',
      zIndex: 100
    }}>
      {stats.map((stat, i) => (
        <div key={i} className="bottom-strip-item" style={{ 
          display: 'flex', 
          gap: '20px', 
          alignItems: 'center', 
          color: 'var(--text-color)',
          borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none'
        }}>
          <div className="magnetic" style={{ transition: 'stroke 0.4s ease', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            {renderIcon(stat.id)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, fontFamily: 'Inter, sans-serif' }}>{stat.number}</div>
              <div style={{ fontSize: '18px', fontWeight: 700 }}>{stat.label}</div>
            </div>
            <div style={{ fontSize: '13px', opacity: 0.6, maxWidth: '200px', transition: 'opacity 0.4s ease' }}>{stat.sublabel}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
