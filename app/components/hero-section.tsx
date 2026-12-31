import Link from "next/link";
import { profile } from "../data/portfolio";
import { PlatformStage } from "./platform-stage";

export function HeroSection() {
  const [first, second] = profile.headline;

  return (
    <section aria-labelledby="hero-title" className="shell hero">
      <div className="hero-copy">
        <p className="hero-name">
          <strong>{profile.name}</strong> {profile.role}
        </p>
        <h1 id="hero-title">
          <span className="rise">
            <span>{first}</span>
          </span>{" "}
          <span className="rise rise-second">
            <span>{second}</span>
          </span>
        </h1>
        <p className="hero-intro">{profile.introduction}</p>
        <div className="actions">
          <a className="button" href="#work">
            See my work
          </a>
          <Link className="button button-quiet" href="/resume">
            View résumé
          </Link>
        </div>
        <p className="availability">
          {profile.availability}, based in the {profile.location}
        </p>
      </div>
      <PlatformStage />
    </section>
  );
}
