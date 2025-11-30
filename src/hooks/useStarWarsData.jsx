import { useContext, useEffect } from 'react';
import { UserContext } from '../context/UserContex';

export const useStarWarsData = (url) => {
  const { state, dispatch } = useContext(UserContext);


  const getPlanets = async () => {
    try {
      const res = await fetch(`${url}/planets`);
      const data = await res.json();
      dispatch({ type: "LOAD_PLANETS", payload: data.results });
    } catch (err) {
      console.error(err);
    }
  };

  const getPeople = async () => {
    try {
      const res = await fetch(`${url}/people`);
      const data = await res.json();
      dispatch({ type: "LOAD_DATA", payload: data.results });
    } catch (err) {
      console.error(err);
    }
  };

  const getVehicles = async () => {
    try {
      const res = await fetch(`${url}/vehicles`);
      const data = await res.json();
      dispatch({ type: "LOAD_VEHICLES", payload: data.results });
    } catch (err) {
      console.error(err);
    }
  };


  const getPersonById = async (id) => {
    try {
      const res = await fetch(`${url}/people/${id}`);
      const data = await res.json();

      const homeworldRes = await fetch(data.result.properties.homeworld);
      const homeworldData = await homeworldRes.json();

      const personWithHomeworld = {
        ...data.result.properties,
        homeworld: {
          name: homeworldData.result.properties.name,
          url: data.result.properties.homeworld,
        },
      };

      dispatch({ type: "LOAD_PERSON", payload: personWithHomeworld });
    } catch (err) {
      console.error(err);
    }
  };

  const getPlanetById = async (id) => {
    try {
      const res = await fetch(`${url}/planets/${id}`);
      const data = await res.json();
      dispatch({ type: "LOAD_BY_PLANETS", payload: data.result.properties });
    } catch (err) {
      console.error(err);
    }
  };

  const getVehicleById = async (id) => {
    try {
      const res = await fetch(`${url}/vehicles/${id}`);
      const data = await res.json();
      dispatch({ type: "LOAD_BY_VEHICLES", payload: data.result.properties });
    } catch (err) {
      console.error(err);
    }
  };


  const clearPerson = () => dispatch({ type: "CLEAR_PERSON" });
  const clearPlanet = () => dispatch({ type: "CLEAR_PLANET" });
  const clearVehicles = () => dispatch({ type: "CLEAR_VEHICLES" });


  const addFavorite = (item) => {
    dispatch({ type: "ADD_FAVORITE", payload: item });
  };

  const removeFavorite = (id) => {
    dispatch({ type: "REMOVE_FAVORITE", payload: id });
  };


  useEffect(() => {
    getPlanets();
    getVehicles();
    getPeople();
  }, []);

  return {
    state,
    clearPerson,
    clearPlanet,
    clearVehicles,
    getPersonById,
    getVehicleById,
    getPlanetById,
    addFavorite,
    removeFavorite
  };
};
