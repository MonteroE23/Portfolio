import React from "react";
import Reveal from "./Reveal.jsx";
import SkillBadge from "./SkillBadge.jsx";
import { SKILLS } from "../data/skills.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <Reveal>
        <p className="mono eyebrow">{t.about.eyebrow}</p>
        <h2 className="section__title">{t.about.title}</h2>
      </Reveal>

      <Reveal delay={100}>
        <p className="section__intro">{t.about.intro}</p>
      </Reveal>

      <div className="skills-grid">
        {SKILLS.map((skill, i) => (
          <Reveal key={skill.name} delay={i * 60}>
            <SkillBadge {...skill} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
