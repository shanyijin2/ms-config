import { CacheManager } from './CacheManager';

export function cacheFactory(): CacheManager {
  return new CacheManager('node');
}

export { CacheManager };
