import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapComponent } from '../components/MapComponent';
import { Button } from '../components/Button';
import { LocationService } from '../services/LocationService';
import { Coordinates, LocationData } from '../types/location';
import { COLORS, DEMO_LOCATIONS } from '../constants';
import { showSimulationExplanation, showPermissionExplanation } from '../utils/alerts';

export const HomeScreen: React.FC = () => {
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedLocation, setSimulatedLocation] = useState<Coordinates | null>(null);

  const locationService = LocationService.getInstance();

  useEffect(() => {
    updateLocationData();
    const interval = setInterval(updateLocationData, 2000); // Atualiza a cada 2 segundos
    return () => clearInterval(interval);
  }, []);

  const updateLocationData = async () => {
    const location = await locationService.getCurrentLocation();
    setCurrentLocation(location);
    setIsSimulating(locationService.getIsSimulating());
    setSimulatedLocation(locationService.getSimulatedLocation());
  };

  const handleLocationSelect = (coordinates: Coordinates) => {
    locationService.setSimulatedLocation(coordinates);
    setSimulatedLocation(coordinates);
    setIsSimulating(true);
    console.log('Nova localização definida:', coordinates);
    Alert.alert(
      'Localização Simulada Ativada! ✅',
      `Nova posição GPS:\nLatitude: ${coordinates.latitude.toFixed(
        6,
      )}\nLongitude: ${coordinates.longitude.toFixed(
        6,
      )}\n\nO app agora retornará esta localização quando solicitado.`,
      [{ text: 'OK' }],
    );
  };

  const handleStopSimulation = () => {
    locationService.stopSimulation();
    setIsSimulating(false);
    setSimulatedLocation(null);
    Alert.alert('Simulação Parada', 'GPS voltou ao modo normal');
  };

  const handleUseDemoLocation = (coordinates: Coordinates, name: string) => {
    locationService.setSimulatedLocation(coordinates);
    setSimulatedLocation(coordinates);
    setIsSimulating(true);
    Alert.alert('Localização Definida', `GPS simulado para: ${name}`);
  };

  const formatCoordinate = (value: number) => value.toFixed(6);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Status Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📍 Status do GPS</Text>
            <Button
              title="❓"
              onPress={showSimulationExplanation}
              variant="secondary"
              size="small"
              style={styles.helpButton}
            />
          </View>
          <View style={styles.statusCard}>
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Modo:</Text>
              <Text
                style={[
                  styles.statusValue,
                  { color: isSimulating ? COLORS.success : COLORS.primary },
                ]}
              >
                {isSimulating ? '🟢 Simulação Ativa' : '🔵 GPS Real'}
              </Text>
            </View>

            {isSimulating && simulatedLocation && (
              <View style={styles.simulationInfo}>
                <Text style={styles.simulationLabel}>📍 Localização Simulada:</Text>
                <Text style={styles.simulationCoords}>
                  {formatCoordinate(simulatedLocation.latitude)},{' '}
                  {formatCoordinate(simulatedLocation.longitude)}
                </Text>
              </View>
            )}

            {currentLocation && (
              <>
                <View style={styles.statusRow}>
                  <Text style={styles.statusLabel}>Latitude:</Text>
                  <Text style={styles.statusValue}>
                    {formatCoordinate(currentLocation.latitude)}
                  </Text>
                </View>
                <View style={styles.statusRow}>
                  <Text style={styles.statusLabel}>Longitude:</Text>
                  <Text style={styles.statusValue}>
                    {formatCoordinate(currentLocation.longitude)}
                  </Text>
                </View>
                {currentLocation.accuracy && (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusLabel}>Precisão:</Text>
                    <Text style={styles.statusValue}>{currentLocation.accuracy.toFixed(0)}m</Text>
                  </View>
                )}
              </>
            )}
          </View>
        </View>

        {/* Map Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🗺 Mapa Interativo</Text>
          <Text style={styles.instruction}>
            Toque no mapa para definir uma nova posição simulada
          </Text>
          <View style={styles.mapContainer}>
            <MapComponent onLocationSelect={handleLocationSelect} showUserLocation={true} />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Ações Rápidas</Text>
          <View style={styles.buttonContainer}>
            {isSimulating ? (
              <>
                <Button
                  title="🔄 Testar Localização Atual"
                  onPress={async () => {
                    const location = await locationService.getCurrentLocation();
                    Alert.alert(
                      'Teste de Localização',
                      `Localização retornada pelo serviço:\n${location?.latitude.toFixed(
                        6,
                      )}, ${location?.longitude.toFixed(6)}\n\nSimulação: ${
                        isSimulating ? 'ATIVA' : 'INATIVA'
                      }`,
                    );
                  }}
                  variant="secondary"
                  size="medium"
                  style={{ marginBottom: 12 }}
                />
                <Button
                  title="❌ Parar Simulação"
                  onPress={handleStopSimulation}
                  variant="error"
                  size="large"
                />
              </>
            ) : (
              <Text style={styles.infoText}>
                Toque no mapa ou use as localizações de demonstração abaixo
              </Text>
            )}
          </View>
        </View>

        {/* Demo Locations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 Localizações de Demonstração</Text>
          {DEMO_LOCATIONS.map((location) => (
            <View key={location.id} style={styles.demoLocationCard}>
              <View style={styles.demoLocationInfo}>
                <Text style={styles.demoLocationName}>{location.name}</Text>
                <Text style={styles.demoLocationDescription}>{location.description}</Text>
                <Text style={styles.demoLocationCoords}>
                  {formatCoordinate(location.coordinates.latitude)},{' '}
                  {formatCoordinate(location.coordinates.longitude)}
                </Text>
              </View>
              <Button
                title="Usar"
                onPress={() => handleUseDemoLocation(location.coordinates, location.name)}
                variant="secondary"
                size="small"
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  statusCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  statusValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },
  mapContainer: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  instruction: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  demoLocationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  demoLocationInfo: {
    flex: 1,
    marginRight: 12,
  },
  demoLocationName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  demoLocationDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  demoLocationCoords: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'monospace',
  },
  simulationInfo: {
    backgroundColor: COLORS.success + '20',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.success + '40',
  },
  simulationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.success,
    marginBottom: 4,
  },
  simulationCoords: {
    fontSize: 12,
    color: COLORS.success,
    fontFamily: 'monospace',
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  helpButton: {
    minWidth: 40,
    paddingHorizontal: 8,
  },
});
