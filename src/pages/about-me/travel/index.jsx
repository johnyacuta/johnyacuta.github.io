import DestinationCard from '../../../components/cards/destination-card';
import TravelContent, { title } from './travel.mdx';
import { travelDestinations } from './travel.js';

const destinationGroups = travelDestinations.reduce(
  (groups, destination) => {
    const year =
      destination.yearVisited ?? destination.visited?.match(/\d{4}/)?.[0];
    const previousGroup = groups.at(-1);

    if (previousGroup?.year === year) {
      previousGroup.destinations.push(destination);
    } else {
      groups.push({ year, destinations: [destination] });
    }

    return groups;
  },
  []
);

const latestYear = destinationGroups.reduce(
  (latest, group) =>
    latest === undefined || Number(group.year) > Number(latest)
      ? group.year
      : latest,
  undefined
);

export function TravelPage() {
  return (
    <>
      <h1 className="page-heading">{title}</h1>
      <div className="about-page-content">
        <TravelContent />
        {destinationGroups.map((group) => (
          <details
            className="destination-year-group"
            key={group.year}
            aria-labelledby={`travel-year-${group.year}`}
            open={group.year === latestYear ? true : undefined}
          >
            <summary>
              <h2 id={`travel-year-${group.year}`}>{group.year}</h2>
            </summary>
            <div className="destination-card-grid">
              {group.destinations.map((destination) => (
                <DestinationCard
                  key={destination.destination}
                  {...destination}
                />
              ))}
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
