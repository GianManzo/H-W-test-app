# 📱 HW Test App - Secure Offline-First App

> Uma aplicação React Native de alta performance focada em segurança, criptografia e funcionamento offline-first.

## 🚀 Funcionalidades Principais

*   **🔒 Segurança de Ponta-a-Ponta**: Descriptografia local AES-256-GCM usando `react-native-quick-crypto` (implementação nativa C++ muito mais rápida que soluções JS puro).
*   **⚡ Performance Extrema**: Uso do `react-native-mmkv` para armazenamento síncrono, sendo ~30x mais rápido que o AsyncStorage tradicional.
*   **📡 Arquitetura Offline-First**: Sincronização automática e persistência de cache com `@tanstack/react-query` e adaptadores customizados. O usuário sempre vê os dados, mesmo sem internet.
*   **🎨 UI/UX Premium**: Interface fluida construída com `NativeWind` (TailwindCSS) e animações reativas com `Reanimated`.
*   **📱 Expo Managed Workflow**: Configurado com Prebuild para suportar código nativo customizado mantendo a facilidade do ecossistema Expo.

---

## 🛠️ Tech Stack & Decisões Arquiteturais

### 💎 Core
*   **React Native + Expo SDK 52**: Escolhido pela robustez e facilidade de manutenção. O uso de *Continuous Native Generation* (CNG) via Prebuild permite usar bibliotecas nativas de alta performance sem a dor de cabeça de manter pastas `android` e `ios`.
*   **Expo Router v3**: Navegação baseada em arquivos (file-system based routing), simplificando a estrutura de deep links e organização de telas.

### 💾 Gerenciamento de Estado & Dados
*   **TanStack Query (React Query)**: Não apenas para buscar dados, mas como gerenciador de estado assíncrono. Ele lida com *caching*, *deduping*, *refetching* em background e estados de carregamento.
*   **React Native MMKV (v4)**: O armazenamento mobile mais rápido disponível. Usamos a versão 4+ (Nitro Modules) para persistir o cache do React Query.
    *   *Por que não AsyncStorage?* O AsyncStorage é assíncrono e lento para grandes volumes de dados. O MMKV é síncrono e permite leitura instantânea na inicialização do app.
    *   *Por que não SQLite?* Para a estrutura de dados atual (lista JSON), um Key-Value store de alta performance é mais eficiente e simples que um banco relacional.

### 🔐 Segurança
*   **React Native Quick Crypto**: Uma implementação direta da API `crypto` do Node.js em C++.
    *   *Motivo*: Descriptografar grandes payloads JSON com AES-256-GCM na thread JS bloquearia a UI. Esta lib executa a criptografia nativamente em uma thread separada (ou de forma muito otimizada), garantindo que a UI não trave durante a descriptografia.

### 🎨 Estilização
*   **NativeWind (TailwindCSS)**: Permite desenvolvimento rápido com classes utilitárias, mantendo a consistência do design system.
*   **Lucide React Native**: Ícones vetoriais modernos e leves.

---

## 🏗️ Estrutura do Projeto

```bash
src/
├── app/                 # Rotas e Telas (Expo Router)
│   ├── _layout.tsx      # Configuração global de Navegação e Providers
│   └── index.tsx        # Tela Principal (Dashboard)
├── shared/
│   ├── api/             # Configuração do Axios
│   ├── components/      # Componentes Reutilizáveis (Skeleton, etc)
│   ├── hooks/           # Custom Hooks (useData - Lógica de Negócio)
│   ├── services/        # Serviços Puros (CryptoService - Descriptografia)
│   └── storage/         # Configuração do MMKV e Adaptadores
```

---

## 🚀 Como Rodar o Projeto

Como este projeto utiliza bibliotecas com código nativo (`mmkv`, `quick-crypto`), você **não** pode usar o *Expo Go*. Você precisa gerar um *Development Build*.

### Pré-requisitos
*   Node.js & npm/yarn
*   CocoaPods (para iOS)
*   Xcode (para iOS) ou Android Studio (para Android)

### Instalação

```bash
# 1. Instale as dependências
npm install

# 2. Gere as pastas nativas (Prebuild)
npx expo prebuild

# 3. Rode no emulador (iOS)
npx expo run:ios

# 3. Rode no emulador (Android)
npx expo run:android
```

---

## 🧪 Testes Automatizados

O projeto conta com testes unitários e de integração configurados com **Jest** e **Testing Library**.

### Rodando os testes
```bash
npm test
```

### O que está sendo testado?
*   **CryptoService**: Garante que a descriptografia AES-256-GCM está funcionando corretamente com os vetores de teste.
*   **useData Hook**: Verifica o fluxo completo do hook, desde a chamada à API (mockada), descriptografia dos dados e retornos de sucesso/erro.

---

## 📱 Demonstração do App

> Veja o app em funcionamento, demonstrando a descriptografia em tempo real e a persistência offline.



https://github.com/user-attachments/assets/11069927-3c34-4c9f-a2f3-c3936b905bab


