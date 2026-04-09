// import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
// import { DailyService } from './daily.service';
// import { CreateDailyDto } from './dto/create-daily.dto';
// import { UpdateDailyDto } from './dto/update-daily.dto';

// @Controller('daily')
// export class DailyController {
//   constructor(private readonly dailyService: DailyService) {}

//   @Post()
//   async create(@Body() createDailyDto: CreateDailyDto) {
//     console.log(createDailyDto);
//     await this.dailyService.create(createDailyDto);
//     return {message:'Dia guardado'}
//   }

//   @Get()
//   findAll() {
//     return this.dailyService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id') id: string) {
//     return this.dailyService.findOne(+id);
//   }

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateDailyDto: UpdateDailyDto) {
//     return this.dailyService.update(+id, updateDailyDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.dailyService.remove(+id);
//   }
// }

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { DailyService } from './daily.service';
import { CreateDailyDto } from './dto/create-daily.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('daily')
export class DailyController {
  constructor(private readonly dailyService: DailyService) {}

  @Post()
  create(@Req() req: any, @Body() createDailyDto: CreateDailyDto) {
    return this.dailyService.create(req.user.userId, createDailyDto);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.dailyService.findAllByUser(req.user.userId);
  }

  @Get(':id')
  findOne(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.dailyService.findOneByUser(req.user.userId, id);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    return this.dailyService.remove(req.user.userId, id);
  }
}