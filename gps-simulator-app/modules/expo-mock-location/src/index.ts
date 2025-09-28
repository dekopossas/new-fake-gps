import ExpoMockLocationModule from './ExpoMockLocationModule';

export interface MockLocationOptions {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  bearing?: number;
  speed?: number;
}

export async function setMockLocation(options: MockLocationOptions): Promise<boolean> {
  return ExpoMockLocationModule.setMockLocation(options.latitude, options.longitude);
}

export async function stopMockLocation(): Promise<void> {
  return ExpoMockLocationModule.stopMockLocation();
}

export async function isMockLocationEnabled(): Promise<boolean> {
  return ExpoMockLocationModule.isMockLocationEnabled();
}

export async function addTestProvider(providerName: string = 'gps'): Promise<void> {
  return ExpoMockLocationModule.addTestProvider(providerName);
}

export async function removeTestProvider(providerName: string = 'gps'): Promise<void> {
  return ExpoMockLocationModule.removeTestProvider(providerName);
}

export async function setTestProviderEnabled(
  providerName: string = 'gps',
  enabled: boolean = true,
): Promise<void> {
  return ExpoMockLocationModule.setTestProviderEnabled(providerName, enabled);
}
