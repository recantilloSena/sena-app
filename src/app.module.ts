import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { UsersModule } from './user.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'aws-0-us-west-2.pooler.supabase.com',
      port: 6543,
      username: 'postgres.vcfbzwteaodlznqppqyq',
      password: '*PWD*',
      database: 'postgres',
      entities: [User],
      synchronize: true, // ⚠️ Solo en desarrollo
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
