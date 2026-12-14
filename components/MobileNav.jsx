"use client";

import { useState } from "react";
import Link from "next/link";

export default function MobileNav({ sections }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="mobile-nav-button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        <span className="mobile-nav-icon" />
      </button>
      {open && (
        <nav className="mobile-nav" aria-label="Sections">
          {sections.map((s) => (
            <Link key={s.id} href={"#" + s.id} onClick={() => setOpen(false)}>
              {s.title}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
