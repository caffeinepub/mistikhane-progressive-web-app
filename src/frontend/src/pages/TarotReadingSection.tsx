import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Camera, Upload, Sparkles, Loader2, AlertCircle, RefreshCw, X, ArrowLeft } from 'lucide-react';
import { useCamera } from '@/camera/useCamera';
import { useTarotReading } from '@/hooks/useQueries';
import { usePermissions } from '@/hooks/usePermissions';
import { PermissionDialog } from '@/components/PermissionDialog';
import { Progress } from '@/components/ui/progress';
import { validateTarotImage, preloadModels } from '@/lib/imageValidation';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const CAMERA_TIMEOUT_MS = 5000;

interface TarotReadingSectionProps {
  onBackToHome: () => void;
}

export function TarotReadingSection({ onBackToHome }: TarotReadingSectionProps) {
  const [photos, setPhotos] = useState<File[]>([]);
  const [showCamera, setShowCamera] = useState(false);
  const [reading, setReading] = useState<any>(null);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [cameraInitializing, setCameraInitializing] = useState(false);
  const [cameraTimeout, setCameraTimeout] = useState(false);
  const [initProgress, setInitProgress] = useState(0);
  const [cameraAccessError, setCameraAccessError] = useState<'denied' | 'unsupported' | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { cameraPermission, isWebView, isAndroid, isMobile, checkCameraPermissionDirect } = usePermissions();

  const { 
    isActive, 
    isSupported, 
    error: cameraError, 
    startCamera, 
    stopCamera, 
    capturePhoto,
    retry,
    videoRef, 
    canvasRef 
  } = useCamera({ facingMode: isMobile ? 'environment' : 'user' });

  const { mutate: generateReading, isPending, error: readingError } = useTarotReading();

  // Require at least 1 photo for analysis
  const canAnalyze = photos.length >= 1;

  useEffect(() => {
    preloadModels().catch(error => {
      console.error('Failed to preload models:', error);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (cameraInitializing && !isActive && !cameraError) {
      setInitProgress(0);
      let progress = 0;
      const progressStep = 2;
      progressIntervalRef.current = setInterval(() => {
        progress += progressStep;
        if (progress <= 100) {
          setInitProgress(progress);
        }
      }, 100);

      timeoutRef.current = setTimeout(() => {
        if (!isActive) {
          setCameraTimeout(true);
          setCameraInitializing(false);
          stopCamera();
          if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
          }
        }
      }, CAMERA_TIMEOUT_MS);
    } else if (isActive) {
      setCameraInitializing(false);
      setCameraTimeout(false);
      setCameraAccessError(null);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      setInitProgress(100);
    } else if (cameraError) {
      setCameraInitializing(false);
      
      if (cameraError.type === 'not-found' || cameraError.type === 'not-supported') {
        setCameraAccessError('unsupported');
      } else if (cameraError.type === 'permission') {
        setCameraAccessError('denied');
      }
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    }
  }, [cameraInitializing, isActive, cameraError, stopCamera]);

  const handleCameraClick = async () => {
    if (isSupported === false || cameraPermission.state === 'unsupported') {
      setCameraAccessError('unsupported');
      setShowPermissionDialog(true);
      return;
    }

    setShowCamera(true);
    setCameraInitializing(true);
    setCameraTimeout(false);
    setCameraAccessError(null);
    setValidationError(null);
    const success = await startCamera();
    
    if (!success) {
      setCameraInitializing(false);
      if (cameraError) {
        if (cameraError.type === 'not-found' || cameraError.type === 'not-supported') {
          setCameraAccessError('unsupported');
          setShowPermissionDialog(true);
        } else if (cameraError.type === 'permission') {
          setCameraAccessError('denied');
          setShowPermissionDialog(true);
        }
      }
    }
  };

  const handleCameraCapture = async () => {
    const photo = await capturePhoto();
    if (photo && photos.length < 3) {
      setIsValidating(true);
      setValidationError(null);
      
      const validation = await validateTarotImage(photo);
      setIsValidating(false);
      
      if (validation.valid) {
        console.log(`✓ Tarot kartı fotoğrafı uygun (${validation.confidence}% güven), ekleniyor...`);
        setPhotos([...photos, photo]);
        
        if (photos.length >= 0) {
          stopCamera();
          setShowCamera(false);
          setCameraInitializing(false);
        }
      } else {
        setValidationError('⚠️ Tarot kartı algılanamadı!\n\nLütfen tarot kartının net bir şekilde göründüğü bir fotoğraf çekin. Kart iyi aydınlatılmış olmalı ve fotoğrafta açıkça görünmelidir.');
        setShowValidationModal(true);
      }
    }
  };

  const handleCancelCamera = () => {
    stopCamera();
    setShowCamera(false);
    setCameraInitializing(false);
    setCameraTimeout(false);
    setCameraAccessError(null);
    setValidationError(null);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  };

  const handleRetryCamera = async () => {
    setCameraTimeout(false);
    setCameraAccessError(null);
    setValidationError(null);
    setCameraInitializing(true);
    const success = await retry();
    if (!success) {
      setCameraInitializing(false);
      if (cameraError) {
        if (cameraError.type === 'not-found' || cameraError.type === 'not-supported') {
          setCameraAccessError('unsupported');
          setShowPermissionDialog(true);
        } else if (cameraError.type === 'permission') {
          setCameraAccessError('denied');
          setShowPermissionDialog(true);
        }
      }
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) {
      console.log('Dosya seçimi iptal edildi');
      return;
    }
    
    const remaining = 3 - photos.length;
    const filesToValidate = files.slice(0, remaining);
    
    setIsValidating(true);
    setValidationError(null);
    
    const validatedPhotos: File[] = [];
    for (const file of filesToValidate) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        setValidationError('⚠️ Geçersiz dosya türü!\n\nLütfen sadece görsel dosyaları (JPG, PNG, vb.) yükleyin.');
        setShowValidationModal(true);
        break;
      }
      
      const validation = await validateTarotImage(file);
      if (validation.valid) {
        console.log(`✓ Tarot kartı fotoğrafı uygun (${validation.confidence}% güven), ekleniyor...`);
        validatedPhotos.push(file);
      } else {
        setValidationError('⚠️ Tarot kartı algılanamadı!\n\nLütfen tarot kartının net bir şekilde göründüğü bir fotoğraf yükleyin. Kart iyi aydınlatılmış olmalı ve fotoğrafta açıkça görünmelidir.');
        setShowValidationModal(true);
        break;
      }
    }
    
    setIsValidating(false);
    
    if (validatedPhotos.length > 0) {
      setPhotos([...photos, ...validatedPhotos]);
    }
    
    // Reset input value to allow selecting the same file again
    e.target.value = '';
  };

  const handleGalleryClick = () => {
    setValidationError(null);
    if (fileInputRef.current) {
      // Trigger click on file input
      fileInputRef.current.click();
    }
  };

  const handleGenerateReading = () => {
    if (!canAnalyze) {
      setValidationError('⚠️ Yetersiz fotoğraf!\n\nTarot falı analizi için en az 1 kart fotoğrafı yüklemeniz gerekmektedir. Lütfen kart fotoğrafı yükleyin.');
      setShowValidationModal(true);
      return;
    }
    
    setValidationError(null);
    generateReading(
      { photos },
      {
        onSuccess: (data) => {
          setReading(data);
        },
        onError: (error: any) => {
          const errorMessage = error.message || 'Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.';
          setValidationError(errorMessage);
          setShowValidationModal(true);
        }
      }
    );
  };

  const handleReset = () => {
    setPhotos([]);
    setReading(null);
    setShowCamera(false);
    setCameraInitializing(false);
    setCameraTimeout(false);
    setCameraAccessError(null);
    setValidationError(null);
    if (isActive) stopCamera();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
  };

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100"></div>
      
      <div className="fixed inset-0 z-0 opacity-20">
        <img 
          src="/assets/generated/hero-background.dim_1200x800.png" 
          alt="Background" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={onBackToHome}
            className="bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Ana Sayfa
          </Button>
        </div>

        <div className="text-center space-y-2 bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-primary/30 shadow-2xl">
          <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <img 
              src="/assets/generated/tarot-reading-icon-transparent.dim_200x200.png" 
              alt="Tarot Falı" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
            Tarot Falı
          </h1>
          <p className="text-gray-700 text-lg">Kartların gizemli mesajlarını keşfedin</p>
        </div>

        {!reading ? (
          <>
            {isPending ? (
              <AnalysisLoadingAnimation message="Tarot falınız analiz ediliyor" />
            ) : (
              <Card className="bg-gradient-to-br from-purple-50/90 to-indigo-50/90 backdrop-blur-md border-2 border-primary/30 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-gray-800">Tarot Kartı Fotoğrafı Yükleyin</CardTitle>
                  <CardDescription className="text-gray-600">
                    En az 1, en fazla 3 tarot kartı fotoğrafı yükleyin
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isValidating && (
                    <Alert className="bg-blue-50 border-blue-300">
                      <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                      <AlertDescription className="text-blue-800">
                        Görsel analizi yapılıyor...
                      </AlertDescription>
                    </Alert>
                  )}

                  {photos.length < 3 && !showCamera && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        className="h-32 flex flex-col gap-2 bg-white/70 backdrop-blur-sm border-2 border-primary/30 hover:bg-white hover:border-primary/50 hover:shadow-xl text-gray-800 transition-all"
                        onClick={handleCameraClick}
                        disabled={isSupported === false || cameraPermission.state === 'unsupported' || isValidating}
                      >
                        <Camera className="h-8 w-8" />
                        <span>Kamera ile Çek</span>
                        {(isSupported === false || cameraPermission.state === 'unsupported') && (
                          <span className="text-xs text-gray-500">Desteklenmiyor</span>
                        )}
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="h-32 flex flex-col gap-2 bg-white/70 backdrop-blur-sm border-2 border-primary/30 hover:bg-white hover:border-primary/50 hover:shadow-xl text-gray-800 transition-all"
                        onClick={handleGalleryClick}
                        disabled={isValidating}
                      >
                        <Upload className="h-8 w-8" />
                        <span>Galeriden Seç</span>
                      </Button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,image/jpeg,image/jpg,image/png,image/webp"
                        multiple
                        className="hidden"
                        onChange={handleFileUpload}
                        aria-label="Galeri fotoğrafı seç"
                      />
                    </div>
                  )}

                  {showCamera && (
                    <div className="space-y-3">
                      {cameraInitializing && !isActive ? (
                        <Alert className="bg-blue-50 border-blue-300">
                          <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                          <AlertDescription className="text-blue-800">
                            <div className="space-y-3">
                              <p className="font-semibold">Kamera başlatılıyor...</p>
                              <Progress value={initProgress} className="h-2" />
                              <p className="text-xs text-blue-600">
                                Lütfen bekleyin, kamera hazırlanıyor
                              </p>
                              <div className="flex gap-2 mt-3">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={handleCancelCamera}
                                  className="bg-white"
                                >
                                  <X className="h-3 w-3 mr-1" />
                                  İptal Et
                                </Button>
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ) : cameraTimeout ? (
                        <Alert className="bg-amber-50 border-amber-300">
                          <AlertCircle className="h-4 w-4 text-amber-600" />
                          <AlertDescription className="text-amber-800">
                            <div className="space-y-3">
                              <p className="font-semibold">Kamera başlatılamadı</p>
                              <p className="text-sm">
                                Kamera uzun süre açılamadı. Lütfen tekrar deneyin veya galeriden fotoğraf seçin.
                              </p>
                              <div className="flex gap-2 mt-3">
                                <Button 
                                  size="sm" 
                                  variant="default" 
                                  onClick={handleRetryCamera}
                                >
                                  <RefreshCw className="h-3 w-3 mr-1" />
                                  Yeniden Dene
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    handleCancelCamera();
                                    handleGalleryClick();
                                  }}
                                  className="bg-white"
                                >
                                  <Upload className="h-3 w-3 mr-1" />
                                  Galeriden Seç
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  onClick={handleCancelCamera}
                                >
                                  Kapat
                                </Button>
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ) : isActive ? (
                        <>
                          <div className="relative rounded-lg overflow-hidden bg-black aspect-video shadow-2xl border-2 border-primary/30">
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              muted
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <canvas ref={canvasRef} className="hidden" />
                          <div className="flex gap-2">
                            <Button 
                              onClick={handleCameraCapture} 
                              className="flex-1 shadow-lg"
                              disabled={isValidating}
                            >
                              {isValidating ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Analiz ediliyor...
                                </>
                              ) : (
                                <>
                                  <Camera className="h-4 w-4 mr-2" />
                                  Fotoğraf Çek ({photos.length}/3)
                                </>
                              )}
                            </Button>
                            <Button variant="outline" onClick={handleCancelCamera} className="bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white">
                              İptal
                            </Button>
                          </div>
                        </>
                      ) : cameraError ? (
                        <Alert className="bg-red-50 border-red-300">
                          <AlertCircle className="h-4 w-4 text-red-600" />
                          <AlertDescription className="text-red-800">
                            <div className="space-y-3">
                              <p className="font-semibold">Kamera hatası</p>
                              <p className="text-sm">{cameraError.message}</p>
                              <div className="flex gap-2 mt-3">
                                <Button 
                                  size="sm" 
                                  variant="default" 
                                  onClick={handleRetryCamera}
                                >
                                  <RefreshCw className="h-3 w-3 mr-1" />
                                  Yeniden Dene
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={() => setShowPermissionDialog(true)}
                                  className="bg-white"
                                >
                                  Yardım
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    handleCancelCamera();
                                    handleGalleryClick();
                                  }}
                                  className="bg-white"
                                >
                                  <Upload className="h-3 w-3 mr-1" />
                                  Galeriden Seç
                                </Button>
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ) : null}
                    </div>
                  )}

                  {photos.length > 0 && (
                    <div className="space-y-3">
                      <Label className="text-gray-800">Yüklenen Fotoğraflar ({photos.length}/3)</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {photos.map((photo, idx) => (
                          <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border-2 border-primary/30 shadow-lg">
                            <img
                              src={URL.createObjectURL(photo)}
                              alt={`Tarot ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      {photos.length < 1 && (
                        <Alert className="bg-amber-50 border-amber-300">
                          <AlertCircle className="h-4 w-4 text-amber-600" />
                          <AlertDescription className="text-amber-800">
                            <p className="text-sm font-semibold">
                              Analiz için en az 1 tarot kartı fotoğrafı gereklidir. ({photos.length}/1)
                            </p>
                          </AlertDescription>
                        </Alert>
                      )}
                      <div className="flex gap-2">
                        <Button 
                          onClick={handleGenerateReading} 
                          disabled={!canAnalyze || isPending}
                          className="flex-1 shadow-lg"
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          Falıma Bak
                        </Button>
                        <Button variant="outline" onClick={handleReset} className="bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white">
                          Sıfırla
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-indigo-50/90 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                Tarot Falı Yorumunuz
              </CardTitle>
              <CardDescription className="text-gray-600">
                {photos.length} kart analizi
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all">
                <p className="text-base md:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
                  {reading.fortunes[0]}
                </p>
              </div>
              <Button onClick={handleReset} variant="outline" className="w-full bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white">
                Yeni Fal Baktır
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <PermissionDialog
        open={showPermissionDialog}
        onOpenChange={setShowPermissionDialog}
        permissionType="camera"
        cameraAccessError={cameraAccessError}
        showGalleryOption={true}
        onGallerySelect={handleGalleryClick}
        onPermissionGranted={() => {
          setShowPermissionDialog(false);
          setShowCamera(true);
          setCameraInitializing(true);
          setCameraAccessError(null);
          startCamera();
        }}
      />

      <Dialog open={showValidationModal} onOpenChange={setShowValidationModal}>
        <DialogContent className="bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-300 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-800">
              <AlertCircle className="h-5 w-5" />
              MistikHane - Uyarı
            </DialogTitle>
            <DialogDescription className="text-red-700 text-base whitespace-pre-line">
              {validationError}
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 mt-4">
            <Button 
              onClick={() => setShowValidationModal(false)}
              className="flex-1"
            >
              Tamam
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
