import ExpoModulesCore

public class ExpoMockLocationModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoMockLocation")

    AsyncFunction("setMockLocation") { (latitude: Double, longitude: Double) -> Bool in
      // iOS não suporta mock location nativo como Android
      // Retorna false para indicar que não está disponível
      return false
    }

    AsyncFunction("stopMockLocation") { () -> Void in
      // No-op no iOS
    }

    AsyncFunction("isMockLocationEnabled") { () -> Bool in
      // iOS não tem equivalente direto
      return false
    }

    AsyncFunction("addTestProvider") { (providerName: String) -> Void in
      // No-op no iOS
    }

    AsyncFunction("removeTestProvider") { (providerName: String) -> Void in
      // No-op no iOS
    }

    AsyncFunction("setTestProviderEnabled") { (providerName: String, enabled: Bool) -> Void in
      // No-op no iOS
    }
  }
}
