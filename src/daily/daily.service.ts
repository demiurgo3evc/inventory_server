// 

import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Daily } from './entities/daily.entity';
import { CreateDailyDto } from './dto/create-daily.dto';
import { User } from '../user/entities/user.entity';

@Injectable()
export class DailyService {
  constructor(
    @InjectRepository(Daily)
    private readonly dailyRepository: Repository<Daily>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(userId: number, createDailyDto: CreateDailyDto): Promise<Daily> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const wereLeft = createDailyDto.qtyMade - createDailyDto.qtySold;
    const sold = createDailyDto.qtySold * createDailyDto.unitPrice;
    const netIncome =
      sold - createDailyDto.ingredientCost - createDailyDto.dailyFee;

    const daily = this.dailyRepository.create({
      ...createDailyDto,
      wereLeft,
      sold,
      netIncome,
      user,
    });

    return await this.dailyRepository.save(daily);
  }

  async findAllByUser(userId: number): Promise<Daily[]> {
    return await this.dailyRepository.find({
      where: {
        user: { id: userId },
      },
      order: {
        id: 'DESC',
      },
      relations: {
        user: true,
      },
    });
  }

  async findOneByUser(userId: number, id: number): Promise<Daily> {
    const daily = await this.dailyRepository.findOne({
      where: {
        id,
        user: { id: userId },
      },
      relations: {
        user: true,
      },
    });

    if (!daily) {
      throw new NotFoundException('Daily not found');
    }

    return daily;
  }

  async remove(userId: number, id: number) {
    const daily = await this.dailyRepository.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!daily) {
      throw new NotFoundException('Daily not found');
    }

    if (daily.user.id !== userId) {
      throw new ForbiddenException('You cannot delete this record');
    }

    await this.dailyRepository.remove(daily);

    return {
      message: 'Daily deleted successfully',
    };
  }
}