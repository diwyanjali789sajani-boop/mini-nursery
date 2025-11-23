import type { Plant } from '../types';

interface PlantCardProps {
  plant: Plant;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  // Function to render light level icons (just filled circles)
  const renderLightIcons = (light: string) => {
    switch (light) {
      case 'Low':
        return '●'; // 1 circle
      case 'Medium':
        return '● ●'; // 2 circles  
      case 'Bright':
        return '● ● ●'; // 3 circles
      default:
        return '●';
    }
  };

  // Function to render water level icons (just filled circles)
  const renderWaterIcons = (water: string) => {
    switch (water) {
      case 'Low':
        return '●'; // 1 circle
      case 'Moderate':
        return '● ● ●'; // 3 circles
      case 'Frequent':
        return '● ● ● ●'; // 4 circles
      default:
        return '●';
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">
          {plant.name}
          {plant.scientific && (
            <small className="text-muted"> ({plant.scientific})</small>
          )}
        </h5>

        <p className="card-text">{plant.description}</p>

        <div className="mb-3">
          <span className={`badge bg-${plant.difficulty === 'Easy' ? 'success' : plant.difficulty === 'Medium' ? 'warning' : 'danger'} me-2`}>
            {plant.difficulty}
          </span>
          {plant.rarity && (
            <span className={`badge bg-${plant.rarity === 'Rare' ? 'danger' : plant.rarity === 'Uncommon' ? 'warning' : 'secondary'}`}>
              {plant.rarity}
            </span>
          )}
        </div>

        <div className="mb-2">
          <strong>Light: </strong>
          {renderLightIcons(plant.light)}
          <small className="text-muted"> ({plant.light})</small>
        </div>

        <div className="mb-3">
          <strong>Water: </strong>
          {renderWaterIcons(plant.water)}
          <small className="text-muted"> ({plant.water})</small>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" disabled>View</button>
          <button className="btn btn-primary" disabled>Buy</button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;