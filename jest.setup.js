// Mock para react-native-reanimated
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

// Mock para react-native-quick-crypto
jest.mock('react-native-quick-crypto', () => ({
  createDecipheriv: jest.fn().mockReturnValue({
    setAuthTag: jest.fn(),
    update: jest.fn().mockReturnValue(Buffer.from('decrypted-part')),
    final: jest.fn().mockReturnValue(Buffer.from('')),
  }),
  randomBytes: jest.fn(),
}));

// Mock para buffer (caso não esteja global no ambiente de teste)
global.Buffer = require('buffer').Buffer;

// Mock para Axios
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    get: jest.fn(),
    interceptors: {
      request: { use: jest.fn(), eject: jest.fn() },
      response: { use: jest.fn(), eject: jest.fn() },
    },
  })),
}));
