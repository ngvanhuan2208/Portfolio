import { useEffect, useRef } from 'react';
import './Experience.css';

const experiences = [
  {
    role: 'Freelance Full-Stack Developer',
    company: 'Dự án tự do / Freelance',
    period: '2024 — Hiện tại',
    description:
      'Trực tiếp tư vấn, thiết kế và phát triển các sản phẩm Web/App cho khách hàng. Ứng dụng workflow tích hợp AI để tối ưu tốc độ bàn giao, xây dựng hệ thống từ giao diện Front-end, kiến trúc Back-end cho đến triển khai hệ thống.',
  },
  {
    role: 'Full-Stack Developer (Academic & Personal Projects)',
    company: 'Đại học HUTECH / Projects',
    period: '2023 — Hiện tại',
    description:
      'Nghiên cứu và phát triển nhiều hệ thống thực tế như Website thương mại điện tử (MERN Stack), Hệ thống quản lý bida (Spring Boot, React), Cửa hàng Smart Home (Next.js, Docker) và giao diện dịch vụ thuê xe.',
  },
  {
    role: 'Gia sư Môn Khoa học Tự nhiên',
    company: 'Tự do / Kỹ năng mềm',
    period: '2023 — 2024',
    description:
      'Dạy kèm và diễn giải các kiến thức logic, khoa học phức tạp thành thông tin đơn giản, dễ hiểu. Trải nghiệm này giúp rèn luyện tư duy phân tích, kỹ năng truyền đạt và khả năng lắng nghe — lợi thế lớn khi trao đổi yêu cầu với khách hàng và giao tiếp với AI.',
  },
];

export default function Experience() {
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
    <section id="experience" className="experience" ref={sectionRef}>
      <div className="experience__inner">
        <div className="experience__header reveal">
          <span className="experience__label">03 — Kinh nghiệm</span>
          <h2>Hành trình nghề nghiệp</h2>
        </div>

        <div className="experience__list">
          {experiences.map((exp) => (
            <div key={exp.role} className="experience__item reveal">
              <div className="experience__item-left">
                <h3 className="experience__item-role">{exp.role}</h3>
                <span className="experience__item-company">{exp.company}</span>
              </div>
              <div className="experience__item-right">
                <span className="experience__item-period">{exp.period}</span>
                <p className="experience__item-desc">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
