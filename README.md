# 📱 GPS Simulator

Um aplicativo React Native para simular posições GPS, útil para desenvolvimento e testes.

## 🚀 Como começar

Este projeto está sendo desenvolvido seguindo as melhores práticas da comunidade React Native.

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Para desenvolvimento iOS: Xcode
- Para desenvolvimento Android: Android Studio

### Tecnologias Utilizadas

- React Native
- TypeScript
- React Navigation
- React Native Maps
- AsyncStorage

## 📋 Roadmap

Veja o [BACKLOG.md](./BACKLOG.md) para o plano completo de desenvolvimento.

## 🎯 MVP Features

- [x] Setup inicial do projeto
- [x] Interface principal com mapa
- [x] Localização atual real
- [x] Simulação de posição GPS
- [x] Lista de locais favoritos
- [x] Feedback visual de simulação

## 📱 Como Usar Mock Location no Sistema

Para que a simulação funcione em **todos os apps** do Android:

1. **Ative as Opções do Desenvolvedor**
2. **Ative "Localizações fictícias"**
3. **Instale um app auxiliar** (ex: Fake GPS Location)

📖 **Guia completo:** [MOCK_LOCATION_GUIDE.md](./MOCK_LOCATION_GUIDE.md)

## 🛠 Desenvolvimento

```bash
# Navegar para o diretório do app
cd gps-simulator-app

# Instalar dependências (já foram instaladas)
npm install

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar no Metro
npm start
```

## 📝 Licença

MIT License
