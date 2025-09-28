# 📱 Guia Completo: Mock Location no Android

## 🎯 **Opção 1: Ativar Mock Location (Recomendado)**

### **Passo 1: Ativar Opções do Desenvolvedor**

1. Abra **Configurações**
2. Vá em **Sobre o telefone** (ou **Sistema** → **Sobre**)
3. Encontre "**Número da compilação**" ou "**Número da versão**"
4. Toque **7 vezes seguidas** neste número
5. Aparecerá: "_Você agora é um desenvolvedor!_"

### **Passo 2: Configurar Localizações Fictícias**

1. Volte para **Configurações**
2. Procure "**Opções do desenvolvedor**"
   - Pode estar em: **Sistema** → **Avançado** → **Opções do desenvolvedor**
3. **Ative** as "Opções do desenvolvedor"
4. Procure por:
   - "**Permitir localizações fictícias**" ou
   - "**Allow mock locations**" ou
   - "**Selecionar app de localização fictícia**"
5. **Ative** esta opção

### **Passo 3: Instalar App de Mock Location**

Baixe um destes apps na **Play Store**:

#### **📍 Fake GPS Location (Recomendado)**

- ✅ Mais popular e confiável
- ✅ Interface simples
- ✅ Funciona com todos os apps

#### **🕹 Mock GPS with Joystick**

- ✅ Permite simular movimento
- ✅ Controle com joystick virtual
- ✅ Ótimo para apps como Pokémon GO

#### **🎯 GPS Emulator**

- ✅ Funcionalidades avançadas
- ✅ Salvar localizações
- ✅ Simular rotas

### **Passo 4: Configurar o App**

1. Abra o app de mock location
2. Defina a localização desejada no mapa
3. Ative a simulação
4. Todos os apps do sistema verão esta localização!

---

## 🎯 **Opção 2: Para Desenvolvimento/Teste**

### **Android Studio Emulator**

Se estiver usando emulador:

1. Abra **Android Studio**
2. Execute o emulador
3. Vá em **Extended Controls** (⋯)
4. Clique em **Location**
5. Digite as coordenadas ou clique no mapa

### **ADB Commands (Avançado)**

```bash
# Definir localização via ADB
adb shell am start -a android.intent.action.VIEW -d "geo:37.7749,-122.4194"

# Simular GPS via comando
adb shell "echo 'geo fix -122.4194 37.7749' | nc localhost 5554"
```

---

## ⚠️ **Limitações do Expo Go**

**Importante:** Como estamos usando **Expo Go**, não conseguimos implementar mock location nativo diretamente no nosso app.

### **Para Mock Location Nativo, você precisaria:**

1. **Expo Dev Build** ou **React Native CLI**
2. Permissões especiais no `AndroidManifest.xml`
3. Código Java/Kotlin nativo

---

## 🚀 **Nosso App Atual vs System-Wide**

### **✅ Nosso App (Funciona Agora)**

- Simula GPS **dentro do app**
- Perfeito para desenvolvimento
- Funciona no Expo Go
- Ideal para APIs que você criar

### **📱 System-Wide (Precisa Mock Location)**

- Todos os apps veem localização fake
- Google Maps, Uber, etc. são enganados
- Precisa ativar opções do desenvolvedor
- Requer app auxiliar

---

## 🎯 **Próximos Passos**

### **Para Usar Agora:**

1. Ative Mock Location seguindo os passos acima
2. Use app auxiliar como Fake GPS Location
3. Nosso app continuará funcionando normalmente

### **Para Implementar Nativo (Futuro):**

- Migrar para Expo Dev Build
- Adicionar permissões Android
- Implementar mock location nativo

---

## 🔧 **Troubleshooting**

### **"Não encontro Opções do Desenvolvedor"**

- Certifique-se de tocar 7 vezes no número correto
- Em alguns celulares fica em locais diferentes
- Procure por "Developer" nas configurações

### **"App não aparece na lista de mock location"**

- O app precisa ter permissão `ACCESS_MOCK_LOCATION`
- Apps do Expo Go não têm essa permissão
- Use apps dedicados da Play Store

### **"Mock location não funciona"**

- Reinicie o GPS do celular
- Desative e reative a localização
- Alguns apps detectam mock location e bloqueiam
