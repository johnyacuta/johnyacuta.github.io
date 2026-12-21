import BeerCard from '../../../components/cards/beer-card';
import HomebrewingContent, { title } from './homebrewing.mdx';
import { beers } from './homebrewing.js';

export function HomebrewingPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <HomebrewingContent />
        <div className="homebrew-beer-grid">
          {beers.map(({ name, image, description, abv }) => (
            <BeerCard
              key={name}
              name={name}
              image={image}
              description={description}
              abv={abv}
            />
          ))}
        </div>
      </div>
    </>
  );
}
