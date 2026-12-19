"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    index: "01",
    company: "Platano Learn",
    role: "Full-Stack Developer Intern",
    period: "Dec 2025 — Present",
    description:
      "Reduced unnecessary React renders and simplified how the frontend retrieves data from Supabase.",
    location: "Remote",
    current: true,
    skills: ["React", "Supabase", "TypeScript", "API Optimization"],
  },
  {
    index: "02",
    company: "FOCES",
    role: "Project Intern",
    period: "Aug 2025 — Dec 2025",
    description:
      "Built the backend for PharmaNear and connected map-based routing to Express and MongoDB.",
    location: "Chengannur",
    current: false,
    skills: ["Express.js", "MongoDB", "Spatial Routing", "REST APIs"],
  },
  {
    index: "03",
    company: "Prodigy InfoTech",
    role: "Web Development Intern",
    period: "Aug 2025 — Sep 2025",
    description:
      "Worked on Node.js services and REST APIs for web applications.",
    location: "Remote",
    current: false,
    skills: ["Node.js", "Backend Architecture", "RESTful Services"],
  },
  {
    index: "04",
    company: "Cognifyz Technologies",
    role: "Web Development Intern",
    period: "Jun 2025 — Jul 2025",
    description:
      "Optimized backend logic and user interfaces during daily feature sprints.",
    location: "Remote",
    current: false,
    skills: ["Full-Stack", "UI Optimization", "Agile Sprints"],
  },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 35%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });


  return (
    <section id="experience" className="chapter">
      <div className="wrap split">
        <header className="chapter-title">
          <h2>Experience</h2>
          <p className="label">04 internships · 2025–2026</p>
        </header>
        <div ref={containerRef} className="timeline">
          <motion.div className="progress" style={{ scaleY }} />
          {experiences.map(exp => (
            <article key={exp.company} data-current={exp.current}>
              <p className="label">{exp.period} · {exp.location}</p>
              <h3>{exp.company}</h3>
              <strong>{exp.role}</strong>
              <p>{exp.description}</p>
              <ul className="tags">{exp.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
