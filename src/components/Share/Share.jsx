import { useEffect, useRef } from 'react';
import './Share.css';

const workshops = [
  { year: '2026', title: 'AI-Powered Web Development', desc: 'Tối ưu quy trình phát triển Web Full-stack & kỹ năng Prompting hiệu quả cho sinh viên CNTT.' },
  { year: '2025', title: 'HUTECH Developer Workshop', desc: 'Chia sẻ kinh nghiệm thực chiến xây dựng ứng dụng Web thực tế với MERN Stack & Spring Boot.' },
  { year: '2025', title: 'Academic Mentoring & Sharing', desc: 'Phương pháp đơn giản hóa kiến thức kỹ thuật phức tạp và tư duy giải quyết vấn đề cho người mới bắt đầu.' }
];

export default function Share() {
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
    <section id="share" className="share" ref={sectionRef}>
      <div className="share__inner">
        <div className="share__header reveal">
          <span className="share__label">06 — Chia sẻ</span>
          <h2>Hội thảo & Workshop</h2>
        </div>
        <div className="share__grid">
          {workshops.map((w, i) => (
            <div key={i} className="share__card reveal">
              <span className="share__card-year">{w.year}</span>
              <h3 className="share__card-title">{w.title}</h3>
              <p className="share__card-desc">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
