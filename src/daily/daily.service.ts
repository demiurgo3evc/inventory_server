import { Injectable } from '@nestjs/common';
import { CreateDailyDto } from './dto/create-daily.dto';
import { UpdateDailyDto } from './dto/update-daily.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Daily } from './entities/daily.entity';

@Injectable()
export class DailyService {

  constructor(
    @InjectRepository(Daily)
    private readonly dailyRepository: Repository<Daily>
  ) { }

  async create(createDailyDto: CreateDailyDto): Promise<Daily> {

    const { qtyMade, qtySold, unitPrice, ingredientCost, dailyFee } = createDailyDto

    const wereLeft = qtyMade - qtySold
    const sold = qtySold * unitPrice
    const netIncome = sold - ingredientCost - dailyFee

    const daily = this.dailyRepository.create({
      ...createDailyDto,
      wereLeft,
      sold,
      netIncome
    })

    return await this.dailyRepository.save(daily)
  }


  async findAll() {
    return this.dailyRepository.find()
  }

  async findOne(id: number) {
    return this.dailyRepository.findOne({where:{id:id}});
  }

  update(id: number, updateDailyDto: UpdateDailyDto) {
    return `This action updates a #${id} daily`;
  }

  remove(id: number) {
    return `This action removes a #${id} daily`;
  }
}
