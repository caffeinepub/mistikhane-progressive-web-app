import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Camera, Bell, Image, AlertCircle, CheckCircle2, RefreshCw, Settings, ShieldAlert, FileImage } from 'lucide-react';
import { usePermissions, PermissionStatus } from '@/hooks/usePermissions';
import { useI18n } from '@/hooks/useI18n';

interface PermissionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  permissionType: 'camera' | 'notifications' | 'storage' | 'all';
  onPermissionGranted?: () => void;
  cameraAccessError?: 'denied' | 'unsupported' | null;
  showGalleryOption?: boolean;
  onGallerySelect?: () => void;
}

export function PermissionDialog({ 
  open, 
  onOpenChange, 
  permissionType,
  onPermissionGranted,
  cameraAccessError = null,
  showGalleryOption = false,
  onGallerySelect,
}: PermissionDialogProps) {
  const { t } = useI18n();
  const {
    cameraPermission,
    notificationPermission,
    storagePermission,
    requestCameraPermission,
    requestNotificationPermission,
    requestStoragePermission,
    checkCameraPermissionDirect,
    recheckPermissions,
    isWebView,
    isAndroid,
    isIOS,
    isHttps,
  } = usePermissions();

  const [isRequesting, setIsRequesting] = useState(false);
  const [isCheckingPermission, setIsCheckingPermission] = useState(false);

  // Automatically check if permission is already granted when dialog opens
  useEffect(() => {
    if (open && permissionType === 'camera' && !cameraAccessError) {
      setIsCheckingPermission(true);
      checkCameraPermissionDirect().then((granted) => {
        setIsCheckingPermission(false);
        if (granted && onPermissionGranted) {
          // Permission is already granted, close dialog and proceed
          onOpenChange(false);
          setTimeout(() => {
            onPermissionGranted();
          }, 100);
        }
      });
    }
  }, [open, permissionType, cameraAccessError, checkCameraPermissionDirect, onPermissionGranted, onOpenChange]);

  // Periodically recheck permissions when dialog is open (for Android WebView and iOS)
  useEffect(() => {
    if (open && (isAndroid || isIOS || isWebView) && permissionType === 'camera') {
      const recheckInterval = setInterval(async () => {
        await recheckPermissions();
        
        // If permission is now granted, auto-close and proceed
        if (cameraPermission.state === 'granted' && onPermissionGranted) {
          onOpenChange(false);
          setTimeout(() => {
            onPermissionGranted();
          }, 100);
        }
      }, 1500); // Check every 1.5 seconds for faster detection

      return () => clearInterval(recheckInterval);
    }
  }, [open, isAndroid, isIOS, isWebView, permissionType, recheckPermissions, cameraPermission.state, onPermissionGranted, onOpenChange]);

  const getPermissionIcon = (type: string) => {
    if (cameraPermission.state === 'https-required') {
      return <ShieldAlert className="h-12 w-12 text-amber-600" />;
    }
    switch (type) {
      case 'camera':
        return <Camera className="h-12 w-12 text-primary" />;
      case 'notifications':
        return <Bell className="h-12 w-12 text-primary" />;
      case 'storage':
        return <FileImage className="h-12 w-12 text-primary" />;
      default:
        return <Image className="h-12 w-12 text-primary" />;
    }
  };

  const getPermissionTitle = (type: string) => {
    if (cameraPermission.state === 'https-required') {
      return t('permissions.camera.httpsRequired');
    }
    if (cameraAccessError === 'unsupported') {
      return t('permissions.camera.unsupported');
    }
    if (cameraAccessError === 'denied') {
      return t('permissions.camera.denied');
    }
    switch (type) {
      case 'camera':
        return t('permissions.camera.title');
      case 'notifications':
        return t('permissions.notifications.title');
      case 'storage':
        return t('permissions.storage.title');
      default:
        return 'MistikHane - İzinler Gerekli';
    }
  };

  const getPermissionDescription = (type: string) => {
    if (cameraPermission.state === 'https-required') {
      return 'MistikHane kamera özelliğini kullanabilmek için güvenli bağlantı (HTTPS) gereklidir. Lütfen sayfayı HTTPS üzerinden açın veya galeriden fotoğraf seçerek devam edin.';
    }
    if (cameraAccessError === 'unsupported') {
      return 'Cihazınızda kamera bulunamadı veya kamera bu tarayıcıda desteklenmiyor. Galeriden fotoğraf seçerek MistikHane\'yi kullanmaya devam edebilirsiniz.';
    }
    if (cameraAccessError === 'denied') {
      return 'MistikHane kamera özelliğini kullanabilmek için izin gerekli. Lütfen aşağıdaki talimatları izleyerek kamera iznini etkinleştirin.';
    }
    switch (type) {
      case 'camera':
        return t('permissions.camera.description');
      case 'notifications':
        return t('permissions.notifications.description');
      case 'storage':
        return t('permissions.storage.description');
      default:
        return 'MistikHane\'nin tüm özelliklerini kullanabilmek için aşağıdaki izinlere ihtiyacımız var.';
    }
  };

  const handleRequestPermission = async () => {
    setIsRequesting(true);

    try {
      let success = false;

      if (permissionType === 'camera') {
        success = await requestCameraPermission();
      } else if (permissionType === 'notifications') {
        success = await requestNotificationPermission();
      } else if (permissionType === 'storage') {
        success = await requestStoragePermission();
      } else {
        const [cameraSuccess, notificationSuccess] = await Promise.all([
          requestCameraPermission(),
          requestNotificationPermission(),
        ]);
        success = cameraSuccess || notificationSuccess;
      }

      if (success && onPermissionGranted) {
        onOpenChange(false);
        setTimeout(() => {
          onPermissionGranted();
        }, 100);
      }
    } finally {
      setIsRequesting(false);
    }
  };

  const handleGallerySelect = () => {
    if (onGallerySelect) {
      onOpenChange(false);
      setTimeout(() => {
        onGallerySelect();
      }, 100);
    }
  };

  const renderPermissionStatus = (status: PermissionStatus, label: string) => {
    if (status.state === 'granted') {
      return (
        <div className="flex items-center gap-2 text-green-600">
          <CheckCircle2 className="h-4 w-4" />
          <span className="text-sm">{label} - İzin verildi</span>
        </div>
      );
    } else if (status.state === 'denied') {
      return (
        <div className="flex items-center gap-2 text-red-600">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">{label} - İzin reddedildi</span>
        </div>
      );
    } else if (status.state === 'unsupported') {
      return (
        <div className="flex items-center gap-2 text-gray-500">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">{label} - Desteklenmiyor</span>
        </div>
      );
    } else if (status.state === 'https-required') {
      return (
        <div className="flex items-center gap-2 text-amber-600">
          <ShieldAlert className="h-4 w-4" />
          <span className="text-sm">{label} - HTTPS gerekli</span>
        </div>
      );
    }
    return null;
  };

  const getCurrentPermission = () => {
    if (permissionType === 'camera') return cameraPermission;
    if (permissionType === 'notifications') return notificationPermission;
    if (permissionType === 'storage') return storagePermission;
    return cameraPermission; // Default for 'all'
  };

  const currentPermission = getCurrentPermission();
  const canRequestPermission = !cameraAccessError && 
                                currentPermission.state !== 'unsupported' && 
                                currentPermission.state !== 'granted' &&
                                currentPermission.state !== 'https-required';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-purple-50 to-pink-50">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            {getPermissionIcon(permissionType)}
          </div>
          <DialogTitle className="text-center text-gray-800">
            {getPermissionTitle(permissionType)}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            {getPermissionDescription(permissionType)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {isCheckingPermission && (
            <Alert className="bg-blue-50 border-blue-300">
              <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />
              <AlertDescription className="text-blue-800">
                {t('permissions.checking')}
              </AlertDescription>
            </Alert>
          )}

          {permissionType === 'all' && (
            <div className="space-y-2">
              {renderPermissionStatus(cameraPermission, 'Kamera')}
              {renderPermissionStatus(notificationPermission, 'Bildirimler')}
              {renderPermissionStatus(storagePermission, 'Dosya Erişimi')}
            </div>
          )}

          {currentPermission.state === 'granted' && !isCheckingPermission && (
            <Alert className="bg-green-50 border-green-300">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                <strong>MistikHane - İzin verildi!</strong>
                <p className="mt-2 text-sm">
                  {permissionType === 'camera' 
                    ? t('permissions.camera.granted')
                    : permissionType === 'notifications' 
                    ? t('permissions.notifications.granted')
                    : t('permissions.storage.granted')}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          {showGalleryOption && (currentPermission.state === 'unsupported' || currentPermission.state === 'https-required' || cameraAccessError) && (
            <Button
              onClick={handleGallerySelect}
              className="w-full sm:w-auto shadow-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              <FileImage className="h-4 w-4 mr-2" />
              {t('permissions.selectFromGallery')}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto bg-white/70 border-primary/30 text-gray-800 hover:bg-white"
          >
            {currentPermission.state === 'unsupported' || 
             currentPermission.state === 'https-required' || 
             cameraAccessError === 'unsupported' ? t('permissions.close') : t('permissions.cancel')}
          </Button>
          {canRequestPermission && (
            <Button
              onClick={handleRequestPermission}
              disabled={isRequesting || isCheckingPermission}
              className="w-full sm:w-auto shadow-lg"
            >
              {isRequesting ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  {t('permissions.requesting')}
                </>
              ) : (
                t('permissions.allow')
              )}
            </Button>
          )}
          {(currentPermission.state === 'denied' || cameraAccessError === 'denied' || currentPermission.state === 'granted') && (
            <Button
              onClick={handleRequestPermission}
              disabled={isRequesting || isCheckingPermission}
              variant={currentPermission.state === 'granted' ? 'default' : 'outline'}
              className={currentPermission.state === 'granted' 
                ? 'w-full sm:w-auto shadow-lg' 
                : 'w-full sm:w-auto bg-white/70 border-primary/30 text-gray-800 hover:bg-white'}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              {t('permissions.retry')}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
