"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({ text, className }: { text: string, className: string }) => {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i} className={className} style={{ display: 'inline-block', opacity: 0, transform: 'translateY(10px)' }}>
          {word}&nbsp;
        </span>
      ))}
    </>
  );
};

const categories = [
  {
    id: 'luxury',
    title: 'لاندكروزر',
    subtitle: 'تويوتا، لكزس، مرسيدس — جديد ومستعمل',
    image: '/assets/images/category_luxury.png',
    badgeText: 'فاخر',
    badgeIcon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13"/><path d="M12 3v19"/><path d="M13 3l3 6-4 13"/><path d="M2 9h20"/></svg>
  },
  {
    id: 'isuzu',
    title: 'ايسوزو',
    subtitle: 'شاحنات عملية لكل الاستخدامات',
    image: '/assets/images/category_isuzu.png',
    badgeText: 'تجاري',
    badgeIcon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h2"/><path d="M14 17h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
  },
  {
    id: 'electric',
    title: 'لاند باور كارز',
    subtitle: 'مركبات كهربائية للمستقبل',
    image: '/assets/images/category_electric.png',
    badgeText: 'كهربائي',
    badgeIcon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
  }
];

export default function CategorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      cardsRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 30%',
        }
      }
    );

    gsap.to('.anim-word', {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'top 30%',
        scrub: 1
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="category-section" style={{
      width: '100%',
      backgroundColor: '#0A0A0A',
      padding: '120px 0',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{ textAlign: 'center', marginBottom: '80px', padding: '0 24px' }}>
        <h4 style={{ color: '#d4af37', fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', fontFamily: 'var(--font-ar)' }}>
          <SplitText text="معرضنا" className="anim-word" />
        </h4>
        <h2 style={{ color: 'white', fontSize: '42px', fontWeight: 900, marginBottom: '16px', fontFamily: 'var(--font-ar)' }}>
          <SplitText text="اختر ما يناسبك من عالم السيارات" className="anim-word" />
        </h2>
        <p style={{ color: '#cccccc', fontSize: '18px', fontFamily: 'var(--font-ar)' }}>
          <SplitText text="مجموعة واسعة من السيارات والشاحنات والمركبات الكهربائية لتلبية جميع احتياجاتك" className="anim-word" />
        </p>
      </div>

      <div className="category-grid">
        {categories.map((cat, index) => (
          <div 
            key={cat.id} 
            className="category-card"
            ref={(el) => { cardsRef.current[index] = el; }}
          >
            <div 
              className="cat-bg"
              style={{ backgroundImage: `url(${cat.image})` }}
            />
            
            <div className="cat-overlay" />

            <div style={{
              position: 'absolute', top: '24px', left: '24px',
              border: '1px solid #d4af37', borderRadius: '8px', 
              width: '90px', height: '90px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px',
              color: '#d4af37', fontSize: '16px', fontWeight: 'bold', zIndex: 2,
              backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)',
              fontFamily: 'var(--font-ar)'
            }}>
              {cat.badgeIcon}
              <span>{cat.badgeText}</span>
            </div>

            <div className="cat-content">
              <h2 style={{ color: '#d4af37', fontSize: '32px', textAlign: 'center', width: '100%', fontWeight: 'bold' }}>{cat.title}</h2>
              <p style={{ textAlign: 'center', width: '100%' }}>{cat.subtitle}</p>
              <button className="cat-btn" style={{ alignSelf: 'center', display: 'flex', alignItems: 'center', gap: '8px', borderColor: '#d4af37' }}>
                <span style={{ fontSize: '18px' }}>&larr;</span> استعرض
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h3 style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', fontFamily: 'var(--font-ar)' }}>لماذا تختارنا</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <div style={{ height: '2px', width: '40px', background: '#d4af37', opacity: 0.5 }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#d4af37' }}></div>
          <div style={{ height: '2px', width: '40px', background: '#d4af37', opacity: 0.5 }}></div>
        </div>
      </div> */}
    </section>
  );
}
