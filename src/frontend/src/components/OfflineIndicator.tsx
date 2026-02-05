import { useEffect, useState } from 'react';
import { WifiOff, Wifi, RefreshCw } from 'lucide-react';
import { getNetworkStatus, addNetworkListeners, getPendingActions } from '@/lib/offlineDetection';
import { useOfflineSync } from '@/hooks/useOfflineSync';
import { useI18n } from '@/hooks/useI18n';

export function OfflineIndicator() {
  const { t } = useI18n();
  const [isOnline, setIsOnline] = useState(getNetworkStatus().isOnline);
  const [showBanner, setShowBanner] = useState(false);
  const [justCameOnline, setJustCameOnline] = useState(false);
  const { isSyncing, pendingCount, syncNow } = useOfflineSync();

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setJustCameOnline(true);
      setShowBanner(true);
      
      // Hide success banner after 5 seconds
      setTimeout(() => {
        setShowBanner(false);
        setJustCameOnline(false);
      }, 5000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowBanner(true);
      setJustCameOnline(false);
    };

    const cleanup = addNetworkListeners(handleOnline, handleOffline);

    // Check initial status
    const status = getNetworkStatus();
    if (!status.isOnline) {
      setShowBanner(true);
    }

    return cleanup;
  }, []);

  // Show banner if offline or if syncing
  const shouldShow = showBanner || (!isOnline && !justCameOnline) || isSyncing;

  if (!shouldShow) return null;

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-full shadow-lg transition-all duration-300 backdrop-blur-sm ${
        isOnline
          ? 'bg-green-500/90 text-white'
          : 'bg-orange-500/90 text-white'
      }`}
    >
      {isSyncing ? (
        <>
          <RefreshCw className="w-5 h-5 animate-spin" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{t('offline.syncing')}</span>
            {pendingCount > 0 && (
              <span className="text-xs opacity-90">{pendingCount} {t('offline.pendingActions')}</span>
            )}
          </div>
        </>
      ) : isOnline ? (
        <>
          <Wifi className="w-5 h-5" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{t('offline.online')}</span>
            {justCameOnline && (
              <span className="text-xs opacity-90">{t('offline.reconnected')}</span>
            )}
          </div>
        </>
      ) : (
        <>
          <WifiOff className="w-5 h-5" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{t('offline.offline')}</span>
            <span className="text-xs opacity-90">{t('offline.cacheMode')}</span>
          </div>
        </>
      )}
    </div>
  );
}
