import { useEffect, useRef } from 'react';
import './Hero.css';
import avatar from '../../assets/avatar.png';

const socialLinks = [
  { label: 'Github', url: 'https://github.com/ngvanhuan2208' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nguy%E1%BB%85n-v%C4%83n-hu%C3%A2n-20a482425/' },
  { label: 'Facebook', url: 'https://www.facebook.com/zh123069' },
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="hero__content">
        <div className="hero__text">
          <p className="hero__greeting">Nguyễn Văn Huân</p>
          <h1 className="hero__title">
            Full-Stack<br />Developer
          </h1>
          <p className="hero__tags">
            Công nghệ Thông tin · Công nghệ Phần mềm
          </p>
          <p className="hero__description">
            Full-stack Developer tích hợp AI để tối ưu hóa tốc độ và
            chất lượng phát triển sản phẩm Web & App thực tế. Sinh
            viên năm cuối ngành Kỹ thuật Phần mềm (HUTECH), sẵn
            sàng hợp tác trong các dự án Freelance.
          </p>
          <a href="#about" className="hero__cta">
            Xem hồ sơ &nbsp;→
          </a>
        </div>
      </div>

      <div className="hero__image">
        <div className="hero__avatar">
          <img src={avatar} alt="Nguyễn Văn Huân" />
        </div>
        <div className="hero__gradient hero__gradient--vertical" />
        <div className="hero__gradient hero__gradient--horizontal" />
      </div>

      <div className="hero__social-bar">
        {socialLinks.map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
