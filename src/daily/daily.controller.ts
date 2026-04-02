import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DailyService } from './daily.service';
import { CreateDailyDto } from './dto/create-daily.dto';
import { UpdateDailyDto } from './dto/update-daily.dto';

@Controller('daily')
export class DailyController {
  constructor(private readonly dailyService: DailyService) {}

  @Post()
  async create(@Body() createDailyDto: CreateDailyDto) {
    console.log(createDailyDto);
    await this.dailyService.create(createDailyDto);
    return {message:'Dia guardado'}
  }

  @Get()
  findAll() {
    return this.dailyService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dailyService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDailyDto: UpdateDailyDto) {
    return this.dailyService.update(+id, updateDailyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dailyService.remove(+id);
  }
}
