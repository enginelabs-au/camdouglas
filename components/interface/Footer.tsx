"use client";
import { useExperience } from "@/components/experience/ExperienceContext";
import { socialLinks } from "@/config/site";
import { BrandIcon } from "@/components/interface/BrandIcon";

export function Footer() {
  const here = useExperience().destination === "byob";
  return (
    <footer className="site-footer">
      <nav aria-label="Elsewhere">
        <ul>
          <li>
            <a href={here ? "/" : "/byob"} aria-label={here ? "Back to home" : "BYOB · Free AI assistant"}>
              <svg style={{ fill: "none" }} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d={here ? "M3 10L12 3l9 7v11h-6v-7H9v7H3Z" : "M3 8h18v5H3zM5 13v8h14v-8M12 8v13M12 8C2 9 5 0 9 4l3 4c10 1 7-8 3-4Z"} />
              </svg>
              <span>{here ? "Home" : "BYOB"}</span>
            </a>
          </li>
          {socialLinks.map((link) => (
            <li key={link.id}>
              <a href={here && link.id === "github" ? "https://github.com/enginelabs-au/byob" : link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
                <BrandIcon id={link.id} />
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
