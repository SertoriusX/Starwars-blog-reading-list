import React, { useRef } from 'react';
import "../NetflixSlider.css";

export default function PlanetsCart({ state, onSelect, onFavorite, removeFavorite }) {
  const sliderRef = useRef(null);

  if (!state.planets || state.planets.length === 0) {
    return <p>No planets found.</p>;
  }

  const scroll = (direction) => {
    const slider = sliderRef.current;
    const card = slider.querySelector(".planet-card");
    const cardWidth = card.clientWidth + 16;

    slider.scrollLeft += direction === "right"
      ? cardWidth * 3
      : -cardWidth * 3;
  };

  return (
    <div className="position-relative py-4">

      <button className="slider-btn left-btn" onClick={() => scroll("left")}>‹</button>

      <div className="netflix-slider d-flex overflow-auto" ref={sliderRef}>
        {state.planets.map(planet => {
          const isFavorite = state.favorites.some(fav => fav.id === planet.uid && fav.type === 'planet');
          return (
            <div
              key={planet.uid}
              className="card planet-card"
              style={{ flex: "0 0 18rem", cursor: "pointer" }}
              onClick={() => onSelect && onSelect(planet.uid)}
            >
 <img
                src={`src/assets/img/${planet.name}.jpeg`}
                alt={planet.name}
                className="card-img-top"
                style={{ height: "18rem", objectFit: "cover", width: "100%" }}
              />
              <div className="card-body">
                
                <h5 className="card-title">{planet.name}</h5>

                <button
                  className="btn btn-outline-danger btn-sm me-2"
                  onClick={e => {
                    e.stopPropagation();
                    onFavorite({ id: planet.uid, name: planet.name, type: 'planet' });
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
                      removeFavorite({ id: planet.uid, type: 'planet' });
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
