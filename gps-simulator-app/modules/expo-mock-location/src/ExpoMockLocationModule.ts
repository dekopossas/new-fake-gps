import { NativeModulesProxy } from 'expo-modules-core';

// Import the native module. On web, it will be resolved to ExpoMockLocationModule.web.ts
// and on native platforms to ExpoMockLocationModule.ts
import ExpoMockLocationModule from './ExpoMockLocationModule';

export default ExpoMockLocationModule ?? NativeModulesProxy.ExpoMockLocation;
