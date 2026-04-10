import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuario.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { JwtAuthGuard } from './jwt-auth.guard';

@Module({
  imports:[
    TypeOrmModule.forFeature([Usuario]),
    PassportModule,
    JwtModule.register({
      secret:"estoque_secret",
      signOptions:{expiresIn:'8h'}
    })
  ],
  providers: [AuthService, JwtStrategy, JwtAuthGuard],
  controllers: [AuthController], exports:[JwtAuthGuard]
})
export class AuthModule {}
