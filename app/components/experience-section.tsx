import type { Experience, ExperiencePosition } from "../data/portfolio";

interface Workplace {
  key: string;
  name: string;
  address: string | null;
  via: string | null;
  positions: ExperiencePosition[];
}

/** Client work reads as its own workplace, with the employer credited. */
export function toWorkplaces(experience: Experience[]): Workplace[] {
  return experience.flatMap((item) => [
    ...item.clients.map((client) => ({
      key: `client-${item.companyId}-${client.id}`,
      name: client.name,
      address: client.address,
      via: item.company,
      positions: client.positions,
    })),
    ...(item.positions.length > 0
      ? [
          {
            key: `company-${item.companyId}`,
            name: item.company,
            address: item.companyAddress,
            via: null,
            positions: item.positions,
          },
        ]
      : []),
  ]);
}

export function ExperienceSection({
  experience,
}: {
  experience: Experience[];
}) {
  return (
    <section
      aria-labelledby="experience-title"
      className="shell section split"
      id="experience"
    >
      <div className="split-heading">
        <h2 id="experience-title">
          Growing with <span>every release.</span>
        </h2>
        <p>
          More than 5 years of building, learning, and helping teams ship
          software they can stand behind.
        </p>
      </div>
      <div className="timeline">
        {toWorkplaces(experience).map((workplace) => (
          <article className="workplace" key={workplace.key}>
            <header>
              <h3>{workplace.name}</h3>
              <p>
                {[
                  workplace.address,
                  workplace.via && `through ${workplace.via}`,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </header>
            <ol>
              {workplace.positions.map((position) => (
                <li
                  className="position"
                  key={`${position.id}-${position.period}`}
                >
                  <p className="position-period">{position.period}</p>
                  <h4>{position.role}</h4>
                  <p className="position-summary">{position.detail}</p>
                  <ul className="bullets">
                    {position.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
