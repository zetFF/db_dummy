import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { KaryawanService } from './karyawan.service';
import { CreateKaryawanDto, UpdateKaryawanDto } from './dto/karyawan.dto';
import * as karyawanInterface from './interfaces/karyawan.interface';

@Controller('karyawan')
export class KaryawanController {
  constructor(private readonly karyawanService: KaryawanService) {}

  // GET /karyawan - Get all karyawan
  @Get()
  findAll(): karyawanInterface.Karyawan[] {
    return this.karyawanService.findAll();
  }

  // GET /karyawan/:id - Get karyawan by id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): karyawanInterface.Karyawan {
    return this.karyawanService.findOne(id);
  }

  // POST /karyawan - Create new karyawan
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() createKaryawanDto: CreateKaryawanDto,
  ): karyawanInterface.Karyawan {
    return this.karyawanService.create(createKaryawanDto);
  }

  // PUT /karyawan/:id - Update karyawan
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateKaryawanDto: UpdateKaryawanDto,
  ): karyawanInterface.Karyawan {
    return this.karyawanService.update(id, updateKaryawanDto);
  }

  // DELETE /karyawan/:id - Delete karyawan
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.karyawanService.delete(id);
  }
}
