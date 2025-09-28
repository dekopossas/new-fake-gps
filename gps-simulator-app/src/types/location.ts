export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface LocationData extends Coordinates {
  accuracy?: number;
  altitude?: number;
  heading?: number;
  speed?: number;
  timestamp?: number;
}

export interface SavedLocation {
  id: string;
  name: string;
  coordinates: Coordinates;
  description?: string;
  createdAt: Date;
}

export interface Region extends Coordinates {
  latitudeDelta: number;
  longitudeDelta: number;
}
