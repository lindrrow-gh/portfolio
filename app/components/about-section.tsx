import type { CSSProperties } from "react";
import { profile } from "../data/portfolio";

export function AboutSection() {
  const words = profile.statement.split(" ");

  return (
    <section aria-labelledby="about-title" className="section" id="about">
      <div className="shell">
        <h2 className="visually-hidden" id="about-title">
          About
        </h2>
        {/* Each word darkens in turn as the paragraph scrolls past. */}
        <p className="statement">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              style={{ "--at": index / words.length } as CSSProperties}
            >
              {word}{" "}
            </span>
          ))}
        </p>
        <div className="about-details">
          <div className="about-copy">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="about-facts">
            <div>
              <dt>Education</dt>
              <dd>
                {profile.education.degree}, {profile.education.school}
              </dd>
              <dd>{profile.education.period}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{profile.languages.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <div className="initiative">
          <p>{profile.initiative.introduction}</p>
          <dl>
            {profile.initiative.examples.map((example) => (
              <div key={example.title}>
                <dt>{example.title}</dt>
                <dd>{example.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl className="stats">
          <div>
            <dt>downloads of Peddlr, the app I helped build from the start</dt>
            <dd>1M+</dd>
          </div>
          <div>
            <dt>platforms shipped with Flutter</dt>
            <dd>5</dd>
          </div>
          <div>
            <dt>engineers led across two mobile teams</dt>
            <dd>8</dd>
          </div>
          <div>
            <dt>a year to release our apps, down from $12,000</dt>
            <dd>~$200</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
