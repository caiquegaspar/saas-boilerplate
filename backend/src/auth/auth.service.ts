import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  login(email: string, password: string) {
    if (
      email !== this.config.get<string>('ADMIN_EMAIL') ||
      password !== this.config.get<string>('ADMIN_PASSWORD')
    ) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return {
      access_token: this.jwtService.sign({ sub: 'admin', role: 'admin' }),
    };
  }
}
