import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  // Generic get method
  async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error(`Error getting ${key} from storage:`, error);
      return null;
    }
  }

  // Generic set method
  async set<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} in storage:`, error);
      return false;
    }
  }

  // Remove item
  async remove(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from storage:`, error);
      return false;
    }
  }

  // Clear all storage
  async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }

  // Get multiple items
  async getMultiple(keys: string[]): Promise<Record<string, any>> {
    try {
      const values = await AsyncStorage.multiGet(keys);
      const result: Record<string, any> = {};
      
      values.forEach(([key, value]) => {
        if (value) {
          try {
            result[key] = JSON.parse(value);
          } catch {
            result[key] = value;
          }
        }
      });
      
      return result;
    } catch (error) {
      console.error('Error getting multiple items from storage:', error);
      return {};
    }
  }

  // Set multiple items
  async setMultiple(items: Array<[string, any]>): Promise<boolean> {
    try {
      const stringifiedItems = items.map(([key, value]) => [
        key,
        JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(stringifiedItems as any);
      return true;
    } catch (error) {
      console.error('Error setting multiple items in storage:', error);
      return false;
    }
  }

  // Remove multiple items
  async removeMultiple(keys: string[]): Promise<boolean> {
    try {
      await AsyncStorage.multiRemove(keys);
      return true;
    } catch (error) {
      console.error('Error removing multiple items from storage:', error);
      return false;
    }
  }

  // Get all keys
  async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys from storage:', error);
      return [];
    }
  }

  // Specific storage methods for common data
  
  // Auth token
  async getAuthToken(): Promise<string | null> {
    return await this.get<string>('authToken');
  }

  async setAuthToken(token: string): Promise<boolean> {
    return await this.set('authToken', token);
  }

  async removeAuthToken(): Promise<boolean> {
    return await this.remove('authToken');
  }

  // User data
  async getUser(): Promise<any | null> {
    return await this.get<any>('user');
  }

  async setUser(user: any): Promise<boolean> {
    return await this.set('user', user);
  }

  async removeUser(): Promise<boolean> {
    return await this.remove('user');
  }

  // App settings
  async getSettings(): Promise<Record<string, any>> {
    return (await this.get<Record<string, any>>('appSettings')) || {};
  }

  async setSettings(settings: Record<string, any>): Promise<boolean> {
    return await this.set('appSettings', settings);
  }

  async updateSetting(key: string, value: any): Promise<boolean> {
    const settings = await this.getSettings();
    settings[key] = value;
    return await this.setSettings(settings);
  }

  // Cache management
  async cacheData(key: string, data: any, expiryMinutes?: number): Promise<boolean> {
    const cacheItem = {
      data,
      timestamp: Date.now(),
      expiry: expiryMinutes ? Date.now() + expiryMinutes * 60 * 1000 : null,
    };
    return await this.set(`cache_${key}`, cacheItem);
  }

  async getCachedData<T>(key: string): Promise<T | null> {
    const cacheItem = await this.get<{
      data: T;
      timestamp: number;
      expiry: number | null;
    }>(`cache_${key}`);

    if (!cacheItem) return null;

    // Check if cache has expired
    if (cacheItem.expiry && Date.now() > cacheItem.expiry) {
      await this.remove(`cache_${key}`);
      return null;
    }

    return cacheItem.data;
  }

  async clearCache(): Promise<boolean> {
    try {
      const keys = await this.getAllKeys();
      const cacheKeys = keys.filter((key) => key.startsWith('cache_'));
      return await this.removeMultiple(cacheKeys);
    } catch (error) {
      console.error('Error clearing cache:', error);
      return false;
    }
  }

  // Draft data (for unsaved forms)
  async saveDraft(formName: string, data: any): Promise<boolean> {
    return await this.set(`draft_${formName}`, data);
  }

  async getDraft<T>(formName: string): Promise<T | null> {
    return await this.get<T>(`draft_${formName}`);
  }

  async clearDraft(formName: string): Promise<boolean> {
    return await this.remove(`draft_${formName}`);
  }

  async clearAllDrafts(): Promise<boolean> {
    try {
      const keys = await this.getAllKeys();
      const draftKeys = keys.filter((key) => key.startsWith('draft_'));
      return await this.removeMultiple(draftKeys);
    } catch (error) {
      console.error('Error clearing drafts:', error);
      return false;
    }
  }
}

export default new StorageService();
