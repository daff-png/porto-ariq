"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const sections = [
  "About",
  "Experience",
  "Work",
  "Leadership",
  "Capabilities",
  "Contact",
];

export default function Navigation({ name }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src="/monogram.svg" width="32" height="32" alt="" />
          {name}
        </a>
        <button
          type="button"
          ref={toggle}
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {sections.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
