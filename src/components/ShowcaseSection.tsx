"use client";
import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// Mock Data
const INVENTORY = [
  { id: 1, name: "لاندكروزر VXR", year: "2024", price: "400,000 ر.س", category: "فخمة", condition: "جديد", engine: "V6 Twin Turbo", power: "409 حصان", image: "/images/car_lc_dark.png" },
  { id: 2, name: "لكزس LX", year: "2023", price: "550,000 ر.س", category: "فخمة", condition: "مستعمل", engine: "V6 3.5L", power: "409 حصان", image: "/images/car_lc_white.png" },
  { id: 3, name: "إيسوزو ديماكس", year: "2024", price: "120,000 ر.س", category: "شاحنات", condition: "جديد", engine: "3.0L Diesel", power: "190 حصان", image: "/images/car_isuzu.png" },
  { id: 4, name: "لاند باور EV", year: "2025", price: "320,000 ر.س", category: "كهربائية", condition: "جديد", engine: "Dual Motor EV", power: "600 حصان", image: "/images/car_ev_truck.png" },
  { id: 5, name: "لاندكروزر GXR", year: "2024", price: "310,000 ر.س", category: "فخمة", condition: "جديد", engine: "V6 Turbo", power: "409 حصان", image: "/images/car_lc_dark.png" },
  { id: 6, name: "إيسوزو NPR", year: "2023", price: "140,000 ر.س", category: "شاحنات", condition: "مستعمل", engine: "4.0L Diesel", power: "155 حصان", image: "/images/car_isuzu.png" },
];

export default function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Filters State
  const [filterCategory, setFilterCategory] = useState("الكل");
  const [filterCondition, setFilterCondition] = useState("الكل");
  const [filterYear, setFilterYear] = useState("الكل");
  
  // Modal State
  const [activeCar, setActiveCar] = useState<any>(null);

  // Filtered Data
  const filteredCars = INVENTORY.filter(car => {
    if (filterCategory !== "الكل" && car.category !== filterCategory) return false;
    if (filterCondition !== "الكل" && car.condition !== filterCondition) return false;
    if (filterYear !== "الكل" && car.year !== filterYear) return false;
    return true;
  });

  // GSAP Entry Animation
  useGSAP(() => {
    if (!sectionRef.current) return;
    
    gsap.fromTo(".showcase-header", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } }
    );

    gsap.fromTo(".showcase-card",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: sectionRef.current, start: "top 65%" } }
    );
  }, { scope: sectionRef });

  // CSS Grid will handle layout without JavaScript scroll tracking
  return (
    <section ref={sectionRef} style={{
      width: '100%',
      backgroundColor: '#0A0A0A',
      padding: '120px 0',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header */}
        <div className="showcase-header" style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 20 }}>
          <h2 style={{ color: 'white', fontSize: '48px', fontWeight: 900, marginBottom: '16px', fontFamily: 'var(--font-ar)' }}>تشكيلة مختارة لك</h2>
          <p style={{ color: '#cccccc', fontSize: '18px', fontFamily: 'var(--font-ar)' }}>اختر سيارتك من أفضل الخيارات المتاحة</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
            <div style={{ height: '1px', width: '30px', background: '#d4af37' }}></div>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d4af37' }}></div>
            <div style={{ height: '1px', width: '30px', background: '#d4af37' }}></div>
          </div>
        </div>

        {/* Filters */}
        <div className="showcase-header showcase-filters" style={{
          display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', marginBottom: '40px'
        }}>
          <select className="filter-pill" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            <option value="الكل">الفئة ▼</option>
            <option value="فخمة">سيارات فخمة</option>
            <option value="شاحنات">شاحنات</option>
            <option value="كهربائية">سيارات كهربائية</option>
          </select>

          <select className="filter-pill" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
            <option value="الكل">السنة ▼</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </select>

          <select className="filter-pill" value={filterCondition} onChange={(e) => setFilterCondition(e.target.value)}>
            <option value="الكل">الحالة ▼</option>
            <option value="جديد">جديد</option>
            <option value="مستعمل">مستعمل</option>
          </select>
        </div>

        {/* Grid Layout */}
        <div className="showcase-grid-wrapper" style={{ position: 'relative', marginTop: '20px' }}>
          <div 
            className="showcase-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '24px',
              padding: '20px 0',
              direction: 'rtl'
            }}
          >
            {filteredCars.map((car) => (
              <div 
                key={car.id} 
                className="showcase-card"
                style={{
                  width: '100%',
                  height: '380px',
                  backgroundColor: '#111111',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease-out, box-shadow 0.3s ease',
                  border: '1px solid rgba(255,255,255,0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                {/* Image Section (65%) */}
                <div className="card-img-wrap" style={{ height: '65%', position: 'relative', overflow: 'hidden' }}>
                  <Image 
                    src={car.image} 
                    alt={car.name} 
                    fill 
                    style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }} 
                    className="card-img"
                  />
                  <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', color: '#d4af37', border: '1px solid rgba(212,175,55,0.3)' }}>
                    {car.condition}
                  </div>
                </div>
                
                {/* Details Section (35%) */}
                <div style={{ height: '35%', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>{car.name}</h3>
                    <p style={{ color: '#888', fontSize: '14px', margin: 0 }}>موديل {car.year}</p>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div style={{ color: '#d4af37', fontSize: '18px', fontWeight: 'bold' }}>{car.price}</div>
                    
                    {/* CTA Button - Appears on hover via CSS */}
                    <button 
                      className="card-cta"
                      onClick={() => setActiveCar(car)}
                      style={{
                        background: 'transparent',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.2)',
                        padding: '6px 16px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      عرض التفاصيل
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredCars.length === 0 && (
              <div style={{ width: '100%', textAlign: 'center', color: '#888', padding: '40px 0' }}>
                لا توجد سيارات تطابق بحثك
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {activeCar && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCar(null);
          }}
        >
          <div 
            className="modal-content"
            style={{
              backgroundColor: '#111',
              width: '100%',
              maxWidth: '800px',
              borderRadius: '24px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              border: '1px solid rgba(212,175,55,0.2)',
              animation: 'modalScaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Close btn */}
            <button 
              onClick={() => setActiveCar(null)}
              style={{ position: 'absolute', top: '20px', left: '20px', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', zIndex: 10 }}
            >
              ✕
            </button>
            
            {/* Large Image */}
            <div style={{ width: '100%', height: '400px', position: 'relative' }}>
              <Image src={activeCar.image} alt={activeCar.name} fill style={{ objectFit: 'cover' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(to top, #111, transparent)' }}></div>
            </div>
            
            {/* Modal Specs */}
            <div style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontSize: '32px', color: 'white', margin: '0 0 8px 0' }}>{activeCar.name}</h2>
                  <p style={{ color: '#d4af37', fontSize: '24px', margin: 0, fontWeight: 'bold' }}>{activeCar.price}</p>
                </div>
                <div style={{ padding: '6px 16px', background: 'rgba(212,175,55,0.1)', color: '#d4af37', borderRadius: '20px', border: '1px solid rgba(212,175,55,0.3)' }}>
                  {activeCar.condition}
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '100px', background: '#1a1a1a', padding: '16px', borderRadius: '12px', border: '1px solid #333' }}>
                  <div style={{ color: '#888', fontSize: '14px', marginBottom: '4px' }}>المحرك</div>
                  <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>{activeCar.engine}</div>
                </div>
                <div style={{ flex: 1, minWidth: '100px', background: '#1a1a1a', padding: '16px', borderRadius: '12px', border: '1px solid #333' }}>
                  <div style={{ color: '#888', fontSize: '14px', marginBottom: '4px' }}>القوة</div>
                  <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>{activeCar.power}</div>
                </div>
                <div style={{ flex: 1, minWidth: '100px', background: '#1a1a1a', padding: '16px', borderRadius: '12px', border: '1px solid #333' }}>
                  <div style={{ color: '#888', fontSize: '14px', marginBottom: '4px' }}>السنة</div>
                  <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>{activeCar.year}</div>
                </div>
              </div>
              
              <button style={{
                width: '100%',
                padding: '16px',
                background: '#d4af37',
                color: '#000',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '8px',
                transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#e6c860'}
              onMouseOut={(e) => e.currentTarget.style.background = '#d4af37'}
              >
                احجز تجربة قيادة
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
