import React, { useContext } from "react";
import { UserContext } from "../context/UserContex";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { state, dispatch } = useContext(UserContext);
  const navigate =useNavigate()

  const removeFavorite = (id) => {
    dispatch({ type: "REMOVE_FAVORITE", payload: id });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <a onClick={()=>navigate('/')} className="navbar-brand" >
        <img style={{width:"120px"}} src="https://pngimg.com/d/star_wars_logo_PNG7.png" alt="" />
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNavDropdown">
        <ul className="navbar-nav ms-auto">

          

          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              ⭐ Favorites ({state.favorites.length})
            </a>

            <ul className="dropdown-menu dropdown-menu-end">
              {state.favorites.length === 0 && (
                <li key="no-favorites" className="dropdown-item text-muted">
                  No favorites yet
                </li>
              )}
              {state.favorites.map(fav => (
                <li
                  key={`${fav.type}-${fav.id}`}
                  className="dropdown-item d-flex justify-content-between align-items-center"
                >
                  <span>{fav.name} ({fav.type})</span>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFavorite({ id: fav.id, type: fav.type })}
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
          </li>

        </ul>
      </div>
    </nav>
  );
}
