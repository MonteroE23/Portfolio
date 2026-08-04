import React from "react";

export default function ProjectCard({ title, tag, desc, stack, kind }) {
  return (
    <div className="card">
      <div className="card__head">
        <h3 className="card__title">{title}</h3>
        <span className="mono card__tag">{tag}</span>
      </div>
      <p className="card__desc">{desc}</p>
      <div className="card__stack">
        {stack.map((tech) => (
          <span key={tech} className="mono card__stack-item">
            {tech}
          </span>
        ))}
      </div>
      <span className="card__kind">{kind}</span>
    </div>
  );
}
