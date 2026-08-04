import React from "react";

export default function SkillBadge({ name, icon: Icon }) {
  return (
    <div className="badge">
      <Icon size={17} color="#ff7a59" />
      <span>{name}</span>
    </div>
  );
}
