import type { Metadata } from "next";
import Link from "next/link";
import { toWorkplaces } from "../components/experience-section";
import { PrintButton } from "../components/print-button";
import { profile, skills } from "../data/portfolio";
import { getPortfolioContent } from "../data/portfolio-repository";

const title = "Résumé | Nelson Bathan Jr.";
const description = "Résumé of Nelson Bathan Jr., Senior Software Engineer.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "profile",
    url: "/resume",
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: "/opengraph-image",
  },
};

function shortUrl(url: string) {
  return url.replace(/^https:\/\/(www\.)?/, "");
}

export default async function ResumePage() {
  const { projects, experiences } = await getPortfolioContent();
  const linkedProjects = projects.filter((project) => project.url);

  return (
    <div className="resume-page">
      <nav aria-label="Résumé actions" className="resume-toolbar">
        <Link className="text-link" href="/">
          Back to portfolio
        </Link>
        <PrintButton />
      </nav>
      <main className="resume">
        <header>
          <h1>{profile.name}</h1>
          <p>
            <strong>{profile.role}</strong>
          </p>
          <p>
            {profile.location} (open to remote) |{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> |{" "}
            <a href={profile.linkedIn}>{shortUrl(profile.linkedIn)}</a>
            {profile.gitHub && (
              <>
                {" "}
                | <a href={profile.gitHub}>{shortUrl(profile.gitHub)}</a>
              </>
            )}
          </p>
        </header>

        <h2>Summary</h2>
        <p>{profile.summary}</p>

        <h2>Skills</h2>
        <ul>
          {skills.map((group) => (
            <li key={group.title}>
              <strong>{group.title}:</strong> {group.items.join(", ")}
            </li>
          ))}
        </ul>

        <h2>Experience</h2>
        {toWorkplaces(experiences).map((workplace) => (
          <section key={workplace.key}>
            <h3>
              {workplace.name}
              {workplace.address && `, ${workplace.address}`}
            </h3>
            {workplace.via && <p>Through {workplace.via}</p>}
            {workplace.positions.map((position) => (
              <div key={`${position.id}-${position.period}`}>
                <h4>
                  {position.role} | {position.period}
                </h4>
                <ul>
                  {position.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}

        <h2>Education and languages</h2>
        <p>
          <strong>{profile.education.degree}</strong>,{" "}
          {profile.education.school} | {profile.education.period}
        </p>
        <p>{profile.languages.join(", ")}</p>

        <h2>Projects</h2>
        <ul>
          {linkedProjects.map((project) => (
            <li key={project.name}>
              <strong>{project.name}:</strong>{" "}
              <a href={project.url ?? undefined}>
                {shortUrl(project.url ?? "")}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
