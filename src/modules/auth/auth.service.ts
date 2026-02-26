import {
  Injectable,
  UnauthorizedException, // Rule 16
  BadRequestException, // Rule 16
  Logger, // Rule 29
} from '@nestjs/common';
import { UsersService } from '@modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs'; // Rule 15
import { LoginDto } from '@modules/auth/dto/login.dto';
import { RegisterDto } from '@modules/auth/dto/register.dto';
import { User } from '@modules/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm'; // Rule 8, Rule 27
import { RefreshToken } from '@modules/auth/entities/refresh-token.entity';
import { Role } from '@modules/users/entities/role.entity'; // Rule 37
import { RoleEnum } from '@common/enums/role.enum';
import { MailService } from '@modules/mail/mail.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name); // Rule 29

  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>, // Rule 21b
    @InjectRepository(Role) private readonly rolesRepository: Repository<Role>, // Rule 21b
    @InjectRepository(RefreshToken) private readonly refreshTokensRepository: Repository<RefreshToken>,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  async validateUser(email: string, pass: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && user.isActive && (await bcrypt.compare(pass, user.passwordHash))) {
      return user;
    }
    return null;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: user.id, roles: user.roles.map((r: Role) => r.name) }; // Rule 24
    const accessToken = this.jwtService.sign(payload);

    const refreshToken = await this.generateRefreshToken(user.id);

    return {
      accessToken,
      refreshToken,
    };
  }

  async register(registerDto: RegisterDto): Promise<User> {
    let user: User | null = await this.usersService.findByEmail(registerDto.email); // Rule 33
    if (user) {
      throw new BadRequestException('User with this email already exists'); // Rule 16
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const newUser = this.usersRepository.create({ // Rule 21: Do not pass RegisterDto directly
      email: registerDto.email,
      passwordHash: hashedPassword,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      isActive: true,
    });

    let assignedRoles: Role[] = [];
    if (registerDto.roles && registerDto.roles.length > 0) { // Rule 51
      assignedRoles = await this.rolesRepository.find({
        where: { name: In(registerDto.roles) }, // Rule 27
      });
    } else {
      // Default to VIEWER role if no roles specified
      const viewerRole = await this.rolesRepository.findOne({ where: { name: RoleEnum.VIEWER as any } }); // Rule 17, Rule 53
      if (viewerRole) {
        assignedRoles = [viewerRole];
      }
    }
    newUser.roles = assignedRoles;

    const savedUser = await this.usersRepository.save(newUser);
    this.logger.log(`User registered: ${savedUser.email}`); // Rule 29

    // Send welcome email
    try {
      await this.mailService.sendWelcome(savedUser.email, savedUser.firstName || 'User');
    } catch (error) {
      this.logger.error(`Failed to send welcome email to ${savedUser.email}`, (error as Error).stack); // Rule 3
    }

    return savedUser;
  }

  async generateRefreshToken(userId: string): Promise<string> {
    const refreshSecret = this.configService.get<string>('JWT_REFRESH_SECRET');
    if (!refreshSecret) throw new Error('JWT_REFRESH_SECRET env var is not set.'); // Rule 14b, Rule 26

    const refreshExpiration = this.configService.get<string>('JWT_REFRESH_EXPIRATION') ?? '7d'; // Rule 14b
    const expiryInSeconds = parseInt(refreshExpiration.replace('d', ''), 10) * 24 * 60 * 60; // Assuming 'Xd' format

    const refreshToken = this.jwtService.sign({ sub: userId }, {
      secret: refreshSecret,
      expiresIn: refreshExpiration,
    });

    const expiresAt = new Date(Date.now() + expiryInSeconds * 1000);

    const newRefreshToken = this.refreshTokensRepository.create({ // Rule 7
      userId,
      token: refreshToken,
      expiresAt,
    });
    await this.refreshTokensRepository.save(newRefreshToken);

    return refreshToken;
  }

  async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    const refreshSecret = this.configService.get<string>('JWT_REFRESH_SECRET');
    if (!refreshSecret) throw new Error('JWT_REFRESH_SECRET env var is not set.'); // Rule 14b, Rule 26

    try {
      const decoded = this.jwtService.verify(refreshToken, { secret: refreshSecret });
      const storedToken = await this.refreshTokensRepository.findOne({
        where: { token: refreshToken, userId: decoded.sub },
        relations: ['user', 'user.roles'],
      });

      if (!storedToken || storedToken.expiresAt < new Date() || !storedToken.user || !storedToken.user.isActive) {
        throw new UnauthorizedException('Invalid or expired refresh token'); // Rule 16
      }

      // Invalidate old refresh token
      await this.refreshTokensRepository.delete(storedToken.id);

      // Generate new access and refresh tokens
      const user = storedToken.user;
      const payload = { email: user.email, sub: user.id, roles: user.roles.map((r: Role) => r.name) }; // Rule 24
      const newAccessToken = this.jwtService.sign(payload);
      const newRefreshToken = await this.generateRefreshToken(user.id);

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error) {
      this.logger.error(`Refresh token failed: ${(error as Error).message}`, (error as Error).stack); // Rule 3
      throw new UnauthorizedException('Invalid refresh token'); // Rule 16
    }
  }

  async revokeRefreshToken(refreshToken: string): Promise<void> {
    const result = await this.refreshTokensRepository.delete({ token: refreshToken });
    if (result.affected === 0) {
      this.logger.warn(`Attempted to revoke non-existent or already revoked refresh token: ${refreshToken}`); // Rule 29
    }
  }
}
