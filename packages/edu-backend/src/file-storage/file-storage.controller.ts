import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { FileStorageService } from './file-storage.service';

@Controller('file-storage')
export class FileStorageController {
  constructor(private readonly fileStorageService: FileStorageService) {}

  /**
   * 设置键值对
   * @param body 包含key, value和可选的ttl
   */
  @Post()
  set(@Body() body: { key: string; value: string; ttl?: number }) {
    this.fileStorageService.set(body.key, body.value, body.ttl);
    return { success: true, message: 'Key-value pair set successfully' };
  }

  /**
   * 获取键值对
   * @param key 键名
   */
  @Get(':key')
  get(@Param('key') key: string) {
    const value = this.fileStorageService.get(key);
    if (value === null) {
      return { success: false, message: 'Key not found or expired' };
    }
    return { success: true, data: value };
  }

  /**
   * 删除键值对
   * @param key 键名
   */
  @Delete(':key')
  delete(@Param('key') key: string) {
    const deleted = this.fileStorageService.delete(key);
    return {
      success: deleted,
      message: deleted ? 'Key deleted successfully' : 'Key not found',
    };
  }

  /**
   * 检查键是否存在
   * @param key 键名
   */
  @Get('exists/:key')
  exists(@Param('key') key: string) {
    const exists = this.fileStorageService.has(key);
    return { success: true, exists };
  }

  /**
   * 获取当前存储的项目数量
   */
  @Get('size')
  size() {
    const size = this.fileStorageService.size();
    return { success: true, size };
  }

  /**
   * 清空所有数据
   */
  @Delete('clear')
  clear() {
    this.fileStorageService.clear();
    return { success: true, message: 'All data cleared' };
  }

  /**
   * 立即保存数据到文件
   */
  @Post('flush')
  flush() {
    this.fileStorageService.flush();
    return { success: true, message: 'Data flushed to file' };
  }
}
