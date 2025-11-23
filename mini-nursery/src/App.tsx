import { useState } from 'react';
import type { Plant } from './types';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';
import './App.css';

interface AppProps {
  plants: Plant[];
}

function App({ plants }: AppProps) {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  return (
    <div className="container-fluid mt-3">
      <h1 className="mb-4">Mini Indoor Plant Nursery</h1>
      
      <div className="mb-3">
        <input 
          type="text" 
          className="form-control" 
          placeholder="Search plants (UI-only)" 
          disabled 
        />
      </div>
      
      <div className="row">
        <div className="col-md-4">
          <PlantList 
            plants={plants} 
            selectedId={selectedPlant?.id} 
            onSelect={setSelectedPlant} 
          />
          <button className="btn btn-secondary mt-3 w-100" disabled>
            Reset Selection (UI-only)
          </button>
        </div>
        
        <div className="col-md-8">
          <div className="row">
            <div className="col-md-6">
              <h3>Add New Plant (UI-only)</h3>
              <PlantForm />
            </div>
            <div className="col-md-6">
              <h3>Featured Plant</h3>
              {selectedPlant ? (
                <PlantCard plant={selectedPlant} />
              ) : (
                <p>Select a plant to view details</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;