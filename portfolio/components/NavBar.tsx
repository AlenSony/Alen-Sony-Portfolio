"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const links = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["tech-stack", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function NavBar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function update() {
      setRaised(window.scrollY > 32);
      const last = sections.filter(node => node.getBoundingClientRect().top <= 130).pop();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "contact" : last?.id || "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="masthead" data-raised={raised || open}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <div className="wrap navbar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <Image src="/cat.svg" alt="" width={42} height={36} />Alen Sony
        </a>
        <button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="navigation" ref={toggle} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d={open ? "M4 6l2-2 6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6z" : "M2 4h20v3H2zm0 7h20v3H2zm0 7h20v3H2z"}/>
          </svg>
        </button>
        <nav id="navigation" aria-label="Main" data-open={open}>
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {id === "contact" && <svg aria-hidden="true" viewBox="0 0 20 16" width="19" fill="currentColor">
                <path fillRule="evenodd" d="M0 1h20v14H0zM2 3h16v10H2z"/>
                <path d="M2 3h3v2H2zm3 2h3v2H5zm3 2h4v2H8zm4-2h3v2h-3zm3-2h3v2h-3z"/>
              </svg>}
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
