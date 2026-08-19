import { useEffect, useRef } from 'react';
import './Education.css';

const educationItems = [
  {
    title: 'Kỹ sư Công nghệ Thông tin - Chuyên ngành Công nghệ Phần mềm',
    institution: 'Đại học Công nghệ Thành phố Hồ Chí Minh',
    period: '2022 — 2026',
  },
  {
    title: 'Chứng chỉ JavaScript Essentials (JSE 1 & JSE 2)\nChứng chỉ Networking Basics',
    institution: 'Cisco & OpenEDO Networking Academy',
    period: '2024',
  },
];

export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="education" ref={sectionRef}>
      <div className="education__inner">
        <div className="education__content">
          <div className="education__header reveal">
            <span className="education__label">04 — Học vấn</span>
            <h2>Đào tạo & Chứng chỉ</h2>
          </div>

          <div className="education__list reveal">
            {educationItems.map((item) => (
              <div key={item.title} className="education__item">
                <h3 className="education__item-title">
                  {item.title.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < item.title.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </h3>
                <span className="education__item-institution">{item.institution}</span>
                <span className="education__item-period">{item.period}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
