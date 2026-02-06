import QuickCrypto from 'react-native-quick-crypto';
import { Buffer } from 'buffer';

export class CryptoService {
  static decrypt(
    encryptedDataHex: string,
    ivHex: string,
    authTagHex: string,
    secretKeyHex: string
  ): any {
    let key: Buffer | null = null;
    let iv: Buffer | null = null;
    let authTag: Buffer | null = null;
    let encrypted: Buffer | null = null;
    let decryptedBuffer: Buffer | null = null;

    try {
      key = Buffer.from(secretKeyHex, 'hex');
      iv = Buffer.from(ivHex, 'hex');
      authTag = Buffer.from(authTagHex, 'hex');
      encrypted = Buffer.from(encryptedDataHex, 'hex');

      const decipher = QuickCrypto.createDecipheriv('aes-256-gcm', key, iv);
      
      decipher.setAuthTag(authTag as any);

      decryptedBuffer = Buffer.concat([
        decipher.update(encrypted),
        decipher.final(),
      ]);
      const decryptedString = decryptedBuffer.toString('utf8');
      
      return JSON.parse(decryptedString);
    } catch (error) {
      console.error('Erro na descriptografia:', error);
      throw new Error('Falha ao descriptografar os dados. Verifique as chaves e a integridade do payload.');
    } finally {
      if (key) key.fill(0);
      if (iv) iv.fill(0);
      if (authTag) authTag.fill(0);
    }
  }
}
