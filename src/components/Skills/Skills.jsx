import { useEffect, useRef } from 'react';
import './Skills.css';

const skills = [
  'React & TypeScript',
  'Node.js & Express.js',
  'Spring Boot & .NET Core',
  'MySQL & MongoDB',
  'Next.js & Tailwind CSS',
  'Docker & Git / Deployment',
  'AI Workflow & Clean Code',
  'RESTful API & System Integration',
];

export default function Skills() {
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
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills__inner">
        <div className="skills__header reveal">
          <span className="skills__label">02 — Kỹ năng</span>
          <h2>Công nghệ & Chuyên môn</h2>
          <p className="skills__desc">
            Bộ kỹ năng full-stack trải dài từ giao diện người dùng, tầng dịch vụ, cơ sở dữ liệu đến
            vận hành và triển khai.
          </p>
        </div>

        <div className="skills__grid reveal">
          {skills.map((skill) => (
            <div key={skill} className="skills__card">
              <span className="skills__card-text">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
