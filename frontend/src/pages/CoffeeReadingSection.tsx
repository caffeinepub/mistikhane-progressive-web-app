import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, Sparkles, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useCoffeeReading } from '@/hooks/useQueries';
import { validateCoffeeImage, preloadModels } from '@/lib/imageValidation';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CoffeeReadingSectionProps {
  onBackToHome: () => void;
}

export function CoffeeReadingSection({ onBackToHome }: CoffeeReadingSectionProps) {
  const [cupPhoto, setCupPhoto] = useState<File | null>(null);
  const [saucerPhoto, setSaucerPhoto] = useState<File | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [showValidationModal, setShowValidationModal] = useState(false);
  const cupFileInputRef = useRef<HTMLInputElement>(null);
  const saucerFileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: generateReading, isPending, error: readingError } = useCoffeeReading();

  const canAnalyze = cupPhoto !== null && saucerPhoto !== null;

  useEffect(() => {
    preloadModels().catch(error => {
      console.error('Failed to preload models:', error);
    });
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cup' | 'saucer') => {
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
    
    // Validate with type-specific validation
    const validation = await validateCoffeeImage(file, type);
    setIsValidating(false);
    
    if (validation.valid) {
      console.log(`✓ Kahve fotoğrafı uygun (${validation.confidence.toFixed(1)}% güven), ekleniyor...`);
      if (type === 'cup') {
        setCupPhoto(file);
      } else {
        setSaucerPhoto(file);
      }
    } else {
      let errorMessage = '';
      if (type === 'cup') {
        errorMessage = `⚠️ ${validation.reason}\n\nKahve telveleri içeren fincan içinin net bir fotoğrafını yükleyin. Fotoğraf iyi aydınlatılmış olmalı ve kahve desenleri görünmelidir.`;
      } else {
        errorMessage = `⚠️ ${validation.reason}\n\nKahve telvesi bulunan tabağın net bir fotoğrafını yükleyin. Fotoğraf iyi aydınlatılmış olmalı ve kahve desenleri görünmelidir.`;
      }
      setValidationError(errorMessage);
      setShowValidationModal(true);
    }
    
    e.target.value = '';
  };

  const handleMediaSelect = (type: 'cup' | 'saucer') => {
    setValidationError(null);
    if (type === 'cup' && cupFileInputRef.current) {
      cupFileInputRef.current.click();
    } else if (type === 'saucer' && saucerFileInputRef.current) {
      saucerFileInputRef.current.click();
    }
  };

  const handleGenerateReading = () => {
    if (!canAnalyze) {
      if (!cupPhoto && !saucerPhoto) {
        setValidationError('⚠️ Analiz için kahve fincanı ve fincan tabağı fotoğrafları gereklidir.\n\nLütfen her iki fotoğrafı da yükleyin.');
      } else if (!cupPhoto) {
        setValidationError('⚠️ Fincan fotoğrafı eksik!\n\nLütfen kahve fincanı fotoğrafı yükleyin.');
      } else if (!saucerPhoto) {
        setValidationError('⚠️ Tabak fotoğrafı eksik!\n\nLütfen fincan tabağı fotoğrafı yükleyin.');
      }
      setShowValidationModal(true);
      return;
    }
    
    setValidationError(null);
    generateReading(
      { cupPhotos: [cupPhoto!], saucerPhotos: [saucerPhoto!] },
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
    setCupPhoto(null);
    setSaucerPhoto(null);
    setReading(null);
    setValidationError(null);
  };

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-amber-100 via-orange-50 to-yellow-100"></div>
      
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
              src="/assets/generated/coffee-cup-icon.dim_200x200.png" 
              alt="Kahve Falı" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-700 via-orange-600 to-yellow-700 bg-clip-text text-transparent">
            Kahve Falı
          </h1>
          <p className="text-gray-700 text-lg">Fincanınızdaki şekiller size ne anlatıyor?</p>
        </div>

        {!reading ? (
          <>
            {isPending ? (
              <AnalysisLoadingAnimation message="Kahve falınız analiz ediliyor" />
            ) : (
              <div className="space-y-4">
                {isValidating && (
                  <Alert className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-lg">
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    <AlertDescription className="text-blue-900 font-semibold">
                      🔍 Görsel AI ile doğrulanıyor...
                    </AlertDescription>
                  </Alert>
                )}

                <Card className="bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-md border-2 border-primary/30 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-gray-800 flex items-center gap-2">
                      <span className="text-2xl">☕</span>
                      Kahve Fincanı
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Kahve telveleri içeren fincan içinin fotoğrafını yükleyin
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden border-2 border-dashed border-primary/30 bg-white/50 p-4">
                      <img 
                        src="/assets/generated/coffee-cup-interior-example.dim_300x200.png" 
                        alt="Fincan içi örneği" 
                        className="w-full h-48 object-contain opacity-60"
                      />
                      <p className="text-center text-sm text-gray-600 mt-2">Örnek: Fincan içi görünümü</p>
                    </div>

                    {!cupPhoto ? (
                      <>
                        <Button
                          variant="outline"
                          className="w-full h-24 flex flex-col gap-2 bg-white/70 backdrop-blur-sm border-2 border-primary/30 hover:bg-white hover:border-primary/50 hover:shadow-xl text-gray-800 transition-all"
                          onClick={() => handleMediaSelect('cup')}
                          disabled={isValidating}
                        >
                          <Upload className="h-8 w-8" />
                          <span className="text-base font-semibold">Medya Seç</span>
                        </Button>
                        <input
                          ref={cupFileInputRef}
                          type="file"
                          accept="image/*,image/jpeg,image/jpg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, 'cup')}
                          aria-label="Fincan fotoğrafı seç"
                        />
                      </>
                    ) : (
                      <div className="space-y-3">
                        <Label className="text-gray-800">Yüklenen Fotoğraf</Label>
                        <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-primary/30 shadow-lg">
                          <img
                            src={URL.createObjectURL(cupPhoto)}
                            alt="Fincan içi"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button 
                          variant="outline" 
                          onClick={() => setCupPhoto(null)} 
                          className="w-full bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white"
                        >
                          Değiştir
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-md border-2 border-primary/30 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-gray-800 flex items-center gap-2">
                      <span className="text-2xl">🍽️</span>
                      Fincan Tabağı
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      Kahve telvesi bulunan tabağın fotoğrafını yükleyin
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden border-2 border-dashed border-primary/30 bg-white/50 p-4">
                      <img 
                        src="/assets/generated/coffee-saucer-example.dim_300x200.png" 
                        alt="Tabak örneği" 
                        className="w-full h-48 object-contain opacity-60"
                      />
                      <p className="text-center text-sm text-gray-600 mt-2">Örnek: Tabak görünümü</p>
                    </div>

                    {!saucerPhoto ? (
                      <>
                        <Button
                          variant="outline"
                          className="w-full h-24 flex flex-col gap-2 bg-white/70 backdrop-blur-sm border-2 border-primary/30 hover:bg-white hover:border-primary/50 hover:shadow-xl text-gray-800 transition-all"
                          onClick={() => handleMediaSelect('saucer')}
                          disabled={isValidating}
                        >
                          <Upload className="h-8 w-8" />
                          <span className="text-base font-semibold">Medya Seç</span>
                        </Button>
                        <input
                          ref={saucerFileInputRef}
                          type="file"
                          accept="image/*,image/jpeg,image/jpg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, 'saucer')}
                          aria-label="Tabak fotoğrafı seç"
                        />
                      </>
                    ) : (
                      <div className="space-y-3">
                        <Label className="text-gray-800">Yüklenen Fotoğraf</Label>
                        <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-primary/30 shadow-lg">
                          <img
                            src={URL.createObjectURL(saucerPhoto)}
                            alt="Tabak"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button 
                          variant="outline" 
                          onClick={() => setSaucerPhoto(null)} 
                          className="w-full bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white"
                        >
                          Değiştir
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {(cupPhoto || saucerPhoto) && (
                  <Card className="bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-md border-2 border-primary/30 shadow-lg">
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        <div className="text-sm text-gray-700">
                          <p className="font-semibold mb-2">Yüklenen Fotoğraflar:</p>
                          <ul className="space-y-1">
                            <li className={cupPhoto ? 'text-green-700 font-semibold' : 'text-amber-700'}>
                              ☕ Kahve Fincanı: {cupPhoto ? '✓' : '✗'}
                            </li>
                            <li className={saucerPhoto ? 'text-green-700 font-semibold' : 'text-amber-700'}>
                              🍽️ Fincan Tabağı: {saucerPhoto ? '✓' : '✗'}
                            </li>
                          </ul>
                        </div>
                        {!canAnalyze && (
                          <Alert className="bg-amber-50 border-amber-300">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            <AlertDescription className="text-amber-800">
                              <p className="text-sm font-semibold">
                                Analiz için her iki fotoğrafı da yüklemeniz gerekiyor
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
                          <Button variant="outline" onClick={handleReset} className="bg-white/70 backdrop-blur-md border-primary/30 text-gray-800 hover:bg-white">
                            Sıfırla
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}
          </>
        ) : (
          <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-amber-50/90 to-orange-50/90 backdrop-blur-md animate-in fade-in duration-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                Kahve Falı Yorumunuz
              </CardTitle>
              <CardDescription className="text-gray-600">
                Fincan ve tabak fotoğrafı analizi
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
