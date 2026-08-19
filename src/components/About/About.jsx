import { useEffect, useRef } from 'react';
import './About.css';
import desk from '../../assets/desk.png';

export default function About() {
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
    <section id="about" className="about" ref={sectionRef}>
      <div className="about__inner">
        <div className="about__header reveal">
          <span className="about__label">01 — Giới thiệu</span>
          <h2>Kỹ sư phần mềm, tư duy<br />sản phẩm</h2>
        </div>

        <div className="about__content">
          <div className="about__text reveal">
            <p>
              Sinh viên năm cuối ngành Kỹ thuật Phần mềm tại HUTECH. Định hướng
              chuyên sâu về MERN Stack kết hợp AI Workflow trong toàn bộ quy trình
              phát triển — giúp rút ngắn thời gian bàn giao và tối ưu hóa hiệu năng sản
              phẩm. Sẵn sàng đồng hành cùng khách hàng trong các dự án Web &
              App Freelance.
            </p>
            <p>
              Ở phía frontend, tôi làm việc với React, TypeScript và các framework
              hiện đại để tạo giao diện nhanh, dễ bảo trì. Ở phía backend, tôi thiết kế
              API, mô hình dữ liệu và hệ thống chịu tải với Node.js, MongoDB, Redis và
              Docker.
            </p>
            <p>
              Điều tôi quan tâm nhất không phải là công nghệ mới nhất, mà là kiến trúc
              rõ ràng, code dễ đọc và sản phẩm thực sự giải quyết vấn đề cho người
              dùng.
            </p>
          </div>

          <div className="about__images reveal">
            <div className="about__image-wrapper">
              <img src={desk} alt="Góc làm việc và phát triển sản phẩm" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
