import * as Location from 'expo-location';
import { LocationData, Coordinates } from '../types/location';

// Mock Location será implementado via app auxiliar por enquanto

// Interface para Mock Location Provider nativo
interface NativeMockLocationProvider {
  setSystemLocation(latitude: number, longitude: number): Promise<boolean>;
  stopSystemLocation(): Promise<void>;
  isRegisteredAsProvider(): Promise<boolean>;
  registerAsProvider(): Promise<boolean>;
}

export class EnhancedLocationService {
  private static instance: EnhancedLocationService;
  private currentLocation: LocationData | null = null;
  private isSimulating = false;
  private simulatedLocation: Coordinates | null = null;
  private isSystemMocking = false;
  private nativeProvider: NativeMockLocationProvider | null = null;

  static getInstance(): EnhancedLocationService {
    if (!EnhancedLocationService.instance) {
      EnhancedLocationService.instance = new EnhancedLocationService();
      // Inicializar provider nativo se disponível
      EnhancedLocationService.instance.initializeNativeProvider();
    }
    return EnhancedLocationService.instance;
  }

  private async initializeNativeProvider() {
    // Por enquanto, módulo nativo não está disponível
    // O usuário pode usar app auxiliar para mock location system-wide
    this.nativeProvider = null;
    console.log('⚠️ Native mock location module disabled for production build');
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

  // Simulação dentro do app (funciona no Expo Go)
  setSimulatedLocation(coordinates: Coordinates) {
    this.simulatedLocation = coordinates;
    this.isSimulating = true;
    console.log('🎯 GPS simulation started (app-level):', coordinates);
  }

  // Mock Location nativo (só funciona com Expo Dev Build)
  async setSystemLocation(coordinates: Coordinates): Promise<boolean> {
    if (!this.nativeProvider) {
      console.warn(
        '⚠️ Native mock location not available. Use Expo Dev Build for system-wide mocking.',
      );
      return false;
    }

    try {
      const success = await this.nativeProvider.setSystemLocation(
        coordinates.latitude,
        coordinates.longitude,
      );

      if (success) {
        this.isSystemMocking = true;
        console.log('🌐 System GPS mocking started:', coordinates);
      }

      return success;
    } catch (error) {
      console.error('Error setting system location:', error);
      return false;
    }
  }

  async stopSimulation() {
    // Para simulação do app
    this.isSimulating = false;
    this.simulatedLocation = null;
    console.log('📱 App-level GPS simulation stopped');

    // Para mock location nativo
    if (this.isSystemMocking && this.nativeProvider) {
      try {
        await this.nativeProvider.stopSystemLocation();
        this.isSystemMocking = false;
        console.log('🌐 System GPS mocking stopped');
      } catch (error) {
        console.error('Error stopping system location:', error);
      }
    }
  }

  async isNativeMockAvailable(): Promise<boolean> {
    if (!this.nativeProvider) {
      return false;
    }

    try {
      return await this.nativeProvider.isRegisteredAsProvider();
    } catch (error) {
      return false;
    }
  }

  async registerAsSystemProvider(): Promise<boolean> {
    if (!this.nativeProvider) {
      console.warn('⚠️ Native mock location not available. Use Expo Dev Build.');
      return false;
    }

    try {
      return await this.nativeProvider.registerAsProvider();
    } catch (error) {
      console.error('Error registering as system provider:', error);
      return false;
    }
  }

  getIsSimulating(): boolean {
    return this.isSimulating;
  }

  getIsSystemMocking(): boolean {
    return this.isSystemMocking;
  }

  getSimulatedLocation(): Coordinates | null {
    return this.simulatedLocation;
  }

  getMockingMode(): 'none' | 'app-level' | 'system-level' {
    if (this.isSystemMocking) return 'system-level';
    if (this.isSimulating) return 'app-level';
    return 'none';
  }
}
