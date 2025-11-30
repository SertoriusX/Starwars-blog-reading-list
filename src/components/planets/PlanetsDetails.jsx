import React from 'react';

export function PlanetDetails({ planet, onClose }) {
  if (!planet) return null;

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
          <h2 className="card-title mb-3">{planet.name}</h2>
          <img
            src={`src/assets/img/${planet.name}.jpeg`}
            alt={planet.name}
            className="card-img-top"
            style={{ maxHeight: '300px', objectFit: 'cover', marginBottom: '1rem', borderRadius: '8px' }}
          />
          <ul className="list-group list-group-flush text-start">
            <li className="list-group-item">
              <strong>Climate:</strong> {planet.climate}
            </li>
            <li className="list-group-item">
              <strong>Terrain:</strong> {planet.terrain}
            </li>
            <li className="list-group-item">
              <strong>Population:</strong> {planet.population}
            </li>
            <li className="list-group-item">
              <strong>Gravity:</strong> {planet.gravity}
            </li>
            <li className="list-group-item">
              <strong>Orbital Period:</strong> {planet.orbital_period}
            </li>
            <li className="list-group-item">
              <strong>Diameter:</strong> {planet.diameter}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
