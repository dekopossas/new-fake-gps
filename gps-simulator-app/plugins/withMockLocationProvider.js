const { withAndroidManifest } = require('@expo/config-plugins');

const withMockLocationProvider = (config) => {
  return withAndroidManifest(config, (config) => {
    const androidManifest = config.modResults;

    // Adicionar permissões para Mock Location
    if (!androidManifest.manifest['uses-permission']) {
      androidManifest.manifest['uses-permission'] = [];
    }

    // Verificar se já existe a permissão
    const mockLocationPermission = androidManifest.manifest['uses-permission'].find(
      (permission) => permission.$['android:name'] === 'android.permission.ACCESS_MOCK_LOCATION',
    );

    if (!mockLocationPermission) {
      androidManifest.manifest['uses-permission'].push({
        $: {
          'android:name': 'android.permission.ACCESS_MOCK_LOCATION',
        },
      });
    }

    // Adicionar metadata para indicar que é um app de mock location
    if (!androidManifest.manifest.application[0]['meta-data']) {
      androidManifest.manifest.application[0]['meta-data'] = [];
    }

    androidManifest.manifest.application[0]['meta-data'].push({
      $: {
        'android:name': 'com.google.android.gms.version',
        'android:value': '@integer/google_play_services_version',
      },
    });

    return config;
  });
};

module.exports = withMockLocationProvider;
