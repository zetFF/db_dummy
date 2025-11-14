import { Injectable, NotFoundException } from '@nestjs/common';
import { Karyawan } from './interfaces/karyawan.interface';
import { CreateKaryawanDto, UpdateKaryawanDto } from './dto/karyawan.dto';
import { karyawanList } from 'src/lib/data';

@Injectable()
export class KaryawanService {
  // data karyawan
  private karyawanList = karyawanList;

  private nextId = 9;

  // get semua karyawan
  findAll(): Karyawan[] {
    return this.karyawanList;
  }

  // get karyawan setiap id
  findOne(id: number): Karyawan {
    const karyawan = this.karyawanList.find((k) => k.id === id);
    if (!karyawan) {
      throw new NotFoundException(`Karyawan dengan ID ${id} tidak ditemukan`);
    }
    return karyawan;
  }

  // buat baru karyawan
  create(createKaryawanDto: CreateKaryawanDto): Karyawan {
    const newKaryawan: Karyawan = {
      id: this.nextId++,
      ...createKaryawanDto,
    };
    this.karyawanList.push(newKaryawan);
    return newKaryawan;
  }

  // update karyawan
  update(id: number, updateKaryawanDto: UpdateKaryawanDto): Karyawan {
    const karyawan = this.findOne(id);
    const updatedKaryawan = {
      ...karyawan,
      ...updateKaryawanDto,
    };
    const index = this.karyawanList.findIndex((k) => k.id === id);
    this.karyawanList[index] = updatedKaryawan;
    return updatedKaryawan;
  }

  // Delete karyawan
  delete(id: number): void {
    const index = this.karyawanList.findIndex((k) => k.id === id);
    if (index === -1) {
      throw new NotFoundException(`Karyawan dengan ID ${id} tidak ditemukan`);
    }
    this.karyawanList.splice(index, 1);
  }
}
