import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Sparkles, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { usePalmReading } from '@/hooks/useQueries';
import { validatePalmImage, preloadModels } from '@/lib/imageValidation';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type HandType = 'right' | 'left';

interface PalmReadingSectionProps {
  onBackToHome: () => void;
}

export function PalmReadingSection({ onBackToHome }: PalmReadingSectionProps) {
  const [handType, setHandType] = useState<HandType>('right');
  const [photo, setPhoto] = useState<File | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: generateReading, isPending, error: readingError } = usePalmReading();

  const canAnalyze = photo !== null;

  useEffect(() => {
    preloadModels().catch(error => {
      console.error('Failed to preload models:', error);
    });
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) {
      console.log('Dosya seçimi iptal edildi');
      return;
    }
    
    const file = files[0];
    
    setIsValidating(true);
    setValidationError(null);
    
    if (!file.type.startsWith('image/')) {
      setValidationError('⚠️ Geçersiz dosya türü!\n\nLütfen sadece görsel dosyaları (JPG, PNG, vb.) yükleyin.');
      setShowValidationModal(true);
      setIsValidating(false);
      e.target.value = '';
      return;
    }
    
    const validation = await validatePalmImage(file);
    setIsValidating(false);
    
    if (validation.valid) {
      console.log(`✓ El fotoğrafı uygun (${validation.confidence}% güven), ekleniyor...`);
      setPhoto(file);
    } else {
      setValidationError(`⚠️ ${validation.reason}\n\nAvuç içinizin veya elinizin net bir şekilde göründüğü bir fotoğraf yükleyin. Eliniz iyi aydınlatılmış olmalı ve fotoğrafta açıkça görünmelidir.`);
      setShowValidationModal(true);
    }
    
    e.target.value = '';
  };

  const handleMediaSelect = () => {
    setValidationError(null);
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleGenerateReading = () => {
    if (!canAnalyze) {
      setValidationError('⚠️ Analiz için geçerli bir el fotoğrafı gereklidir.\n\nLütfen önce bir el fotoğrafı yükleyin.');
      setShowValidationModal(true);
      return;
    }
    
    setValidationError(null);
    generateReading(
      { photos: [photo!], handType },
      {
        onSuccess: (data) => {
          // Combine all fortunes into single unified text
          const unifiedText = data.fortunes.join(' ');
          setReading(unifiedText);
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
    setPhoto(null);
    setReading(null);
    setValidationError(null);
  };

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-pink-100 via-purple-50 to-lavender-100"></div>
      
      <div className="fixed inset-0 z-0 opacity-20">
        <img 
          src="/assets/generated/hero-background.dim_1200x800.png" 
          alt="Background" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-6 p-4">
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
              src="/assets/generated/palm-reading-icon-transparent.dim_200x200.png" 
              alt="El Falı" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-700 via-purple-600 to-purple-700 bg-clip-text text-transparent">
            El Falı
          </h1>
          <p className="text-gray-700 text-lg">Avuç içinizdeki çizgiler geleceğinizi anlatıyor</p>
        </div>

        {!reading ? (
          <>
            {isPending ? (
              <AnalysisLoadingAnimation message="El falınız analiz ediliyor" />
            ) : (
              <Card className="bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md border-2 border-primary/30 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-gray-800">El Fotoğrafı Yükleyin</CardTitle>
                  <CardDescription className="text-gray-600">
                    Seçtiğiniz elin bir fotoğrafını yükleyin
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-gray-800 text-base font-semibold">Hangi El?</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant={handType === 'right' ? 'default' : 'outline'}
                        onClick={() => setHandType('right')}
                        className={`h-auto py-6 flex flex-col gap-3 transition-all ${
                          handType === 'right' 
                            ? 'shadow-lg shadow-primary/30 bg-gradient-to-br from-purple-600 to-pink-600' 
                            : 'bg-white/70 backdrop-blur-sm border-2 border-primary/30 text-gray-800 hover:bg-white hover:shadow-xl hover:border-primary/50'
                        }`}
                      >
                        <img 
                          src="/assets/generated/right-hand-icon-transparent.dim_100x100.png" 
                          alt="Sağ El" 
                          className="w-12 h-12 object-contain"
                        />
                        <span className="font-semibold">Sağ El</span>
                      </Button>
                      <Button
                        variant={handType === 'left' ? 'default' : 'outline'}
                        onClick={() => setHandType('left')}
                        className={`h-auto py-6 flex flex-col gap-3 transition-all ${
                          handType === 'left' 
                            ? 'shadow-lg shadow-primary/30 bg-gradient-to-br from-purple-600 to-pink-600' 
                            : 'bg-white/70 backdrop-blur-sm border-2 border-primary/30 text-gray-800 hover:bg-white hover:shadow-xl hover:border-primary/50'
                        }`}
                      >
                        <img 
                          src="/assets/generated/left-hand-icon-transparent.dim_100x100.png" 
                          alt="Sol El" 
                          className="w-12 h-12 object-contain"
                        />
                        <span className="font-semibold">Sol El</span>
                      </Button>
                    </div>
                  </div>

                  {isValidating && (
                    <Alert className="bg-blue-50 border-blue-300">
                      <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                      <AlertDescription className="text-blue-800">
                        Görsel analizi yapılıyor...
                      </AlertDescription>
                    </Alert>
                  )}

                  {!photo && (
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full h-32 flex flex-col gap-3 bg-white/70 backdrop-blur-sm border-2 border-primary/30 hover:bg-white hover:border-primary/50 hover:shadow-xl text-gray-800 transition-all"
                        onClick={handleMediaSelect}
                        disabled={isValidating}
                      >
                        <Upload className="h-10 w-10" />
                        <span className="text-lg font-semibold">Medya Seç</span>
                      </Button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,image/jpeg,image/jpg,image/png,image/webp"
                        className="hidden"
                        onChange={handleFileUpload}
                        aria-label="El fotoğrafı seç"
                      />
                    </div>
                  )}

                  {photo && (
                    <div className="space-y-4">
                      <Label className="text-gray-800">Yüklenen Fotoğraf</Label>
                      <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-primary/30 shadow-lg max-w-md mx-auto">
                        <img
                          src={URL.createObjectURL(photo)}
                          alt="El fotoğrafı"
                          className="w-full h-full object-cover"
                        />
                      </div>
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
          <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md animate-in fade-in duration-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                El Falı Yorumunuz
              </CardTitle>
              <CardDescription className="text-gray-600">
                {handType === 'right' ? 'Sağ' : 'Sol'} el analizi
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
                <p className="text-base leading-relaxed text-gray-800 whitespace-pre-line">
                  {reading}
                </p>
              </div>
              <Button onClick={handleReset} variant="outline" className="w-full bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white">
                Yeni Fal Baktır
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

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
