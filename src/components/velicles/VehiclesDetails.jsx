import React from 'react';

export function VehiclesDetails({ vehicles, onClose }) {
  if (!vehicles) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '1rem',
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: '400px',
          width: '100%',
          position: 'relative',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          backgroundColor: 'white',
          borderRadius: '8px',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            border: 'none',
            background: 'transparent',
            fontSize: '1.5rem',
            cursor: 'pointer',
            lineHeight: 1,
            color: '#333',
          }}
          aria-label="Close details"
        >
          &times;
        </button>

        <div className="card-body" style={{ textAlign: 'center' }}>
          <h2 className="card-title mb-3">{vehicles.name}</h2>

          <img
            src={`src/assets/img/${vehicles.name}.jpeg`}
            alt={vehicles.name}
            style={{
              maxHeight: '300px',
              objectFit: 'cover',
              marginBottom: '1rem',
              borderRadius: '8px',
              width: '100%',
            }}
          />

          <ul className="list-group list-group-flush text-start">
            <li className="list-group-item"><strong>Model:</strong> {vehicles.model}</li>
            <li className="list-group-item"><strong>Manufacturer:</strong> {vehicles.manufacturer}</li>
            <li className="list-group-item"><strong>Length:</strong> {vehicles.length}</li>
            <li className="list-group-item"><strong>Crew:</strong> {vehicles.crew}</li>
            <li className="list-group-item"><strong>Passengers:</strong> {vehicles.passengers}</li>
            <li className="list-group-item"><strong>Max Speed:</strong> {vehicles.max_atmosphering_speed}</li>
            <li className="list-group-item"><strong>Cargo Capacity:</strong> {vehicles.cargo_capacity}</li>
            <li className="list-group-item"><strong>Consumables:</strong> {vehicles.consumables}</li>
            <li className="list-group-item"><strong>Class:</strong> {vehicles.vehicle_class}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
