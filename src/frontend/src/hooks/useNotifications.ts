import { useCallback, useState, useEffect } from 'react';
import { usePermissions } from './usePermissions';

export interface NotificationOptions {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  requireInteraction?: boolean;
}

export interface UseNotificationsReturn {
  showNotification: (options: NotificationOptions) => Promise<boolean>;
  requestPermission: () => Promise<boolean>;
  isSupported: boolean;
  permissionState: 'granted' | 'denied' | 'prompt' | 'unsupported' | 'checking' | 'https-required';
  showUnsupportedModal: boolean;
  closeUnsupportedModal: () => void;
}

export function useNotifications(): UseNotificationsReturn {
  const { notificationPermission, requestNotificationPermission } = usePermissions();
  const [showUnsupportedModal, setShowUnsupportedModal] = useState(false);

  const isSupported = 'Notification' in window;

  // Auto-detect notification support on mount
  useEffect(() => {
    if (!isSupported) {
      // Silently handle unsupported notifications
      console.info('MistikHane: Bildirimler bu cihazda desteklenmiyor');
    }
  }, [isSupported]);

  const showNotification = useCallback(async (options: NotificationOptions): Promise<boolean> => {
    if (!isSupported) {
      // Silent error - show modal instead
      setShowUnsupportedModal(true);
      return false;
    }

    // Check current permission state
    const currentPermission = Notification.permission;

    // If permission is not granted, request it
    if (currentPermission !== 'granted') {
      const granted = await requestNotificationPermission();
      if (!granted) {
        if (currentPermission === 'denied') {
          // Show modal for denied permission
          setShowUnsupportedModal(true);
        }
        return false;
      }
    }

    try {
      // Show notification with MistikHane branding
      const notification = new Notification(options.title, {
        body: options.body,
        icon: options.icon || '/assets/generated/mistik-hane-logo-transparent.dim_300x100.png',
        badge: options.badge || '/assets/generated/mistik-hane-logo-transparent.dim_300x100.png',
        tag: options.tag || 'mistikhane-notification',
        requireInteraction: options.requireInteraction || false,
      });

      // Auto-close after 5 seconds if not requiring interaction
      if (!options.requireInteraction) {
        setTimeout(() => notification.close(), 5000);
      }

      // Handle notification click
      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return true;
    } catch (error) {
      console.error('MistikHane: Bildirim gösterilemedi:', error);
      // Silent error - show modal
      setShowUnsupportedModal(true);
      return false;
    }
  }, [isSupported, requestNotificationPermission]);

  const closeUnsupportedModal = useCallback(() => {
    setShowUnsupportedModal(false);
  }, []);

  return {
    showNotification,
    requestPermission: requestNotificationPermission,
    isSupported,
    permissionState: notificationPermission.state,
    showUnsupportedModal,
    closeUnsupportedModal,
  };
}
