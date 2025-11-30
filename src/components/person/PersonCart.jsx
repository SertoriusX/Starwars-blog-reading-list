import React, { useRef } from 'react';
import "../NetflixSlider.css";

export default function PersonCart({ state, onSelect, onFavorite, removeFavorite }) {
  const sliderRef = useRef(null);

  if (!state.peoples || state.peoples.length === 0) {
    return <p>No people found.</p>;
  }

  const scroll = (direction) => {
    const slider = sliderRef.current;
    const card = slider.querySelector(".person-card");
    const cardWidth = card.clientWidth + 16;

    slider.scrollLeft += direction === "right"
      ? cardWidth * 3
      : -cardWidth * 3;
  };

  return (
    <div className="position-relative py-4">

      <button className="slider-btn left-btn" onClick={() => scroll("left")}>‹</button>

      <div className="netflix-slider d-flex overflow-auto" ref={sliderRef}>
        {state.peoples.map(person => {
          const isFavorite = state.favorites.some(fav => fav.id === person.uid && fav.type === 'person');

          return (
            <div
              key={person.uid}
              className="card person-card"
              style={{ flex: "0 0 18rem", cursor: "pointer" }}
              onClick={() => onSelect && onSelect(person.uid)}
            >
              <img
                src={`src/assets/img/${person.name}.jpeg`}
                alt={person.name}
                className="card-img-top"
                style={{ height: "18rem", objectFit: "cover", width: "100%" }}
              />

              <div className="card-body">
                <h5 className="card-title">{person.name}</h5>

                <button
                  className="btn btn-outline-danger btn-sm me-2"
                  onClick={e => {
                    e.stopPropagation();
                    onFavorite && onFavorite({ id: person.uid, name: person.name, type: 'person' });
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
                      removeFavorite({ id: person.uid, type: 'person' });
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
