import { Module } from '@nestjs/common';
import { FileStorageService } from './file-storage.service';

@Module({
  imports: [],
  providers: [FileStorageService],
  exports: [FileStorageService], // 导出服务以便其他模块使用
})
export class FileStorageModule {}
