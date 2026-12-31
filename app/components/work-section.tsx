import type { ReactNode } from "react";
import type { Project } from "../data/portfolio";
import { OfflineDemo } from "./demos/offline-demo";
import { PaymentDemo } from "./demos/payment-demo";
import { ShowfileDemo } from "./demos/showfile-demo";

// Off for now: the demo screens don't match the real apps. Set to true to
// bring them back in place of the results list.
const SHOW_DEMOS: boolean = false;

const demos: Record<string, { hint: string; screen: ReactNode }> = {
  Peddlr: {
    hint: "Try it: record sales offline, then turn the internet on.",
    screen: (
      <div className="phone">
        <OfflineDemo />
      </div>
    ),
  },
  "Peddlr Lite": {
    hint: "Try it: tap pay as fast as you can. Only one payment goes out.",
    screen: (
      <div className="phone">
        <PaymentDemo />
      </div>
    ),
  },
  "SEPIA Client": {
    hint: "Try it: save a setup, change the routing, then bring it back.",
    screen: (
      <div className="window">
        <div aria-hidden="true" className="window-bar">
          <i />
          <i />
          <i />
        </div>
        <ShowfileDemo />
      </div>
    ),
  },
};

export function WorkSection({ projects }: { projects: Project[] }) {
  return (
    <section aria-labelledby="work-title" className="shell section" id="work">
      <div className="section-heading">
        <h2 id="work-title">
          Made for the <span>real world.</span>
        </h2>
        <p>Products I’ve helped build, and the difference I made in each.</p>
      </div>
      <div className="projects">
        {projects.map((project, index) => {
          const demo = SHOW_DEMOS ? demos[project.name] : undefined;

          return (
            <article
              className={`project${index % 2 === 0 ? " flip" : ""}`}
              key={project.number}
            >
              <div className="project-copy">
                <p className="project-type">{project.type}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <ul aria-label="Built with" className="tags">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {project.url && (
                  <a
                    className="text-link"
                    href={project.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {project.url.includes("apps.apple.com")
                      ? `${project.name} on the App Store`
                      : `Visit ${project.name}`}
                  </a>
                )}
              </div>
              {demo ? (
                <div className="project-demo">
                  {demo.screen}
                  <p>{demo.hint}</p>
                </div>
              ) : project.highlights.length > 0 ? (
                <ul
                  aria-label={`What I did on ${project.name}`}
                  className="results"
                >
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
