import { Coordinates } from '../types/location';

// Coordenadas padrão (São Paulo, Brasil)
export const DEFAULT_COORDINATES: Coordinates = {
  latitude: -23.5505,
  longitude: -46.6333,
};

// Delta padrão para o zoom do mapa
export const DEFAULT_DELTA = {
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
};

// Localizações pré-definidas para demonstração
export const DEMO_LOCATIONS = [
  {
    id: '1',
    name: 'Escritório Central',
    coordinates: { latitude: -23.5505, longitude: -46.6333 },
    description: 'Localização do escritório principal',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Aeroporto Guarulhos',
    coordinates: { latitude: -23.4356, longitude: -46.4731 },
    description: 'Aeroporto Internacional de Guarulhos',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Estação da Sé',
    coordinates: { latitude: -23.5504, longitude: -46.6339 },
    description: 'Estação central do metrô',
    createdAt: new Date(),
  },
];

// Cores do tema
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  text: '#000000',
  textSecondary: '#8E8E93',
  background: '#FFFFFF',
  surface: '#F2F2F7',
  border: '#C6C6C8',
};
