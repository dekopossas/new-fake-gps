# 🚀 Guia de Build - Versão Nativa

## ⚠️ IMPORTANTE: Login no Expo

Antes de continuar, você precisa fazer login no Expo:

```bash
eas login
```

**Use suas credenciais do Expo** (se não tem conta, crie em expo.dev)

## 📱 **Passo 2: Gerar o Build de Desenvolvimento**

Depois do login:

```bash
cd gps-simulator-app
eas build --platform android --profile development
```

## 🎯 **O que vai acontecer:**

1. **EAS irá:**

   - Compilar o código nativo
   - Incluir o módulo de Mock Location
   - Gerar APK com permissões corretas
   - Enviar link para download

2. **Você receberá:**
   - Email com link do APK
   - APK funcional com mock location nativo
   - App que aparece na lista do sistema!

## 📲 **Instalação no Dispositivo:**

1. Baixe o APK do link recebido
2. Instale no Android (permitir fontes desconhecidas)
3. Ative "Localizações fictícias" nas opções do desenvolvedor
4. Nosso app aparecerá na lista!

## ✅ **Resultado Final:**

- ✅ App nativo instalado
- ✅ Aparece na lista de GPS fictício
- ✅ Todos os apps são enganados
- ✅ Controle total da localização

## 🔧 **Se der erro no build:**

- Verifique se está logado: `eas whoami`
- Tente novamente: `eas build --platform android --profile development --clear-cache`

## 🎯 **Próximos Passos Após Instalação:**

1. Abra o app nativo
2. Defina localização no mapa
3. Ative "Modo Sistema"
4. Configure nas opções do desenvolvedor
5. Teste com Google Maps!

---

**Status Atual:** ✅ Código preparado, aguardando build!
