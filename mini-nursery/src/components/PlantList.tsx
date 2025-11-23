import type { Plant } from '../types';

interface PlantListProps {
  plants: Plant[];
  selectedId?: number;
  onSelect: (plant: Plant) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
  return (
    <div className="list-group">
      {plants.map(plant => (
        <div
          key={plant.id}
          className={`list-group-item list-group-item-action ${selectedId === plant.id ? 'active' : ''}`}
          onClick={() => onSelect(plant)}
          style={{ cursor: 'pointer' }}
        >
          <div className="d-flex w-100 justify-content-between">
            <h5 className="mb-1">{plant.name}</h5>
            <small>
              <span className={`badge bg-${plant.rarity === 'Rare' ? 'danger' : plant.rarity === 'Uncommon' ? 'warning' : 'secondary'}`}>
                {plant.rarity}
              </span>
            </small>
          </div>
          <p className="mb-1"><small>{plant.scientific}</small></p>
          <small>
            Difficulty: 
            <span className={`badge bg-${plant.difficulty === 'Easy' ? 'success' : plant.difficulty === 'Medium' ? 'warning' : 'danger'} ms-1`}>
              {plant.difficulty}
            </span>
          </small>
        </div>
      ))}
    </div>
  );
};

export default PlantList;