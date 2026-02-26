import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common'; // Rule 16
import { ConfigService } from '@nestjs/config';
import { UsersService } from '@modules/users/users.service';
import { User } from '@modules/users/entities/user.entity';
import { Role } from '@modules/users/entities/role.entity'; // Rule 37

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) throw new Error('JWT_SECRET env var is not set. Add it to .env'); // Rule 26
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: any): Promise<User> {
    const user: User | null = await this.usersService.findOne(payload.sub); // Rule 6, Rule 33
    if (!user || !user.isActive) {
      throw new UnauthorizedException(); // Rule 16
    }
    // Rule 38: Ensure roles are correctly typed as Role objects if needed, or map to names
    // For simplicity, we'll ensure the user object from DB is returned, which includes eager-loaded roles.
    return user;
  }
}
