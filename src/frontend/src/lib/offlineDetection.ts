// Offline detection utility for MistikHane PWA with hybrid online/offline support

export interface NetworkStatus {
  isOnline: boolean;
  effectiveType?: string;
}

export interface PendingAction {
  id: string;
  type: string;
  data: any;
  timestamp: number;
  retryCount: number;
}

const PENDING_ACTIONS_KEY = 'mistikhane_pending_actions';
const MAX_RETRY_COUNT = 3;

export function getNetworkStatus(): NetworkStatus {
  const isOnline = navigator.onLine;
  const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
  
  return {
    isOnline,
    effectiveType: connection?.effectiveType || 'unknown'
  };
}

export function addNetworkListeners(
  onOnline: () => void,
  onOffline: () => void
): () => void {
  window.addEventListener('online', onOnline);
  window.addEventListener('offline', onOffline);
  
  // Return cleanup function
  return () => {
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
  };
}

export function isServiceWorkerSupported(): boolean {
  return 'serviceWorker' in navigator;
}

export async function checkServiceWorkerStatus(): Promise<{
  registered: boolean;
  active: boolean;
}> {
  if (!isServiceWorkerSupported()) {
    return { registered: false, active: false };
  }
  
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    return {
      registered: !!registration,
      active: !!registration?.active
    };
  } catch (error) {
    console.error('Error checking service worker status:', error);
    return { registered: false, active: false };
  }
}

export async function updateServiceWorker(): Promise<boolean> {
  if (!isServiceWorkerSupported()) {
    return false;
  }
  
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      await registration.update();
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error updating service worker:', error);
    return false;
  }
}

// Pending actions management for offline sync
export function savePendingAction(action: Omit<PendingAction, 'id' | 'timestamp' | 'retryCount'>): void {
  try {
    const actions = getPendingActions();
    const newAction: PendingAction = {
      ...action,
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      retryCount: 0,
    };
    actions.push(newAction);
    localStorage.setItem(PENDING_ACTIONS_KEY, JSON.stringify(actions));
    console.log('📝 Pending action saved for offline sync:', newAction.type);
  } catch (error) {
    console.error('Error saving pending action:', error);
  }
}

export function getPendingActions(): PendingAction[] {
  try {
    const stored = localStorage.getItem(PENDING_ACTIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error getting pending actions:', error);
    return [];
  }
}

export function removePendingAction(id: string): void {
  try {
    const actions = getPendingActions();
    const filtered = actions.filter(action => action.id !== id);
    localStorage.setItem(PENDING_ACTIONS_KEY, JSON.stringify(filtered));
    console.log('✅ Pending action removed after sync:', id);
  } catch (error) {
    console.error('Error removing pending action:', error);
  }
}

export function incrementRetryCount(id: string): void {
  try {
    const actions = getPendingActions();
    const updated = actions.map(action => {
      if (action.id === id) {
        return { ...action, retryCount: action.retryCount + 1 };
      }
      return action;
    });
    localStorage.setItem(PENDING_ACTIONS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error incrementing retry count:', error);
  }
}

export function clearPendingActions(): void {
  try {
    localStorage.removeItem(PENDING_ACTIONS_KEY);
    console.log('🗑️ All pending actions cleared');
  } catch (error) {
    console.error('Error clearing pending actions:', error);
  }
}

export function shouldRetryAction(action: PendingAction): boolean {
  return action.retryCount < MAX_RETRY_COUNT;
}

// Cache management for offline data
const OFFLINE_CACHE_PREFIX = 'mistikhane_offline_';

export function cacheOfflineData(key: string, data: any): void {
  try {
    const cacheKey = `${OFFLINE_CACHE_PREFIX}${key}`;
    localStorage.setItem(cacheKey, JSON.stringify({
      data,
      timestamp: Date.now(),
    }));
    console.log('💾 Data cached for offline use:', key);
  } catch (error) {
    console.error('Error caching offline data:', error);
  }
}

export function getOfflineCache<T>(key: string): T | null {
  try {
    const cacheKey = `${OFFLINE_CACHE_PREFIX}${key}`;
    const stored = localStorage.getItem(cacheKey);
    if (!stored) return null;
    
    const parsed = JSON.parse(stored);
    return parsed.data as T;
  } catch (error) {
    console.error('Error getting offline cache:', error);
    return null;
  }
}

export function clearOfflineCache(key?: string): void {
  try {
    if (key) {
      const cacheKey = `${OFFLINE_CACHE_PREFIX}${key}`;
      localStorage.removeItem(cacheKey);
    } else {
      // Clear all offline cache
      const keys = Object.keys(localStorage);
      keys.forEach(k => {
        if (k.startsWith(OFFLINE_CACHE_PREFIX)) {
          localStorage.removeItem(k);
        }
      });
    }
    console.log('🗑️ Offline cache cleared:', key || 'all');
  } catch (error) {
    console.error('Error clearing offline cache:', error);
  }
}

