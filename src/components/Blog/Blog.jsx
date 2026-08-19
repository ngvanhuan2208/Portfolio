import { useEffect, useRef } from 'react';
import './Blog.css';

const articles = [
  { title: 'Ứng dụng AI & Prompting để tối ưu quy trình phát triển Web Full-stack', platform: 'VIBLO', year: '2026' },
  { title: 'Tối ưu hiệu năng và SEO cho website thương mại điện tử với Next.js', platform: 'DEV.TO', year: '2025' },
  { title: 'Tích hợp Spring Boot & React: Thiết kế RESTful API và cơ chế xác thực chuẩn thực tế', platform: 'VIBLO', year: '2025' }
];

export default function Blog() {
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
    <section id="blog" className="blog" ref={sectionRef}>
      <div className="blog__inner">
        <div className="blog__header reveal">
          <span className="blog__label">05 — Bài viết</span>
          <h2>Bài viết kỹ thuật</h2>
        </div>
        <div className="blog__list">
          {articles.map((article, i) => (
            <div key={i} className="blog__item reveal">
              <h3 className="blog__item-title">{article.title}</h3>
              <div className="blog__item-meta">
                <span className="blog__item-platform">{article.platform}</span>
                <span className="blog__item-year">{article.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
