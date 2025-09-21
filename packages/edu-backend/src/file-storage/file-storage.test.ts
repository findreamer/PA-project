import { Test, TestingModule } from '@nestjs/testing';
import { FileStorageService } from './file-storage.service';
import { unlinkSync, existsSync } from 'fs';
import { join } from 'path';

// 测试文件存储服务的功能
describe('FileStorageService', () => {
  let service: FileStorageService;
  let testStoragePath: string;

  beforeEach(async () => {
    // 创建临时存储路径
    testStoragePath = join(__dirname, '../../test-storage');

    // 清理之前的测试文件
    const testFilePath = join(testStoragePath, 'storage.json');
    if (existsSync(testFilePath)) {
      unlinkSync(testFilePath);
    }

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: FileStorageService,
          useFactory: () =>
            new FileStorageService({
              storagePath: testStoragePath,
              flushInterval: 5000, // 5秒刷新一次，测试用
              cacheSize: 100,
            }),
        },
      ],
    }).compile();

    service = module.get<FileStorageService>(FileStorageService);
  });

  afterEach(() => {
    // 应用关闭时的清理
    service.onApplicationShutdown();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should set and get a value', () => {
    const key = 'test-key';
    const value = 'test-value';

    service.set(key, value);
    const retrievedValue = service.get(key);

    expect(retrievedValue).toBe(value);
  });

  it('should handle non-existent keys', () => {
    const nonExistentKey = 'non-existent-key';
    const value = service.get(nonExistentKey);

    expect(value).toBeNull();
  });

  it('should delete a key', () => {
    const key = 'key-to-delete';
    const value = 'value-to-delete';

    service.set(key, value);
    expect(service.get(key)).toBe(value);

    const deleted = service.delete(key);
    expect(deleted).toBe(true);
    expect(service.get(key)).toBeNull();
  });

  it('should check if a key exists', () => {
    const key = 'exists-key';
    const value = 'exists-value';

    service.set(key, value);
    expect(service.has(key)).toBe(true);

    service.delete(key);
    expect(service.has(key)).toBe(false);
  });

  it('should handle expired keys', async () => {
    const key = 'expiring-key';
    const value = 'expiring-value';
    const ttl = 1; // 1秒后过期

    service.set(key, value, ttl);
    expect(service.get(key)).toBe(value);

    // 等待过期
    await new Promise((resolve) => setTimeout(resolve, 1100));

    expect(service.get(key)).toBeNull();
    expect(service.has(key)).toBe(false);
  });

  it('should persist data to file', () => {
    const key = 'persistent-key';
    const value = 'persistent-value';

    service.set(key, value);
    service.flush();

    // 检查文件是否存在
    const filePath = join(testStoragePath, 'storage.json');
    expect(existsSync(filePath)).toBe(true);
  });

  it('should clear all data', () => {
    service.set('key1', 'value1');
    service.set('key2', 'value2');
    expect(service.size()).toBeGreaterThan(0);

    service.clear();
    expect(service.size()).toBe(0);
  });

  it('should get the correct size', () => {
    service.clear(); // 确保清空

    service.set('key1', 'value1');
    service.set('key2', 'value2');
    service.set('key3', 'value3');

    expect(service.size()).toBe(3);
  });
});

// 简单的使用示例
console.log('\n=== File Storage Service Demo ===');
const demoService = new FileStorageService({
  storagePath: join(__dirname, '../../demo-storage'),
  flushInterval: 30000,
});

// 设置一些示例数据
demoService.set('app.name', 'Edu Backend');
demoService.set('app.version', '1.0.0');
demoService.set('user.session', 'abc123xyz789', 60); // 60秒后过期

console.log('Stored app.name:', demoService.get('app.name'));
console.log('Stored app.version:', demoService.get('app.version'));
console.log('Stored user.session:', demoService.get('user.session'));
console.log('Total items stored:', demoService.size());
console.log('Is app.name exists?', demoService.has('app.name'));
console.log('Is non-existent-key exists?', demoService.has('non-existent-key'));

// 立即保存到文件
demoService.flush();
console.log('Data flushed to file successfully');

console.log('=== Demo Completed ===\n');
