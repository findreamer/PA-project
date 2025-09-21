import { Injectable, Logger, OnApplicationShutdown } from '@nestjs/common';
import { StorageItem, FileStorageConfig } from './interfaces/storage.interface';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class FileStorageService implements OnApplicationShutdown {
  private readonly logger = new Logger(FileStorageService.name);
  private readonly storage: Map<string, StorageItem> = new Map();
  private readonly config: FileStorageConfig;
  private flushTimer: NodeJS.Timeout;

  constructor(config?: Partial<FileStorageConfig>) {
    // 默认配置
    this.config = {
      storagePath: join(__dirname, '../../storage'),
      flushInterval: 60000, // 默认1分钟刷新一次
      cacheSize: 1000, // 默认缓存1000个项目
      ...config,
    };

    // 确保存储目录存在
    this.ensureStorageDirectory();

    // 从文件加载数据
    this.loadFromFile();

    // 启动定期刷新任务
    this.startFlushTimer();

    this.logger.log('File storage service initialized');
  }

  /**
   * 确保存储目录存在
   */
  private ensureStorageDirectory(): void {
    if (!existsSync(this.config.storagePath)) {
      mkdirSync(this.config.storagePath, { recursive: true });
    }
  }

  /**
   * 获取存储文件路径
   */
  private getStorageFilePath(): string {
    return join(this.config.storagePath, 'storage.json');
  }

  /**
   * 从文件加载数据
   */
  private loadFromFile(): void {
    try {
      const filePath = this.getStorageFilePath();
      if (existsSync(filePath)) {
        const data = readFileSync(filePath, 'utf8');
        const items: StorageItem[] = JSON.parse(data);

        // 加载数据并过滤过期项
        const now = Date.now();
        items.forEach((item) => {
          // 检查是否过期
          if (!item.expireAt || item.expireAt > now) {
            this.storage.set(item.key, item);
          }
        });

        this.logger.log(`Loaded ${this.storage.size} items from storage file`);
      }
    } catch (error) {
      this.logger.error('Failed to load data from storage file:', error);
    }
  }

  /**
   * 保存数据到文件
   */
  private saveToFile(): void {
    try {
      const filePath = this.getStorageFilePath();
      const items = Array.from(this.storage.values());
      writeFileSync(filePath, JSON.stringify(items, null, 2), 'utf8');
      this.logger.log(`Saved ${items.length} items to storage file`);
    } catch (error) {
      this.logger.error('Failed to save data to storage file:', error);
    }
  }

  /**
   * 启动定期刷新定时器
   */
  private startFlushTimer(): void {
    this.flushTimer = setInterval(() => {
      this.cleanExpiredItems();
      this.saveToFile();
    }, this.config.flushInterval);
  }

  /**
   * 清理过期的项目
   */
  private cleanExpiredItems(): void {
    const now = Date.now();
    let cleanedCount = 0;

    this.storage.forEach((item, key) => {
      if (item.expireAt && item.expireAt <= now) {
        this.storage.delete(key);
        cleanedCount++;
      }
    });

    if (cleanedCount > 0) {
      this.logger.log(`Cleaned ${cleanedCount} expired items`);
    }
  }

  /**
   * 设置键值对，可选设置过期时间
   * @param key 键名
   * @param value 值
   * @param ttl 过期时间（秒），可选
   */
  set(key: string, value: string, ttl?: number): void {
    const item: StorageItem = {
      key,
      value,
    };

    // 设置过期时间
    if (ttl && ttl > 0) {
      item.expireAt = Date.now() + ttl * 1000;
    }

    this.storage.set(key, item);

    // 如果缓存超过最大限制，清理过期项
    if (this.storage.size > this.config.cacheSize) {
      this.cleanExpiredItems();
    }
  }

  /**
   * 获取键值对
   * @param key 键名
   * @returns 值，如果不存在或已过期则返回null
   */
  get(key: string): string | null {
    const item = this.storage.get(key);

    // 检查是否存在
    if (!item) {
      return null;
    }

    // 检查是否过期
    const now = Date.now();
    if (item.expireAt && item.expireAt <= now) {
      this.storage.delete(key);
      return null;
    }

    return item.value;
  }

  /**
   * 删除键值对
   * @param key 键名
   * @returns 是否删除成功
   */
  delete(key: string): boolean {
    return this.storage.delete(key);
  }

  /**
   * 检查键是否存在
   * @param key 键名
   * @returns 是否存在
   */
  has(key: string): boolean {
    const item = this.storage.get(key);

    // 如果不存在，直接返回false
    if (!item) {
      return false;
    }

    // 检查是否过期
    const now = Date.now();
    if (item.expireAt && item.expireAt <= now) {
      this.storage.delete(key);
      return false;
    }

    return true;
  }

  /**
   * 清空所有数据
   */
  clear(): void {
    this.storage.clear();
    this.saveToFile();
    this.logger.log('Cleared all storage items');
  }

  /**
   * 获取当前存储的项目数量
   */
  size(): number {
    return this.storage.size;
  }

  /**
   * 立即保存数据到文件（手动刷新）
   */
  flush(): void {
    this.cleanExpiredItems();
    this.saveToFile();
  }

  /**
   * 应用关闭时的清理工作
   */
  onApplicationShutdown(): void {
    if (this.flushTimer) {
      clearInterval(this.flushTimer);
    }
    this.saveToFile();
    this.logger.log('File storage service shutdown');
  }
}
