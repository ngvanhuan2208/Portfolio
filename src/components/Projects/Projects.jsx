import { useEffect, useRef } from 'react';
import './Projects.css';

const projects = [
  {
    id: '01',
    title: 'E-Commerce Platform',
    category: 'Full-Stack Development',
    description: 'A modern e-commerce platform built with React and Node.js, featuring real-time inventory management and seamless payment integration.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: '#',
  },
  {
    id: '02',
    title: 'Dashboard Analytics',
    category: 'Frontend Development',
    description: 'Interactive analytics dashboard with real-time data visualization, custom charts, and comprehensive reporting tools.',
    tech: ['Next.js', 'D3.js', 'PostgreSQL', 'WebSocket'],
    link: '#',
  },
  {
    id: '03',
    title: 'Social Media App',
    category: 'Mobile Development',
    description: 'Cross-platform social media application with real-time messaging, content sharing, and community features.',
    tech: ['React Native', 'Firebase', 'Redux', 'GraphQL'],
    link: '#',
  },
  {
    id: '04',
    title: 'AI Content Generator',
    category: 'AI / Machine Learning',
    description: 'An intelligent content generation tool powered by machine learning models for automated copywriting and content strategy.',
    tech: ['Python', 'TensorFlow', 'FastAPI', 'React'],
    link: '#',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal');
    if (!elements) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="projects__inner">
        <div className="projects__header reveal">
          <span className="projects__label">02 — Projects</span>
          <h2>Selected<br />works</h2>
        </div>

        <div className="projects__list">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              className="projects__item reveal"
            >
              <div className="projects__item-header">
                <span className="projects__item-id">{project.id}</span>
                <span className="projects__item-category">{project.category}</span>
              </div>

              <div className="projects__item-content">
                <h3 className="projects__item-title">{project.title}</h3>
                <p className="projects__item-desc">{project.description}</p>
              </div>

              <div className="projects__item-footer">
                <div className="projects__item-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="projects__item-tag">{t}</span>
                  ))}
                </div>
                <span className="projects__item-arrow">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
