import './destination-card.css';

function DestinationCard({ destination, image, visited, description, recommendations }) {
  return (
    <article className="destination-card">
      <img className="destination-card-image" src={image} alt={destination} />
      <div className="destination-card-body">
        <h2>{destination}</h2>
        <p className="destination-card-visited">
          <strong>Visited:</strong> {visited}
        </p>
        <p>{description}</p>
        <div className="destination-card-recommendations">
          {recommendations.map(({ category, items }) => (
            <section className="destination-card-recommendation" key={category}>
              <h3>{category}</h3>
              <ul>
                {items.map(({ name, url, description: details }) => (
                  <li key={name}>
                    <a href={url}>{name}</a>
                    {details && <p>{details}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
