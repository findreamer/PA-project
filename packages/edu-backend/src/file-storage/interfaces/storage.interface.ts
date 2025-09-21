/**
 * 存储项接口定义
 */
export interface StorageItem {
  key: string;
  value: string;
  expireAt?: number; // 过期时间戳，可选
}

/**
 * 文件存储配置接口
 */
export interface FileStorageConfig {
  storagePath: string;
  flushInterval: number; // 自动刷新到文件的间隔时间（毫秒）
  cacheSize: number; // 内存中缓存的最大项目数
}
