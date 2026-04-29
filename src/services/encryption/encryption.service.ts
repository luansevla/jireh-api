import { Injectable } from '@nestjs/common';
import { createCipheriv, createDecipheriv, scrypt } from 'crypto';
import { promisify } from 'util';
import * as bcrypt from 'bcrypt';

@Injectable()
export class EncryptionService {
  private readonly algorithm = 'aes-256-ctr';
  private readonly iv = Buffer.from('f32863673752671046927618b26e332a', 'hex');

  async encrypt(text: string): Promise<string> {
    const key = (await promisify(scrypt)(
      process.env.ENCRYPTION_KEY!,
      'salt',
      32,
    )) as Buffer;
    const cipher = createCipheriv(this.algorithm, key, this.iv);
    const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
    return encrypted.toString('hex');
  }

  async decrypt(hash: string): Promise<string> {
    const key = (await promisify(scrypt)(
      process.env.ENCRYPTION_KEY!,
      'salt',
      32,
    )) as Buffer;
    const decipher = createDecipheriv(this.algorithm, key, this.iv);
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(hash, 'hex')),
      decipher.final(),
    ]);
    return decrypted.toString();
  }

  async compare(password: string, hash: string): Promise<boolean> {
    if (!password || !hash) {
      return false;
    }
    return bcrypt.compare(password, hash);
  }
}
