import React, { useRef } from 'react';
import "../NetflixSlider.css";

export default function VehiclesCard({ state, onSelect, onFavorite, removeFavorite }) {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    const slider = sliderRef.current;
    const card = slider.querySelector(".vehicle-card");

    if (!card) return;

    const cardWidth = card.clientWidth + 16;

    slider.scrollLeft += direction === "right"
      ? cardWidth * 3
      : -cardWidth * 3;
  };

  if (!state.vehicles || state.vehicles.length === 0) {
    return <p>No vehicles found.</p>;
  }

  return (
    <div className="position-relative py-4">
      <button className="slider-btn left-btn" onClick={() => scroll("left")}>‹</button>

      <div className="netflix-slider d-flex overflow-auto" ref={sliderRef}>
        {state.vehicles.map(vehicle => {
          const isFavorite = state.favorites.some(fav => fav.id === vehicle.uid && fav.type === 'vehicle');

          return (
            <div
              key={vehicle.uid}
              className="card vehicle-card"
              style={{ flex: "0 0 18rem", cursor: "pointer" }}
              onClick={() => onSelect(vehicle.uid)}
            >
             
              <div className="card-body">
                <img
                src={`src/assets/img/${vehicle.name}.jpeg`}
                alt={vehicle.name}
                className="card-img-top"
                style={{ height: "18rem", objectFit: "cover", width: "100%" }}
              />
                <h5 className="card-title">{vehicle.name}</h5>

                <button
                  className="btn btn-outline-danger btn-sm me-2"
                  onClick={e => {
                    e.stopPropagation();
                    onFavorite && onFavorite({ id: vehicle.uid, name: vehicle.name, type: 'vehicle' });
                  }}
                  disabled={isFavorite}
                >
                  {isFavorite ? "❤️ Favorited" : "❤️ Favorite"}
                </button>

                {isFavorite && removeFavorite && (
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={e => {
                      e.stopPropagation();
                      removeFavorite({ id: vehicle.uid, type: 'vehicle' });
                    }}
                  >
                    ❌ Remove
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button className="slider-btn right-btn" onClick={() => scroll("right")}>›</button>
    </div>
  );
}
