import { testimonials } from "../data/portfolio";

export function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section
      aria-labelledby="testimonials-title"
      className="shell section"
      id="testimonials"
    >
      <div className="section-heading">
        <h2 id="testimonials-title">
          Good to <span>work with.</span>
        </h2>
        <p>From people I’ve built software with.</p>
      </div>
      <div className="testimonials">
        {testimonials.map((item) => (
          <figure key={item.quote}>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              <strong>
                {item.url ? (
                  <a href={item.url} rel="noreferrer" target="_blank">
                    {item.name}
                  </a>
                ) : (
                  item.name
                )}
              </strong>
              <span>{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
