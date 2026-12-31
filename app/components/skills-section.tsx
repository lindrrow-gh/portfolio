import { skills } from "../data/portfolio";

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-title"
      className="shell section"
      id="skills"
    >
      <div className="section-heading">
        <h2 id="skills-title">
          Everything it takes <span>to ship.</span>
        </h2>
        <p>Flutter and Dart first, plus the tools around them.</p>
      </div>
      <dl className="skills">
        {skills.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
