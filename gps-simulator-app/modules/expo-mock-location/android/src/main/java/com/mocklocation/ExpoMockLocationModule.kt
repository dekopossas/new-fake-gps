package com.mocklocation

import android.content.Context
import android.location.Location
import android.location.LocationManager
import android.os.SystemClock
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.Promise

class ExpoMockLocationModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoMockLocation")

    AsyncFunction("setMockLocation") { latitude: Double, longitude: Double, promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        setSystemMockLocation(context, latitude, longitude)
        promise.resolve(true)
      } catch (e: Exception) {
        promise.reject("MOCK_LOCATION_ERROR", "Failed to set mock location: ${e.message}", e)
      }
    }

    AsyncFunction("stopMockLocation") { promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        stopSystemMockLocation(context)
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject("STOP_MOCK_ERROR", "Failed to stop mock location: ${e.message}", e)
      }
    }

    AsyncFunction("isMockLocationEnabled") { promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        val isEnabled = checkMockLocationEnabled(context)
        promise.resolve(isEnabled)
      } catch (e: Exception) {
        promise.reject("CHECK_MOCK_ERROR", "Failed to check mock location status: ${e.message}", e)
      }
    }

    AsyncFunction("addTestProvider") { providerName: String, promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        addLocationProvider(context, providerName)
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject("ADD_PROVIDER_ERROR", "Failed to add test provider: ${e.message}", e)
      }
    }

    AsyncFunction("removeTestProvider") { providerName: String, promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        removeLocationProvider(context, providerName)
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject("REMOVE_PROVIDER_ERROR", "Failed to remove test provider: ${e.message}", e)
      }
    }

    AsyncFunction("setTestProviderEnabled") { providerName: String, enabled: Boolean, promise: Promise ->
      try {
        val context = appContext.reactContext ?: throw Exception("Context not available")
        setProviderEnabled(context, providerName, enabled)
        promise.resolve(null)
      } catch (e: Exception) {
        promise.reject("SET_PROVIDER_ERROR", "Failed to set provider status: ${e.message}", e)
      }
    }
  }

  private fun setSystemMockLocation(context: Context, latitude: Double, longitude: Double) {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    
    // Criar localização mock
    val mockLocation = Location(LocationManager.GPS_PROVIDER).apply {
      this.latitude = latitude
      this.longitude = longitude
      this.accuracy = 5.0f
      this.time = System.currentTimeMillis()
      this.elapsedRealtimeNanos = SystemClock.elapsedRealtimeNanos()
    }

    try {
      // Adicionar provider de teste se não existir
      if (!locationManager.allProviders.contains(LocationManager.GPS_PROVIDER + "_test")) {
        addLocationProvider(context, LocationManager.GPS_PROVIDER)
      }
      
      // Definir localização mock
      locationManager.setTestProviderLocation(LocationManager.GPS_PROVIDER, mockLocation)
    } catch (e: SecurityException) {
      throw Exception("Mock location permission not granted. Enable 'Allow mock locations' in developer options.")
    } catch (e: Exception) {
      throw Exception("Failed to set mock location: ${e.message}")
    }
  }

  private fun stopSystemMockLocation(context: Context) {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    
    try {
      if (locationManager.allProviders.contains(LocationManager.GPS_PROVIDER)) {
        locationManager.removeTestProvider(LocationManager.GPS_PROVIDER)
      }
    } catch (e: Exception) {
      // Provider pode não existir, ignorar
    }
  }

  private fun checkMockLocationEnabled(context: Context): Boolean {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    return try {
      locationManager.allProviders.contains(LocationManager.GPS_PROVIDER + "_test")
    } catch (e: Exception) {
      false
    }
  }

  private fun addLocationProvider(context: Context, providerName: String) {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    
    try {
      locationManager.addTestProvider(
        providerName,
        false, // requiresNetwork
        false, // requiresSatellite
        false, // requiresCell
        false, // hasMonetaryCost
        true,  // supportsAltitude
        true,  // supportsSpeed
        true,  // supportsBearing
        android.location.Criteria.POWER_MEDIUM, // powerRequirement
        android.location.Criteria.ACCURACY_FINE  // accuracy
      )
      locationManager.setTestProviderEnabled(providerName, true)
    } catch (e: Exception) {
      // Provider pode já existir
    }
  }

  private fun removeLocationProvider(context: Context, providerName: String) {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    
    try {
      locationManager.removeTestProvider(providerName)
    } catch (e: Exception) {
      // Provider pode não existir
    }
  }

  private fun setProviderEnabled(context: Context, providerName: String, enabled: Boolean) {
    val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    
    try {
      locationManager.setTestProviderEnabled(providerName, enabled)
    } catch (e: Exception) {
      throw Exception("Failed to set provider status: ${e.message}")
    }
  }
}
