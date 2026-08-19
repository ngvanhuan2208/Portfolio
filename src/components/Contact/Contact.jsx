import { useEffect, useRef } from 'react';
import './Contact.css';

export default function Contact() {
  const sectionRef = useRef(null);
  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    if (!elements) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact__inner">
        <div className="contact__left reveal">
          <span className="contact__label">07 — Liên hệ</span>
          <h2>Cùng xây sản phẩm</h2>
          <p className="contact__desc">
            Tôi đang mở cho các cơ hội full-stack, tư vấn kiến trúc và dự án freelance. Nếu bạn có ý tưởng cần hiện thực hóa, hãy nhắn cho tôi.
          </p>
        </div>
        <div className="contact__right reveal">
          <a href="mailto:ngvanhuan2208@gmail.com" className="contact__email-card">
            <div className="contact__email-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <div className="contact__email-text">
              <span className="contact__email-label">EMAIL</span>
              <span className="contact__email-address">ngvanhuan2208@gmail.com</span>
            </div>
          </a>
          <div className="contact__social-grid">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="contact__social-card">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
              <span>GITHUB</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact__social-card">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" stroke="none" fill="currentColor" /></svg>
              <span>LINKEDIN</span>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="contact__social-card">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="24" height="24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              <span>FACEBOOK</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
