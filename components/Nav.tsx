"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SoundToggle from "./SoundToggle";

const SECTIONS = [
  { label: "Overview", href: "/" },
  { label: "Results", href: "/results" },
  { label: "Videos", href: "/videos" },
];

export default function Nav() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const update = () => setLifted(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-[9500] ${lifted ? "site-header-lifted" : ""}`}>
      <nav aria-label="Main" className="site-nav">
        <a href="/" className="site-wordmark t-mono">Joseph The Great</a>
        <ul className="site-sections">
          {SECTIONS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="site-sound"><SoundToggle /></div>
      </nav>
    </header>
  );
}
