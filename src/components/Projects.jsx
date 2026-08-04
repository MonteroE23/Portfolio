import React from "react";
import Reveal from "./Reveal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { PROJECT_STACKS } from "../data/projects.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section">
      <Reveal>
        <p className="mono eyebrow">{t.projects.eyebrow}</p>
        <h2 className="section__title">{t.projects.title}</h2>
      </Reveal>

      <div className="projects-grid">
        {t.projects.items.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <ProjectCard {...project} stack={PROJECT_STACKS[i]} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
