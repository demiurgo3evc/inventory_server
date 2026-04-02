import { Module } from '@nestjs/common';
import { DailyService } from './daily.service';
import { DailyController } from './daily.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Daily } from './entities/daily.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Daily])],
  controllers: [DailyController],
  providers: [DailyService],
})
export class DailyModule { }
