import { useState, useEffect, useCallback, useRef } from 'react';

export type PermissionType = 'camera' | 'notifications' | 'storage';

export interface PermissionStatus {
  state: 'granted' | 'denied' | 'prompt' | 'unsupported' | 'checking' | 'https-required';
  error?: string;
}

export interface UsePermissionsReturn {
  cameraPermission: PermissionStatus;
  notificationPermission: PermissionStatus;
  storagePermission: PermissionStatus;
  requestCameraPermission: () => Promise<boolean>;
  requestNotificationPermission: () => Promise<boolean>;
  requestStoragePermission: () => Promise<boolean>;
  checkAllPermissions: () => Promise<void>;
  checkCameraPermissionDirect: () => Promise<boolean>;
  recheckPermissions: () => Promise<void>;
  isWebView: boolean;
  isAndroid: boolean;
  isIOS: boolean;
  isMobile: boolean;
  isHttps: boolean;
}

// Detect if running in Android WebView or other non-standard browser contexts
function detectWebView(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  const isAndroid = /android/.test(ua);
  const isIOS = /iphone|ipad|ipod/.test(ua);
  
  // Android WebView detection
  const isAndroidWebView = /wv|webview/.test(ua) || 
                           (isAndroid && !/chrome\/[.0-9]* mobile safari/.test(ua));
  
  // iOS WebView detection (in-app browser)
  const isIOSWebView = isIOS && !/(safari|crios|fxios)/i.test(ua);
  
  // Additional checks for WebView
  const hasNativeInterface = !!(window as any).Android || 
                             !!(window as any).webkit?.messageHandlers;
  
  return isAndroidWebView || isIOSWebView || hasNativeInterface;
}

function detectAndroid(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  return /android/.test(ua);
}

function detectIOS(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  return /iphone|ipad|ipod/.test(ua);
}

function detectMobile(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(ua);
}

function isHttpsConnection(): boolean {
  return window.location.protocol === 'https:' || 
         window.location.hostname === 'localhost' || 
         window.location.hostname === '127.0.0.1';
}

export function usePermissions(): UsePermissionsReturn {
  const [cameraPermission, setCameraPermission] = useState<PermissionStatus>({ state: 'checking' });
  const [notificationPermission, setNotificationPermission] = useState<PermissionStatus>({ state: 'checking' });
  const [storagePermission, setStoragePermission] = useState<PermissionStatus>({ state: 'granted' });
  const [isWebView] = useState(detectWebView());
  const [isAndroid] = useState(detectAndroid());
  const [isIOS] = useState(detectIOS());
  const [isMobile] = useState(detectMobile());
  const [isHttps] = useState(isHttpsConnection());
  const recheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Check if browser supports permissions API
  const supportsPermissionsAPI = 'permissions' in navigator;
  const supportsNotifications = 'Notification' in window;
  const supportsMediaDevices = 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices;

  // Direct check for camera permission by attempting to access it with minimal constraints
  const checkCameraPermissionDirect = useCallback(async (): Promise<boolean> => {
    // Check HTTPS requirement first
    if (!isHttps) {
      setCameraPermission({ 
        state: 'https-required', 
        error: 'MistikHane kamera özelliğini kullanabilmek için güvenli bağlantı (HTTPS) gereklidir.' 
      });
      return false;
    }

    if (!supportsMediaDevices) {
      setCameraPermission({ state: 'unsupported', error: 'MistikHane: Kamera bu cihazda desteklenmiyor' });
      return false;
    }

    try {
      // Try to enumerate devices first (faster check)
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasCamera = devices.some(device => device.kind === 'videoinput');
      
      if (!hasCamera) {
        setCameraPermission({ state: 'unsupported', error: 'MistikHane: Kamera bulunamadı' });
        return false;
      }

      // Try to get camera stream with ultra-low resolution for fastest initialization
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 160 }, 
          height: { ideal: 120 },
          frameRate: { ideal: 10 }
        },
        audio: false
      });
      
      // Permission granted - stop the stream immediately
      stream.getTracks().forEach(track => track.stop());
      setCameraPermission({ state: 'granted' });
      return true;
    } catch (error: any) {
      // Distinguish between different error types
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        setCameraPermission({ state: 'denied', error: 'MistikHane: Kamera izni reddedildi' });
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        setCameraPermission({ state: 'unsupported', error: 'MistikHane: Kamera bulunamadı' });
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        setCameraPermission({ state: 'denied', error: 'MistikHane: Kamera başka bir uygulama tarafından kullanılıyor' });
      } else if (error.name === 'SecurityError') {
        setCameraPermission({ 
          state: 'https-required', 
          error: 'MistikHane: Güvenlik nedeniyle kamera erişimi engellendi. Güvenli bağlantı (HTTPS) gereklidir.' 
        });
      } else {
        setCameraPermission({ state: 'prompt' });
      }
      return false;
    }
  }, [supportsMediaDevices, isHttps]);

  // Check camera permission without actually requesting access
  const checkCameraPermission = useCallback(async (): Promise<PermissionStatus> => {
    // Check HTTPS requirement first
    if (!isHttps) {
      return { 
        state: 'https-required', 
        error: 'MistikHane kamera özelliğini kullanabilmek için güvenli bağlantı (HTTPS) gereklidir.' 
      };
    }

    if (!supportsMediaDevices) {
      return { state: 'unsupported', error: 'MistikHane: Kamera bu cihazda desteklenmiyor' };
    }

    // First, check if devices are available
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasCamera = devices.some(device => device.kind === 'videoinput');
      
      if (!hasCamera) {
        return { state: 'unsupported', error: 'MistikHane: Kamera bulunamadı' };
      }
    } catch (error) {
      // If we can't enumerate devices, continue with other checks
    }

    // In Android WebView or iOS, try to detect permission status with minimal probe
    if ((isAndroid || isIOS) && (isWebView || isMobile)) {
      try {
        // Ultra-quick probe with minimal constraints
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 1, height: 1 },
          audio: false
        });
        stream.getTracks().forEach(track => track.stop());
        return { state: 'granted' };
      } catch (error: any) {
        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
          return { state: 'denied', error: 'MistikHane: Kamera izni reddedildi' };
        } else if (error.name === 'SecurityError') {
          return { 
            state: 'https-required', 
            error: 'MistikHane: Güvenlik nedeniyle kamera erişimi engellendi. Güvenli bağlantı (HTTPS) gereklidir.' 
          };
        }
        return { state: 'prompt' };
      }
    }

    // Try Permissions API if available (not supported in iOS Safari)
    if (supportsPermissionsAPI && !isWebView && !isIOS) {
      try {
        const result = await navigator.permissions.query({ name: 'camera' as PermissionName });
        return { state: result.state as 'granted' | 'denied' | 'prompt' };
      } catch (error) {
        // Permission API might not support camera query in some browsers
      }
    }

    // Default to prompt state
    return { state: 'prompt' };
  }, [supportsMediaDevices, supportsPermissionsAPI, isWebView, isAndroid, isIOS, isMobile, isHttps]);

  // Check notification permission
  const checkNotificationPermission = useCallback(async (): Promise<PermissionStatus> => {
    if (!supportsNotifications) {
      return { state: 'unsupported', error: 'MistikHane: Bildirimler bu cihazda desteklenmiyor' };
    }

    try {
      const permission = Notification.permission;
      if (permission === 'granted') {
        return { state: 'granted' };
      } else if (permission === 'denied') {
        return { state: 'denied', error: 'MistikHane: Bildirim izni reddedildi' };
      }
      return { state: 'prompt' };
    } catch (error) {
      return { state: 'unsupported', error: 'MistikHane: Bildirim izni kontrol edilemedi' };
    }
  }, [supportsNotifications]);

  // Check storage permission (file input is generally allowed)
  const checkStoragePermission = useCallback(async (): Promise<PermissionStatus> => {
    // File input doesn't require explicit permission in browsers
    // It's handled by the file picker dialog
    return { state: 'granted' };
  }, []);

  // Request camera permission with ultra-fast initialization and robust error handling
  const requestCameraPermission = useCallback(async (): Promise<boolean> => {
    // Check HTTPS requirement first
    if (!isHttps) {
      setCameraPermission({ 
        state: 'https-required', 
        error: 'MistikHane kamera özelliğini kullanabilmek için güvenli bağlantı (HTTPS) gereklidir.' 
      });
      return false;
    }

    if (!supportsMediaDevices) {
      setCameraPermission({ state: 'unsupported', error: 'MistikHane: Kamera bu cihazda desteklenmiyor' });
      return false;
    }

    try {
      setCameraPermission({ state: 'checking' });
      
      // Try to request camera access with ultra-low resolution for fastest initialization
      let stream: MediaStream | null = null;
      
      try {
        // Primary attempt: Use minimal constraints with ultra-low resolution for instant initialization
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: isMobile ? 'environment' : 'user',
            width: { ideal: 160 },
            height: { ideal: 120 },
            frameRate: { ideal: 10 }
          },
          audio: false
        });
      } catch (primaryError: any) {
        // Fallback 1: Try without facingMode constraint
        try {
          stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
              width: { ideal: 160 }, 
              height: { ideal: 120 },
              frameRate: { ideal: 10 }
            },
            audio: false
          });
        } catch (fallbackError: any) {
          // Fallback 2: Try with basic video constraint
          try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          } catch (finalError: any) {
            throw finalError;
          }
        }
      }
      
      if (stream) {
        // Stop the stream immediately - we just needed to check permission
        stream.getTracks().forEach(track => track.stop());
        setCameraPermission({ state: 'granted' });
        return true;
      }
      
      throw new Error('MistikHane: Kamera akışı alınamadı');
    } catch (error: any) {
      let errorMessage = 'MistikHane: Kamera izni alınamadı';
      let errorState: 'denied' | 'unsupported' | 'https-required' = 'denied';
      
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        if (isWebView && isAndroid) {
          errorMessage = 'MistikHane: Kamera erişimi reddedildi. Lütfen Android ayarlarından MistikHane uygulamasına kamera iznini verin.';
        } else if (isIOS) {
          errorMessage = 'MistikHane: Kamera erişimi reddedildi. Lütfen iOS ayarlarından MistikHane için kamera iznini etkinleştirin.';
        } else {
          errorMessage = 'MistikHane: Kamera erişimi reddedildi. Lütfen tarayıcı ayarlarından MistikHane için kamera iznini etkinleştirin.';
        }
        errorState = 'denied';
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        errorMessage = 'MistikHane: Kamera bulunamadı. Cihazınızda kamera olduğundan emin olun.';
        errorState = 'unsupported';
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        errorMessage = 'MistikHane: Kamera başka bir uygulama tarafından kullanılıyor. Lütfen diğer uygulamaları kapatın ve tekrar deneyin.';
        errorState = 'denied';
      } else if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
        errorMessage = 'MistikHane: Kamera ayarları desteklenmiyor. Lütfen tekrar deneyin.';
        errorState = 'unsupported';
      } else if (error.name === 'TypeError') {
        errorMessage = 'MistikHane: Kamera erişimi desteklenmiyor. Lütfen farklı bir tarayıcı deneyin.';
        errorState = 'unsupported';
      } else if (error.name === 'SecurityError') {
        errorMessage = 'MistikHane: Güvenlik nedeniyle kamera erişimi engellendi. Güvenli bağlantı (HTTPS) gereklidir.';
        errorState = 'https-required';
      }
      
      setCameraPermission({ state: errorState, error: errorMessage });
      return false;
    }
  }, [supportsMediaDevices, isWebView, isAndroid, isIOS, isMobile, isHttps]);

  // Request notification permission with better error handling
  const requestNotificationPermission = useCallback(async (): Promise<boolean> => {
    if (!supportsNotifications) {
      setNotificationPermission({ 
        state: 'unsupported', 
        error: 'MistikHane: Bildirimler bu cihazda desteklenmiyor' 
      });
      return false;
    }

    try {
      setNotificationPermission({ state: 'checking' });
      
      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        setNotificationPermission({ state: 'granted' });
        return true;
      } else if (permission === 'denied') {
        setNotificationPermission({ 
          state: 'denied', 
          error: 'MistikHane: Bildirim izni reddedildi. Lütfen tarayıcı ayarlarından MistikHane için bildirim iznini etkinleştirin.' 
        });
        return false;
      } else {
        // 'default' state - user dismissed the dialog
        setNotificationPermission({ 
          state: 'prompt', 
          error: 'MistikHane: Bildirim izni verilmedi. Lütfen tekrar deneyin.' 
        });
        return false;
      }
    } catch (error) {
      setNotificationPermission({ 
        state: 'unsupported', 
        error: 'MistikHane: Bildirim izni alınamadı. Bu özellik tarayıcınızda desteklenmiyor olabilir.' 
      });
      return false;
    }
  }, [supportsNotifications]);

  // Request storage permission (no-op for browsers)
  const requestStoragePermission = useCallback(async (): Promise<boolean> => {
    setStoragePermission({ state: 'granted' });
    return true;
  }, []);

  // Check all permissions on mount
  const checkAllPermissions = useCallback(async () => {
    const [camera, notification, storage] = await Promise.all([
      checkCameraPermission(),
      checkNotificationPermission(),
      checkStoragePermission(),
    ]);

    setCameraPermission(camera);
    setNotificationPermission(notification);
    setStoragePermission(storage);
  }, [checkCameraPermission, checkNotificationPermission, checkStoragePermission]);

  // Recheck permissions (useful after user grants permission in settings)
  const recheckPermissions = useCallback(async () => {
    await checkAllPermissions();
  }, [checkAllPermissions]);

  useEffect(() => {
    checkAllPermissions();

    // Listen for permission changes (if supported)
    if (supportsPermissionsAPI && !isWebView && !isIOS) {
      const setupPermissionListener = async () => {
        try {
          const cameraPermissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
          cameraPermissionStatus.addEventListener('change', () => {
            setCameraPermission({ state: cameraPermissionStatus.state as 'granted' | 'denied' | 'prompt' });
          });
        } catch (error) {
          // Permission listener not supported
        }
      };
      setupPermissionListener();
    }

    // For Android WebView and iOS, periodically recheck permissions when app becomes visible
    if ((isAndroid || isIOS) && (isWebView || isMobile)) {
      const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          // Recheck permissions after a short delay when app becomes visible
          setTimeout(() => {
            recheckPermissions();
          }, 300);
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);

      return () => {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    }
  }, [checkAllPermissions, supportsPermissionsAPI, isWebView, isAndroid, isIOS, isMobile, recheckPermissions]);

  return {
    cameraPermission,
    notificationPermission,
    storagePermission,
    requestCameraPermission,
    requestNotificationPermission,
    requestStoragePermission,
    checkAllPermissions,
    checkCameraPermissionDirect,
    recheckPermissions,
    isWebView,
    isAndroid,
    isIOS,
    isMobile,
    isHttps,
  };
}
