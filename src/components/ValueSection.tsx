"use client";
import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const valueCards = [
  {
    id: 1, right: 140,
    number: "5", suffix: " سنوات", 
    desc: "ضمان شامل<br/>حتى 200,000 كم",
    topIcon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    botIcon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3"/>
        <circle cx="6.5" cy="16.5" r="2.5"/>
        <circle cx="16.5" cy="16.5" r="2.5"/>
      </svg>
    )
  },
  {
    id: 2, right: 560,
    number: "20", suffix: "+", 
    desc: "مركز صيانة<br/>في جميع المناطق",
    topIcon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        <path d="M9.3 6.3a1 1 0 0 1 0 1.4l-1.6 1.6a1 1 0 0 1-1.4 0L2.53 5.53a6 6 0 0 0 7.94 7.94l6.91 6.91a2.12 2.12 0 0 0 3-3l-6.91-6.91a6 6 0 0 0-7.94-7.94L9.3 6.3z"/>
      </svg>
    ),
    botIcon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V9l9-5 9 5v12"/>
        <path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"/>
        <circle cx="12" cy="16" r="1"/>
      </svg>
    )
  },
  {
    id: 3, right: 980,
    number: "70", suffix: "+", 
    desc: "نسبة اعتمادية عالية<br/>على الطرق",
    topIcon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.4 12.7l1.6 8.3-5-2.7-5 2.7 1.6-8.3"/>
        <polygon points="12 4.5 13 7 15.5 7 13.5 8.5 14.5 11 12 9.5 9.5 11 10.5 8.5 8.5 7 11 7 12 4.5"/>
      </svg>
    ),
    botIcon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    )
  },
  {
    id: 4, right: 1400,
    number: "VIP", suffix: "", 
    desc: "تجربة شراء فاخرة<br/>وخدمة مميزة",
    topIcon: (
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20"/>
        <path d="M5 16l1-9 3 3 3-6 3 6 3-3 1 9H5z"/>
        <circle cx="12" cy="4" r="1.5" fill="#d4af37"/>
        <circle cx="6" cy="7" r="1.5" fill="#d4af37"/>
        <circle cx="18" cy="7" r="1.5" fill="#d4af37"/>
      </svg>
    ),
    botIcon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20a6 6 0 0 0-12 0"/>
        <circle cx="12" cy="10" r="4"/>
        <polygon points="12 21 12.5 22.5 14 22.5 13 23.5 13.5 25 12 24 10.5 25 11 23.5 10 22.5 11.5 22.5 12 21" fill="#d4af37"/>
        <polygon points="7 21 7.5 22.5 9 22.5 8 23.5 8.5 25 7 24 5.5 25 6 23.5 5 22.5 6.5 22.5 7 21" fill="#d4af37"/>
        <polygon points="17 21 17.5 22.5 19 22.5 18 23.5 18.5 25 17 24 15.5 25 16 23.5 15 22.5 16.5 22.5 17 21" fill="#d4af37"/>
      </svg>
    )
  }
];

export default function ValueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGPathElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current || !containerRef.current || !svgRef.current) return;
    
    if (isMobile) {
      // Mobile vertical logic: just draw the line as user scrolls down
      const pathLength = svgRef.current.getTotalLength();
      gsap.set(svgRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
      
      gsap.to(svgRef.current, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        }
      });
      return;
    }

    const trackWidth = 1850;
    const viewportWidth = window.innerWidth;
    
    // maxScrollX is exactly how many pixels we physically move the container sideways
    const maxScrollX = trackWidth - viewportWidth + 200; 
    
    // scrollDuration is how many vertical pixels the user must scroll to finish the animation
    const scrollDuration = 800; 
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        start: "top top",
        end: `+=${scrollDuration}`,
        scrub: 1, 
      }
    });
    
    // In RTL, we translate positive X to move content from right edge to the left side
    tl.to(containerRef.current, {
      x: maxScrollX,
      ease: "none",
      duration: 1
    }, 0);
    
    // SVG Drawing Animation
    const pathLength = svgRef.current.getTotalLength();
    gsap.set(svgRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
    
    tl.to(svgRef.current, {
      strokeDashoffset: 0,
      ease: "none",
      duration: 1
    }, 0);

    // Sequential Card Fade In synchronized with SVG line progress
    // Progress estimates: Card 2 at 30%, Card 3 at 53%, Card 4 at 75%
    tl.to('.val-card-2, .val-dot-2', { opacity: 1, duration: 0.1, ease: 'power2.inOut' }, 0.28);
    tl.to('.val-card-3, .val-dot-3', { opacity: 1, duration: 0.1, ease: 'power2.inOut' }, 0.51);
    tl.to('.val-card-4, .val-dot-4', { opacity: 1, duration: 0.1, ease: 'power2.inOut' }, 0.73);

  }, { scope: sectionRef, dependencies: [isMobile] });

  return (
    <section ref={sectionRef} style={{
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#0A0A0A',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      paddingTop: '80px',
      zIndex: 10
    }}>
      {/* Title Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px', position: 'relative', zIndex: 20 }}>
        <h2 style={{ color: 'white', fontSize: '48px', fontWeight: 900, marginBottom: '16px', fontFamily: 'var(--font-ar)' }}>قيمنا تميزنا</h2>
        <p style={{ color: '#cccccc', fontSize: '18px', fontFamily: 'var(--font-ar)' }}>نحن نقدم أكثر من مجرد سيارات، نقدم تجربة متكاملة مبنية على الثقة والجودة والاحترافية</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
          <div style={{ height: '1px', width: '30px', background: '#d4af37' }}></div>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d4af37' }}></div>
          <div style={{ height: '1px', width: '30px', background: '#d4af37' }}></div>
        </div>
      </div>

      {/* Scrolling Track */}
      <div style={{
        position: 'relative',
        width: '100%',
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Container - removed WebkitBoxReflect to replace with custom diamond glow */}
        <div ref={containerRef} style={{
          position: 'absolute',
          top: '-50px',
          right: 0,
          width: '1850px',
          height: '500px'
        }}>
          
          {/* Background SVG Curve */}
          <svg width="1850" height="500" style={{ position: 'absolute', top: 0, right: 0, transform: 'scaleX(-1)', zIndex: 1, pointerEvents: 'none' }}>
            <path ref={svgRef} d="M 0 250 L 100 250 C 120 250, 120 50, 140 50 L 440 50 C 460 50, 460 250, 480 250 L 520 250 C 540 250, 540 50, 560 50 L 860 50 C 880 50, 880 250, 900 250 L 940 250 C 960 250, 960 50, 980 50 L 1280 50 C 1300 50, 1300 250, 1320 250 L 1360 250 C 1380 250, 1380 50, 1400 50 L 1700 50 C 1720 50, 1720 250, 1740 250 L 1820 250 l -10 -10 m 10 10 l -10 10" 
              fill="none" stroke="#d4af37" strokeWidth="2" 
              style={{ filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.8))' }}
            />
            {/* Glowing dots at top center of each card */}
            <circle cx="290" cy="50" r="5" fill="#111" stroke="#d4af37" strokeWidth="3" className="val-dot-1" style={{ filter: 'drop-shadow(0 0 8px #d4af37)', opacity: 1 }} />
            <circle cx="710" cy="50" r="5" fill="#111" stroke="#d4af37" strokeWidth="3" className="val-dot-2" style={{ filter: 'drop-shadow(0 0 8px #d4af37)', opacity: 0 }} />
            <circle cx="1130" cy="50" r="5" fill="#111" stroke="#d4af37" strokeWidth="3" className="val-dot-3" style={{ filter: 'drop-shadow(0 0 8px #d4af37)', opacity: 0 }} />
            <circle cx="1550" cy="50" r="5" fill="#111" stroke="#d4af37" strokeWidth="3" className="val-dot-4" style={{ filter: 'drop-shadow(0 0 8px #d4af37)', opacity: 0 }} />
          </svg>

          {/* Value Cards */}
          {valueCards.map((card, idx) => (
            <div key={card.id} className={`val-card-${card.id}`} style={{
              position: 'absolute',
              top: '50px',
              right: `${card.right}px`,
              width: '300px',
              height: '400px',
              background: 'linear-gradient(180deg, rgba(20,20,20,0.8) 0%, rgba(10,10,10,0.4) 100%)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '40px 20px',
              zIndex: 2,
              backdropFilter: 'blur(10px)',
              opacity: idx === 0 ? 1 : 0 /* First card is fully visible, rest fade in */
            }}>
              
              {/* Diamond Glow Base */}
              <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '70%',
                height: '20px',
                background: '#d4af37',
                filter: 'blur(30px)',
                opacity: 0.6,
                zIndex: -1,
                borderRadius: '50%'
              }}></div>
              {/* Top Icon */}
              <div style={{ marginBottom: '24px' }}>
                {card.topIcon}
              </div>
              
              {/* Number */}
              <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '24px', color: '#d4af37' }}>
                <span style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1 }}>{card.number}</span>
                <span style={{ fontSize: '24px', fontWeight: 'bold', marginLeft: '8px' }}>{card.suffix}</span>
              </div>
              
              <div style={{ width: '40px', height: '1px', background: '#d4af37', opacity: 0.5, marginBottom: '24px' }}></div>
              
              {/* Description */}
              <p dangerouslySetInnerHTML={{ __html: card.desc }} style={{
                color: '#ffffff',
                fontSize: '18px',
                textAlign: 'center',
                lineHeight: '1.6',
                flexGrow: 1,
                fontFamily: 'var(--font-ar)'
              }} />
              
              {/* Bottom Icon */}
              
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Mouse Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        zIndex: 20
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: '#d4af37' }}>
          <span className="scroll-arrow-left" style={{ fontSize: '20px' }}>&rarr;</span>
          <div style={{ 
            width: '28px', height: '44px', 
            border: '2px solid rgba(212, 175, 55, 0.5)', 
            borderRadius: '20px', 
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px'
          }}>
            <div className="scroll-wheel" style={{
              width: '4px', height: '8px', 
              backgroundColor: '#d4af37', 
              borderRadius: '2px'
            }}></div>
          </div>
          <span className="scroll-arrow-right" style={{ fontSize: '20px' }}>&larr;</span>
        </div>
        <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '15px', fontFamily: 'var(--font-ar)', letterSpacing: '1px' }}>اسحب للاستكشاف المزيد</span>
      </div>
    </section>
  );
}
