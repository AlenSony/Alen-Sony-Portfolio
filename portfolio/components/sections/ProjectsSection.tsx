"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./ProjectsSection.module.css";

const projects = [
  {
    name: "Financial Advisor",
    title: "AI-Based Personalized Financial Advisor",
    category: "Major project",
    description: "AI agents sort expenses and flag unusual spending. An investment simulator lets users explore how changes to their savings affect their goals.",
    tags: ["Flutter", "FastAPI", "LangGraph", "CrewAI"],
    art: "/projects/advisor.png",
    paper: "#d8d2e3",
    snapshots: [
      { src: "/finadv1.png", caption: "Income and spending dashboard" },
      { src: "/finadv2.png", caption: "Investment goal simulator" },
      { src: "/finadv3.png", caption: "Loan assessment" },
    ],
  },
  {
    name: "RailSeat",
    title: "RailSeat Booking System",
    category: "Full stack",
    description: "A railway booking system with real-time seat selection, Razorpay payments, and downloadable PDF tickets.",
    tags: ["React", "Express.js", "Razorpay", "PDFKit"],
    art: "/projects/railseat.png",
    paper: "#cedbe1",
    snapshots: [
      { src: "/train1.png", caption: "Booking homepage" },
      { src: "/train2.png", caption: "Unreserved ticket booking" },
      { src: "/train3.png", caption: "Train search" },
      { src: "/train4.png", caption: "Seat selection and booking summary" },
    ],
  },
  {
    name: "PharmaNear",
    title: "PharmaNear Tracker",
    category: "Full stack",
    description: "A real-time medicine locator that maps local stock availability and uses spatial routing to help people find nearby pharmacies.",
    tags: ["Node.js", "MongoDB", "Maps API", "WebSockets"],
    art: "/projects/pharma.png",
    paper: "#d2dbcc",
    snapshots: [],
  },
  {
    name: "Novara",
    title: "Novara E-Commerce",
    category: "Full stack",
    description: "An electronics shop with product search, shopping carts, and Razorpay checkout.",
    tags: ["React", "Express", "MongoDB", "Razorpay"],
    art: "/projects/novara.png",
    paper: "#d8cfc5",
    snapshots: [{ src: "/novara.png", caption: "Consumer tech storefront" }],
  },
  {
    name: "Platano Learn",
    title: "Platano Learn",
    category: "Internship",
    description: "A platform connecting students and startups. My internship work focused on React component performance and frontend data access with Supabase.",
    tags: ["React", "Supabase", "TypeScript"],
    art: "/projects/platano.png",
    paper: "#cfd8c7",
    snapshots: [{ src: "/platano.png", caption: "Platform landing page" }],
  },
];

type Project = (typeof projects)[number];

function ProjectPreview({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const { snapshots } = project;
  const snapshot = snapshots[index];

  function changeSnapshot(direction: number) {
    setIndex((current) => (current + direction + snapshots.length) % snapshots.length);
  }

  return (
    <article id="project-preview" aria-label={project.title} className={styles.preview}>
      {snapshot ? (
        <figure>
          <div className={styles.stage} style={{ backgroundColor: project.paper }}>
            <div className={styles.screen}>
              <Image
                key={snapshot.src}
                src={snapshot.src}
                alt={`${project.name} — ${snapshot.caption}`}
                fill
                sizes="(min-width: 1440px) 760px, (min-width: 800px) 54vw, 88vw"
                className={styles.snapshot}
              />
            </div>
          </div>
          <figcaption className={styles.caption}>
            <span aria-live="polite" aria-atomic="true">
              <span className={styles.counter}>{index + 1} / {snapshots.length}</span>
              {snapshot.caption}
            </span>
            {snapshots.length > 1 && (
              <div className={styles.controls}>
                <button type="button" aria-label="Previous snapshot" onClick={() => changeSnapshot(-1)}>
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next snapshot" onClick={() => changeSnapshot(1)}>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </figcaption>
        </figure>
      ) : (
        <div className={styles.brief} style={{ backgroundColor: project.paper }}>
          <Image src={project.art} width={360} height={192} alt="" />
          <p>Finding medicine nearby.</p>
        </div>
      )}
      <div className={styles.details}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="projects" aria-labelledby="projects-title" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="projects-title">Selected projects</h2>
          <span className={styles.meta}>2025 — 2026</span>
        </header>
        <div className={styles.gallery} style={{ "--projects": projects.length } as React.CSSProperties}>
          {projects.map((project, index) => (
            <Fragment key={project.name}>
              <button
                type="button"
                className={styles.selector}
                aria-pressed={selected === index}
                aria-controls="project-preview"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch" && window.matchMedia("(min-width: 800px)").matches) {
                    setSelected(index);
                  }
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setSelected(index);
                }}
                onClick={() => setSelected(index)}
              >
                <Image className={styles.thumbnail} src={project.art} alt="" width={94} height={50} />
                <span>
                  <span className={styles.meta}>{project.category}</span>
                  <span className={styles.name}>{project.name}</span>
                </span>
                <ArrowRight className={styles.indicator} size={20} aria-hidden="true" />
              </button>
              {selected === index && <ProjectPreview project={project} />}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
