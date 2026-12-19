"use client";

import Image from "next/image";
import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdMail } from "react-icons/md";

export default function HomeSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="home" className="hero" data-paused={paused} aria-labelledby="name">
      <div className="landscape" aria-hidden="true">
        <Image src="/lakeside.png" alt="" fill sizes="100vw" preload />
        <div className="sky">
          {Array.from({ length: 29 }, (_, i) => (
            <i key={i} style={{ left: (i * 37 % 98) + "%", top: (i * 23 % 29 + 5) + "%",
              animationDelay: -(i % 7) * .74 + "s" }} />
          ))}
          <span className="meteor" />
        </div>
        <div className="fireflies">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ left: (i * 43 % 99) + "%", bottom: (i * 7 % 18 + 4) + "%",
              animationDelay: -i * 1.34 + "s" }} />
          ))}
        </div>
      </div>
      <div className="wrap intro">
        <p className="status"><span />Available for work</p>
        <h1 id="name">Alen Sony</h1>
        <p className="role">Full-Stack Developer<span aria-hidden="true">_</span></p>
        <p className="summary">I build real-time web apps, local AI tools, and multi-agent systems.</p>
        <a href="#projects" className="action">
          View projects
          <svg viewBox="0 0 20 16" width="20" aria-hidden="true" fill="currentColor">
            <path d="M0 7h14V5h-2V3h-2V1h4v2h2v2h2v2h2v3h-2v2h-2v2h-2v2h-4v-2h2v-2h2v-2H0z"/>
          </svg>
        </a>
      </div>
      <div className="wrap hero-foot">
        <div className="social">
          <a href="https://github.com/AlenSony" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/alen-sony-71438732b/" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="mailto:alensonythottathil2005@gmail.com" aria-label="Email"><MdMail /></a>
        </div>
        <a className="scroll" href="#projects" aria-label="Scroll to projects">
          <svg viewBox="0 0 24 23" width="24" fill="currentColor" aria-hidden="true">
            <path id="chevron" d="M0 0h4v3h4v3h8V3h4V0h4v4h-4v3h-4v3H8V7H4V4H0z"/>
            <use href="#chevron" y="11"/>
          </svg>
        </a>
        <button type="button" className="motion-switch" onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play landscape animation" : "Pause landscape animation"}>
          <svg viewBox="0 0 16 16" width="15" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3 1h3v2h3v2h3v2h3v2h-3v2H9v2H6v2H3z" : "M2 1h4v14H2zM10 1h4v14h-4z"}/>
          </svg>
        </button>
      </div>
    </section>
  );
}
