import * as Location from 'expo-location';
import { LocationData, Coordinates } from '../types/location';

export class LocationService {
  private static instance: LocationService;
  private currentLocation: LocationData | null = null;
  private isSimulating = false;
  private simulatedLocation: Coordinates | null = null;

  static getInstance(): LocationService {
    if (!LocationService.instance) {
      LocationService.instance = new LocationService();
    }
    return LocationService.instance;
  }

  async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      return false;
    }
  }

  async getCurrentLocation(): Promise<LocationData | null> {
    try {
      if (this.isSimulating && this.simulatedLocation) {
        const simulatedData = {
          ...this.simulatedLocation,
          accuracy: 5,
          timestamp: Date.now(),
        };
        console.log('🟢 Returning simulated location:', simulatedData);
        return simulatedData;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      this.currentLocation = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy || undefined,
        altitude: location.coords.altitude || undefined,
        heading: location.coords.heading || undefined,
        speed: location.coords.speed || undefined,
        timestamp: location.timestamp,
      };

      return this.currentLocation;
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  }

  setSimulatedLocation(coordinates: Coordinates) {
    this.simulatedLocation = coordinates;
    this.isSimulating = true;
    console.log('🎯 GPS simulation started:', coordinates);
    console.log('📍 Simulated location set to:', this.simulatedLocation);
  }

  stopSimulation() {
    this.isSimulating = false;
    this.simulatedLocation = null;
    console.log('GPS simulation stopped');
  }

  getIsSimulating(): boolean {
    return this.isSimulating;
  }

  getSimulatedLocation(): Coordinates | null {
    return this.simulatedLocation;
  }
}
