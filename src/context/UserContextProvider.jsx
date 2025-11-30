import React, { useReducer } from 'react';
import { UserContext } from './UserContex';

export default function UserContextProvider({ children }) {
  const initialState = {
    peoples: [],
    selectedPerson: null,
    planets: [],
    selectedPlanets: null,
    vehicles: [],
    selectedVehicles: null,
    favorites: []
  };

  function userReducer(state, action) {
    switch (action.type) {

      case "LOAD_DATA":
        return { ...state, peoples: action.payload };

      case "LOAD_PERSON":
        return { ...state, selectedPerson: action.payload };

      case "CLEAR_PERSON":
        return { ...state, selectedPerson: null };

      case "LOAD_PLANETS":
        return { ...state, planets: action.payload };

      case "LOAD_BY_PLANETS":
        return { ...state, selectedPlanets: action.payload };

      case "CLEAR_PLANET":
        return { ...state, selectedPlanets: null };

      case "LOAD_VEHICLES":
        return { ...state, vehicles: action.payload };

      case "LOAD_BY_VEHICLES":
        return { ...state, selectedVehicles: action.payload };

      case "CLEAR_VEHICLES":
        return { ...state, selectedVehicles: null };

      case "ADD_FAVORITE": {
        const fav = action.payload;
        if (state.favorites.some(f => f.id === fav.id && f.type === fav.type)) {
          return state;
        }
        return { ...state, favorites: [...state.favorites, fav] };
      }

      case "REMOVE_FAVORITE":
        return {
          ...state,
          favorites: state.favorites.filter(
            f => !(f.id === action.payload.id && f.type === action.payload.type)
          )
        };


      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(userReducer, initialState);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}
