import React, { useState, useEffect } from 'react';
import PlanetsCart from '../components/planets/PlanetsCart';
import PersonCart from '../components/person/PersonCart';
import { PersonDetails } from '../components/person/PersonDetails';
import { useStarWarsData } from '../hooks/useStarWarsData';
import { BaseUrl } from '../api/BaseUrl';
import VeliclesCard from '../components/velicles/VeliclesCard';
import { VehiclesDetails } from '../components/velicles/VehiclesDetails';
import { PlanetDetails } from '../components/planets/PlanetsDetails';

export default function Home() {
  const {
    state,
    getPersonById,
    getPlanetById,
    getVehicleById,
    clearPerson,
    clearPlanet,
    clearVehicles,
    addFavorite,
    removeFavorite
  } = useStarWarsData(BaseUrl);

  const [showPersonDetails, setShowPersonDetails] = useState(false);
  const [showPlanetDetails, setShowPlanetDetails] = useState(false);
  const [showVehicleDetails, setShowVehicleDetails] = useState(false);

  const handleSelectPerson = (uid) => {
    clearPlanet();
    clearVehicles();
    getPersonById(uid);
    setShowPersonDetails(true);
    setShowPlanetDetails(false);
    setShowVehicleDetails(false);
  };

  const handleSelectPlanet = (uid) => {
    clearPerson();
    clearVehicles();
    getPlanetById(uid);
    setShowPlanetDetails(true);
    setShowPersonDetails(false);
    setShowVehicleDetails(false);
  };

  const handleSelectVehicles = (uid) => {
    clearPerson();
    clearPlanet();
    getVehicleById(uid);
    setShowVehicleDetails(true);
    setShowPersonDetails(false);
    setShowPlanetDetails(false);
  };

  const closePersonDetails = () => {
    clearPerson();
    setShowPersonDetails(false);
  };
  const closePlanetDetails = () => {
    clearPlanet();
    setShowPlanetDetails(false);
  };
  const closeVehicleDetails = () => {
    clearVehicles();
    setShowVehicleDetails(false);
  };

  return (
    <div>
      <h1 className='text-center'>Person</h1>

      <PersonCart
        state={state}
        onSelect={handleSelectPerson}
        onFavorite={addFavorite}
        removeFavorite={removeFavorite}
      />
      {showPersonDetails && (
        <PersonDetails
          person={state.selectedPerson}
          onFavorite={addFavorite}
          removeFavorite={removeFavorite}
          onClose={closePersonDetails}
        />
      )}
      <h1 className='text-center'>Velicles</h1>

      <VeliclesCard
        state={state}
        onSelect={handleSelectVehicles}
        onFavorite={addFavorite}
        removeFavorite={removeFavorite}
      />
      {showVehicleDetails && (
        <VehiclesDetails
          vehicles={state.selectedVehicles}
          onFavorite={addFavorite}
          removeFavorite={removeFavorite}
          onClose={closeVehicleDetails}
        />
      )}
      <h1 className='text-center'>Planets</h1>

      <PlanetsCart
        state={state}
        onSelect={handleSelectPlanet}
        onFavorite={addFavorite}
        removeFavorite={removeFavorite}
      />
      {showPlanetDetails && (
        <PlanetDetails
          planet={state.selectedPlanets}
          onFavorite={addFavorite}
          removeFavorite={removeFavorite}
          onClose={closePlanetDetails}
        />
      )}
    </div>
  );
}
