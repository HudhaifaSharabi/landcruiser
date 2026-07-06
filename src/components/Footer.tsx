"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!footerRef.current) return;
    
    gsap.fromTo(".footer-col", 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: footerRef.current, start: "top 85%" } }
    );
    
    gsap.fromTo(".footer-bottom",
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 0.4, ease: 'power2.out', scrollTrigger: { trigger: footerRef.current, start: "top 95%" } }
    );
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} style={{
      width: '100%',
      backgroundColor: '#0A0A0A',
      borderTop: '1px solid #1A1A1A',
      padding: '80px 0 40px',
      position: 'relative',
      zIndex: 10,
      fontFamily: 'var(--font-ar)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Main Grid */}
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          marginBottom: '60px'
        }}>
          
          {/* Column 1: Brand */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ color: 'white', fontSize: '28px', fontWeight: 900, letterSpacing: '2px', margin: 0, fontFamily: 'Inter, sans-serif' }}>
              LANDCRUISER
            </h2>
            <div style={{ width: '40px', height: '2px', backgroundColor: '#d4af37' }}></div>
            <p style={{ color: '#CCCCCC', fontSize: '15px', lineHeight: '1.6', maxWidth: '280px' }}>
              نقدم أفضل السيارات الجديدة والمستعملة مع خدمات موثوقة وتجربة شراء فاخرة تليق بك.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', margin: 0 }}>روابط سريعة</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['الرئيسية', 'السيارات', 'العروض', 'من نحن', 'تواصل معنا'].map((link) => (
                <a key={link} href="#" className="footer-link">{link}</a>
              ))}
            </div>
          </div>

          {/* Column 3: Categories */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', margin: 0 }}>الأقسام</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['لاندكروزر', 'ايسوزو', 'لاند باور كارز'].map((link) => (
                <a key={link} href="#" className="footer-link">{link}</a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', margin: 0 }}>تواصل معنا</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#CCCCCC', fontSize: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#d4af37' }}>📞</span> +967 777 000 000
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#d4af37' }}>✉️</span> info@landcruiser.ye
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: '#d4af37' }}>📍</span> اليمن، صنعاء - شارع الستين
              </div>
            </div>

            {/* WhatsApp Button */}
            <a href="#" className="whatsapp-btn" style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              backgroundColor: '#25D366',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '30px',
              textDecoration: 'none',
              fontWeight: 'bold',
              marginTop: '8px',
              width: 'fit-content',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              boxShadow: '0 4px 15px rgba(37, 211, 102, 0.2)'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              تواصل عبر واتساب
            </a>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              <a href="#" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="social-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', width: '100%', backgroundColor: 'rgba(255,255,255,0.05)', marginBottom: '30px' }}></div>

        {/* Bottom Bar */}
        <div className="footer-bottom" style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          color: '#888',
          fontSize: '14px'
        }}>
          <div>
            &copy; 2026 جميع الحقوق محفوظة
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" className="footer-link-small">سياسة الخصوصية</a>
            <a href="#" className="footer-link-small">الشروط والأحكام</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
