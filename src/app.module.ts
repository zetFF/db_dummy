import { Module } from '@nestjs/common';
import { KaryawanModule } from './karyawan/karyawan.module';

@Module({
  imports: [KaryawanModule],
})
export class AppModule {}
