import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { LocationService } from '../services/LocationService';
import { LocationData, Coordinates } from '../types/location';
import { DEFAULT_COORDINATES, DEFAULT_DELTA, COLORS } from '../constants';

interface MapComponentProps {
  onLocationSelect?: (coordinates: Coordinates) => void;
  showUserLocation?: boolean;
  region?: Region;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  onLocationSelect,
  showUserLocation = true,
  region,
}) => {
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [simulatedLocation, setSimulatedLocation] = useState<Coordinates | null>(null);
  const [mapRegion, setMapRegion] = useState<Region>({
    ...DEFAULT_COORDINATES,
    ...DEFAULT_DELTA,
  });

  const locationService = LocationService.getInstance();

  useEffect(() => {
    initializeLocation();
  }, []);

  useEffect(() => {
    if (region) {
      setMapRegion(region);
    }
  }, [region]);

  const initializeLocation = async () => {
    const hasPermission = await locationService.requestPermissions();
    if (!hasPermission) {
      console.log('⚠️ Location permission denied, but simulation will still work');
      // Não bloqueia o app, apenas não mostra localização real
      return;
    }

    const location = await locationService.getCurrentLocation();
    if (location) {
      setCurrentLocation(location);
      setMapRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        ...DEFAULT_DELTA,
      });
    }
  };

  const handleMapPress = (event: any) => {
    const { coordinate } = event.nativeEvent;
    const newLocation: Coordinates = {
      latitude: coordinate.latitude,
      longitude: coordinate.longitude,
    };

    setSimulatedLocation(newLocation);
    locationService.setSimulatedLocation(newLocation);

    if (onLocationSelect) {
      onLocationSelect(newLocation);
    }
  };

  const getUserLocationMarker = () => {
    if (!showUserLocation || !currentLocation) return null;

    return (
      <Marker
        coordinate={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
        }}
        title="Sua Localização Atual"
        description="Localização real do GPS"
        pinColor={COLORS.primary}
      />
    );
  };

  const getSimulatedLocationMarker = () => {
    if (!simulatedLocation) return null;

    return (
      <Marker
        coordinate={simulatedLocation}
        title="Localização Simulada"
        description="Posição GPS simulada"
        pinColor={COLORS.success}
      />
    );
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={mapRegion}
        onRegionChangeComplete={setMapRegion}
        onPress={handleMapPress}
        showsUserLocation={false} // Vamos usar nosso próprio marker
        showsMyLocationButton={false}
        mapType="standard"
      >
        {getUserLocationMarker()}
        {getSimulatedLocationMarker()}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
