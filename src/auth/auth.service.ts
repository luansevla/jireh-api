import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { EncryptionService } from '../services/encryption/encryption.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private encryptionService: EncryptionService, // Seus feitos anteriores!
  ) {}

  async login(email: string, pass: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Usuário ou senha incorretos');
    }
    const isMatch = await this.encryptionService.compare(pass, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Usuário ou senha incorretos');
    }
    const payload = { email: user.email, sub: user._id };
    return {
      name: user.name,
      email: user.email,
      sub: user._id,
      access_token: this.jwtService.sign(payload),
      role: user.role,
    };
  }
}
