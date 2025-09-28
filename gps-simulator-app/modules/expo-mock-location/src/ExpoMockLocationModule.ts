import { NativeModulesProxy } from 'expo-modules-core';

// This will be resolved to the native module on platforms that support it
declare const ExpoMockLocationModule: {
  setMockLocation(latitude: number, longitude: number): Promise<boolean>;
  stopMockLocation(): Promise<void>;
  isMockLocationEnabled(): Promise<boolean>;
  addTestProvider(providerName: string): Promise<void>;
  removeTestProvider(providerName: string): Promise<void>;
  setTestProviderEnabled(providerName: string, enabled: boolean): Promise<void>;
};

export default ExpoMockLocationModule ?? NativeModulesProxy.ExpoMockLocation;
