import { CryptoService } from '../CryptoService';
import QuickCrypto from 'react-native-quick-crypto';


describe('CryptoService', () => {
  const mockEncryptedData = 'abba';
  const mockIv = 'cafe';
  const mockAuthTag = 'deadbeef';
  const mockSecretKey = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';

  it('deve descriptografar corretamente os dados', () => {
    const mockDecryptedString = JSON.stringify({ name: 'Test User' });
    const mockBuffer = Buffer.from(mockDecryptedString);

    const updateMock = jest.fn().mockReturnValue(Buffer.from(''));
    const finalMock = jest.fn().mockReturnValue(mockBuffer);
    const setAuthTagMock = jest.fn();

    (QuickCrypto.createDecipheriv as jest.Mock).mockReturnValue({
      setAuthTag: setAuthTagMock,
      update: updateMock,
      final: finalMock,
    });

    const result = CryptoService.decrypt(mockEncryptedData, mockIv, mockAuthTag, mockSecretKey);

    expect(QuickCrypto.createDecipheriv).toHaveBeenCalledWith(
      'aes-256-gcm',
      expect.any(Buffer),
      expect.any(Buffer)
    );
    expect(setAuthTagMock).toHaveBeenCalled();
    expect(result).toEqual({ name: 'Test User' });
  });

  it('deve lançar erro se a descriptografia falhar', () => {
    (QuickCrypto.createDecipheriv as jest.Mock).mockImplementation(() => {
      throw new Error('Decryption Failed');
    });

    expect(() => {
      CryptoService.decrypt(mockEncryptedData, mockIv, mockAuthTag, mockSecretKey);
    }).toThrow('Falha ao descriptografar os dados. Verifique as chaves e a integridade do payload.');
  });
});
