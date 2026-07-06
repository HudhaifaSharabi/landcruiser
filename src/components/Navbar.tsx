"use client";
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '80px',
      padding: '0 120px',
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      zIndex: 100,
      backgroundColor: isScrolled ? '#0A0A0A' : 'transparent',
      boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.5)' : 'none',
      transition: 'background-color 0.4s ease, box-shadow 0.4s ease',
      ...(isScrolled ? { '--accent-color': '#d4af37', '--text-color': '#ffffff' } as React.CSSProperties : {})
    }}>
      {/* Visual RIGHT (RTL flow starts here) */}
      <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
        <span style={{
          fontFamily: 'var(--font-en)',
          fontWeight: 900,
          fontSize: '1.8rem',
          letterSpacing: '2px',
          color: 'var(--accent-color)',
          transition: 'color 0.4s ease'
        }}>LANDCRUISER</span>
      </div>

      {/* Visual CENTER */}
      <div style={{ display: 'flex', gap: '32px', fontSize: '15px', fontWeight: 700, color: 'var(--text-color)' }}>
        <a href="#" style={{ textDecoration: 'none', color: 'inherit', borderBottom: '2px solid var(--accent-color)', paddingBottom: '4px', transition: 'border-color 0.4s ease' }}>الرئيسية</a>
        <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.8 }}>السيارات</a>
        <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.8 }}>لاندكروزر</a>
        <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.8 }}>خدماتنا</a>
        <a href="#" style={{ textDecoration: 'none', color: 'inherit', opacity: 0.8 }}>تواصل معنا</a>
      </div>

      {/* Visual LEFT */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', alignItems: 'center' }}>
        <button style={{
          background: 'transparent',
          border: '1px solid var(--accent-color)',
          color: 'var(--accent-color)',
          padding: '8px 24px',
          borderRadius: '8px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'border-color 0.4s ease, color 0.4s ease'
        }}>احجز تجربة</button>

        <button style={{
          background: 'rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'var(--text-color)',
          padding: '8px 16px',
          borderRadius: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          AR
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>

        <button style={{
          background: 'rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'var(--text-color)',
          padding: '8px 16px',
          borderRadius: '24px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        </button>
      </div>
    </nav>
  );
}
