import React from 'react';

export function PersonDetails({ person, onClose }) {
  if (!person) return null;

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
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        }}
      >
        {/* Close Button */}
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
          <h2 className="card-title mb-3">{person.name}</h2>
          <img
            src={`src/assets/img/${person.name}.jpeg`}
            alt={person.name}
            className="card-img-top"
            style={{ maxHeight: '300px', objectFit: 'cover', marginBottom: '1rem', borderRadius: '8px' }}
          />
          <ul className="list-group list-group-flush text-start">
            <li className="list-group-item">
              <strong>Height:</strong> {person.height}
            </li>
            <li className="list-group-item">
              <strong>Birth Year:</strong> {person.birth_year}
            </li>
            <li className="list-group-item">
              <strong>Mass:</strong> {person.mass}
            </li>
            <li className="list-group-item">
              <strong>Homeworld:</strong> {person.homeworld.name}
            </li>
            <li className="list-group-item">
              <strong>Hair Color:</strong> {person.hair_color}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
