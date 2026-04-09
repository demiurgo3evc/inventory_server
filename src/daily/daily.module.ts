import { Module } from '@nestjs/common';
import { DailyService } from './daily.service';
import { DailyController } from './daily.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Daily } from './entities/daily.entity';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Daily, User])],
  controllers: [DailyController],
  providers: [DailyService],
})
export class DailyModule { }
