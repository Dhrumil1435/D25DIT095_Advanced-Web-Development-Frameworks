import React from "react";

function Skills({ skillList = ["Java", "React", "Spring Boot", "MongoDB"] }) {
  return (
    <section className="section">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skillList.map((skill) => (
          <li className="skill-tag" key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;