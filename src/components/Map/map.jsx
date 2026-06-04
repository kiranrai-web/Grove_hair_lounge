// src/Map.jsx
import React from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const Map = () => {
  // Coordinates for the center of the map
  const center = {
    lat: 27.766,  // Latitude (San Francisco)
    lng: 85.353, // Longitude (San Francisco)
  };

  // Map container style (You can adjust the width and height)
  const mapContainerStyle = {
    width: '95%',
    height: '400px',
  };

  return (
    <LoadScript googleMapsApiKey="AIzaSyDCHdsNuzBHpdC04uINpcTgDQSm0TpnJOY">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={15}
      >
        {/* Optional: Add a Marker on the map */}
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
};

export default Map;
