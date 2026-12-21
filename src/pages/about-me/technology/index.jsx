import TechnologyHighlightCard from '../../../components/cards/technology-highlight-card';
import TechnologyContent, {
  intro,
  title,
} from './technology.mdx';
import { technologyGroups } from './technology.js';

export function TechnologyPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <p>{intro}</p>
        <section
          className="technology-highlights"
          aria-labelledby="technology-highlights-heading"
        >
          <h2 id="technology-highlights-heading">
            Technologies I work with most
          </h2>
          <div className="technology-highlight-grid">
            {technologyGroups.map(({ name, technologies }) => (
              <TechnologyHighlightCard
                key={name}
                name={name}
                technologies={technologies}
              />
            ))}
          </div>
        </section>
        <TechnologyContent />
      </div>
    </>
  );
}
