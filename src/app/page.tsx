"use client";
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Navbar from '../components/Navbar';
import HeroText from '../components/HeroText';
import CarSelector from '../components/CarSelector';
import BottomStrip from '../components/BottomStrip';
import CategorySection from '../components/CategorySection';
import ValueSection from '../components/ValueSection';
import ShowcaseSection from '../components/ShowcaseSection';
import Footer from '../components/Footer';

gsap.registerPlugin(useGSAP);

const scenes = [
  {
    id: 'black',
    vars: {
      '--bg-color': '#050608',
      '--text-color': '#ffffff',
      '--accent-color': '#d4af37',
      '--btn-text-color': '#000000',
      '--glow-color': 'rgba(212, 175, 55, 0.15)',
      '--car-shadow': 'rgba(0, 0, 0, 0.8)',
      '--ground-reflection': 0.05
    },
    text: {
      label: 'فخامة بلا تنازل',
      title1: 'فخامة سوداء',
      title2: 'قوة صامتة',
      subtitle: 'لاندكروزر السوداء... تفرض احترامها من النظرة الأولى بفضل التفاصيل المتقنة.'
    },
    stats: [
      { id: 'shield', number: "7", label: "سنوات", sublabel: "ضمان ممتد وحماية فائقة" },
      { id: 'tools', number: "VIP", label: "", sublabel: "خدمة المساعدة على الطريق 24/7" },
      { id: 'rosette', number: "Top", label: "", sublabel: "مستوى الأمان المتقدم" },
      { id: 'crown', number: "1st", label: "", sublabel: "الخيار الأول لكبار الشخصيات" }
    ]
  },
  {
    id: 'red',
    vars: {
      '--bg-color': '#0d0000',
      '--text-color': '#ffffff',
      '--accent-color': '#ff2a2a',
      '--btn-text-color': '#ffffff',
      '--glow-color': 'rgba(255, 42, 42, 0.3)',
      '--car-shadow': 'rgba(255, 42, 42, 0.2)',
      '--ground-reflection': 0.3
    },
    text: {
      label: 'قوة لا تعرف الحدود',
      title1: 'هيبة حمراء',
      title2: 'تفرض وجودها',
      subtitle: 'لاندكروزر الحمراء... حيث تلتقي القوة بالفخامة في كل طريق.'
    },
    stats: [
      { id: 'shield', number: "5", label: "سنوات", sublabel: "ضمان شامل أو 200,000 كم" },
      { id: 'tools', number: "20+", label: "", sublabel: "مركز صيانة في جميع أنحاء المملكة" },
      { id: 'rosette', number: "70+", label: "", sublabel: "من الاعتمادية والتفوق على جميع الطرق" },
      { id: 'crown', number: "VIP", label: "", sublabel: "تجربة امتلاك فاخرة تليق بك" }
    ]
  },
  {
    id: 'white',
    vars: {
      '--bg-color': '#f0f0f0',
      '--text-color': '#ffffff',
      '--accent-color': '#e6e6e6',
      '--btn-text-color': '#000000',
      '--glow-color': 'rgba(255, 255, 255, 0.4)',
      '--car-shadow': 'rgba(0, 0, 0, 0.3)',
      '--ground-reflection': 0.1
    },
    text: {
      label: 'أناقة التفاصيل',
      title1: 'نقاء أبيض',
      title2: 'تصميم نقي',
      subtitle: 'لاندكروزر البيضاء... بكل معنى الفخامة، خطوط نقية وتصميم يجسد الرقي المطلق.'
    },
    stats: [
      { id: 'shield', number: "3", label: "سنوات", sublabel: "صيانة مجانية وتغطية شاملة" },
      { id: 'tools', number: "Eco", label: "", sublabel: "أداء صديق للبيئة" },
      { id: 'rosette', number: "99%", label: "", sublabel: "تقييم الرضا من العملاء" },
      { id: 'crown', number: "Elite", label: "", sublabel: "رفاهية يومية بلا حدود" }
    ]
  }
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isInView, setIsInView] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Detect when hero is in view
  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { threshold: 0.1 });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!container.current) return;
    const vars = scenes[0].vars;
    Object.entries(vars).forEach(([key, value]) => {
      container.current?.style.setProperty(key, value.toString());
    });
  }, []);

  const triggerAnimation = (newIndex: number) => {
    if (!container.current || tlRef.current?.isActive()) return;

    const currentIdx = activeIndex;
    const nextScene = scenes[newIndex];
    
    const currentText = `#text-scene-${currentIdx}`;
    const newText = `#text-scene-${newIndex}`;
    const currentBg = `#bg-scene-${currentIdx}`;
    const newBg = `#bg-scene-${newIndex}`;

    const tl = gsap.timeline({
      onStart: () => {
        gsap.set(newText, { autoAlpha: 0, filter: 'blur(6px)', y: 20 });
        gsap.set(newBg, { autoAlpha: 0 });
      }
    });
    
    tlRef.current = tl;

    // 0.0s -> 0.4s : Fade out current text and bottom strip
    tl.to(currentText, { opacity: 0, filter: 'blur(6px)', y: -20, duration: 0.4, ease: 'power2.in' }, 0);
    tl.to('.bottom-strip-anim', { opacity: 0, y: 20, duration: 0.4, ease: 'power2.in' }, 0);

    // 0.0s -> 0.8s : Crossfade backgrounds & morph CSS variables simultaneously
    tl.to(currentBg, { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut' }, 0);
    tl.to(newBg, { autoAlpha: 1, duration: 0.8, ease: 'power2.inOut' }, 0);
    tl.to(container.current, {
      '--bg-color': nextScene.vars['--bg-color'],
      '--text-color': nextScene.vars['--text-color'],
      '--car-shadow': nextScene.vars['--car-shadow'],
      '--ground-reflection': nextScene.vars['--ground-reflection'],
      '--glow-color': nextScene.vars['--glow-color'],
      '--accent-color': nextScene.vars['--accent-color'],
      '--btn-text-color': nextScene.vars['--btn-text-color'],
      duration: 0.8,
      ease: 'power2.inOut'
    }, 0);

    // 0.4s : Update React State halfway to swap dynamic contents (BottomStrip)
    tl.call(() => {
      setActiveIndex(newIndex);
    }, undefined, 0.4);

    // 0.4s -> 0.8s : Fade in new text and bottom strip
    tl.to(newText, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.4, ease: 'power2.out' }, 0.4);
    tl.to('.bottom-strip-anim', { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.4);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex || tlRef.current?.isActive()) return;
    triggerAnimation(idx);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    // Only run the auto-play timer if the hero section is in view and not being hovered
    if (isInView && !isHovered) {
      interval = setInterval(() => {
        const nextIdx = (activeIndex + 1) % scenes.length;
        triggerAnimation(nextIdx);
      }, 5000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeIndex, isInView, isHovered]);

  useGSAP(() => {
    // Initial Load Animations
    const tlLoad = gsap.timeline();
    
    // Background fade
    tlLoad.from('.bg-environment', { opacity: 0, duration: 1.5, ease: 'power2.out' }, 0);
    
    // Navbar drop down
    tlLoad.from('nav', { y: -50, opacity: 0, duration: 1, ease: 'power3.out' }, 0.5);
    
    // Text stagger up
    tlLoad.from('.stagger-up', { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }, 0.8);
    
    // Bottom Strip and icons
    tlLoad.from('.bottom-strip-anim', { y: 30, opacity: 0, duration: 1, ease: 'power3.out' }, 1.0);
    tlLoad.from('.bottom-strip-item', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)' }, 1.2);
    
    // Car Selector slide in (from physical right)
    tlLoad.from('.car-selector', { x: 50, opacity: 0, duration: 1, ease: 'power3.out' }, 1.0);

    // Magnetic Button Effect setup
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach((magnet) => {
      const el = magnet as HTMLElement;
      el.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const moveX = (e.clientX - centerX) * 0.2; // magnetic pull strength
        const moveY = (e.clientY - centerY) * 0.2;
        
        gsap.to(el, { x: moveX, y: moveY, duration: 0.4, ease: 'power2.out' });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
      });
    });

    // Water Ripple Mouse Tracker
    const displacementMap = document.querySelector('#displacement-map');
    let frameId: number;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let mouseSpeed = 0;
    
    const renderRipple = () => {
      mouseSpeed += (0 - mouseSpeed) * 0.1; // decay speed back to 0
      if (displacementMap) {
        gsap.set(displacementMap, { attr: { scale: mouseSpeed } });
      }
      frameId = requestAnimationFrame(renderRipple);
    };
    renderRipple();

    const handleMouseMove = (e: MouseEvent) => {
      // Magnetic Ripple logic
      const deltaX = e.clientX - lastMouseX;
      const deltaY = e.clientY - lastMouseY;
      const speed = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      mouseSpeed = Math.min(speed * 1.5, 30); // Cap the ripple scale
      
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;

      // Spotlight follow
      gsap.to('.mouse-spotlight', { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, { scope: container });

  return (
    <main style={{ width: '100%', overflowX: 'hidden' }}>
      <div 
        ref={container} 
      className="canvas-wrapper cinematic-canvas-scope"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        // Optional: Reset timer manually on click by briefly toggling state
        setIsHovered(true);
        setTimeout(() => setIsHovered(false), 50);
      }}
    >
      {/* SVG Filter Definition for Water Ripple */}
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <filter id="water-ripple">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="B" id="displacement-map" />
        </filter>
      </svg>

      <div className="cinematic-canvas">
        {/* Background Images Layer */}
        <div className="bg-environment">
          {scenes.map((scene, i) => (
            <div 
              key={`bg-${i}`}
              id={`bg-scene-${i}`}
              style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                backgroundImage: `url(/assets/images/bg_${scene.id}.png)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: i === activeIndex ? 1 : 0,
                visibility: i === activeIndex ? 'visible' : 'hidden',
                zIndex: i === activeIndex ? 1 : 0
              }}
            />
          ))}
          {/* Overlay elements to blend environment */}
          <div className="bg-glow"></div>
          <div className="film-grain"></div>
        </div>

        {/* Cinematic Dark Overlays (Top, Bottom, Left) */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '150px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', zIndex: 5, pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '350px', background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)', zIndex: 5, pointerEvents: 'none' }}></div>
        <div style={{ position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)', width: '900px', height: '150%', background: 'radial-gradient(ellipse at left center, rgba(0,0,0,0.85) 0%, transparent 70%)', zIndex: 5, pointerEvents: 'none' }}></div>

        {/* Dynamic Spotlight */}
        <div className="mouse-spotlight"></div>

        <Navbar />

        <div className="layout-container">
          <div className="layout-left">
            <HeroText scenes={scenes} activeIndex={activeIndex} />
          </div>
        </div>

        <CarSelector activeIndex={activeIndex} onSelect={handleSelect} scenesLength={scenes.length} />
        
          <BottomStrip stats={scenes[activeIndex].stats} />
        </div>
      </div>
      
      <CategorySection />
      <ValueSection />
      <ShowcaseSection />
      <Footer />
    </main>
  );
}
