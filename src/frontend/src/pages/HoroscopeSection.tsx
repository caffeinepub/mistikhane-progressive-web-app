import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, ArrowLeft, Bell, AlertCircle } from 'lucide-react';
import { useHoroscopeData, useZodiacSigns, useGenerateHoroscope } from '@/hooks/useQueries';
import { useNotifications } from '@/hooks/useNotifications';
import { PermissionDialog } from '@/components/PermissionDialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AnalysisLoadingAnimation } from '@/components/AnalysisLoadingAnimation';

const zodiacSymbols: Record<string, string> = {
  'Koç': '♈',
  'Boğa': '♉',
  'İkizler': '♊',
  'Yengeç': '♋',
  'Aslan': '♌',
  'Başak': '♍',
  'Terazi': '♎',
  'Akrep': '♏',
  'Yay': '♐',
  'Oğlak': '♑',
  'Kova': '♒',
  'Balık': '♓',
};

const zodiacDateRanges: Record<string, string> = {
  'Koç': '21 Mart - 20 Nisan',
  'Boğa': '21 Nisan - 21 Mayıs',
  'İkizler': '22 Mayıs - 21 Haziran',
  'Yengeç': '22 Haziran - 22 Temmuz',
  'Aslan': '23 Temmuz - 22 Ağustos',
  'Başak': '23 Ağustos - 22 Eylül',
  'Terazi': '23 Eylül - 22 Ekim',
  'Akrep': '23 Ekim - 22 Kasım',
  'Yay': '23 Kasım - 21 Aralık',
  'Oğlak': '22 Aralık - 20 Ocak',
  'Kova': '21 Ocak - 19 Şubat',
  'Balık': '20 Şubat - 20 Mart',
};

interface HoroscopeSectionProps {
  onBackToHome: () => void;
}

export function HoroscopeSection({ onBackToHome }: HoroscopeSectionProps) {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [currentStage, setCurrentStage] = useState<string>('');
  
  const { data: signs = [] } = useZodiacSigns();
  const { data: dailyReadings = [] } = useHoroscopeData('daily');
  const { data: weeklyReadings = [] } = useHoroscopeData('weekly');
  const { data: monthlyReadings = [] } = useHoroscopeData('monthly');
  const { showNotification, requestPermission, permissionState, isSupported, showUnsupportedModal, closeUnsupportedModal } = useNotifications();
  const generateHoroscope = useGenerateHoroscope();

  const handleNotificationRequest = async () => {
    if (!isSupported || permissionState === 'unsupported') {
      setShowPermissionDialog(true);
      return;
    }

    if (permissionState === 'denied') {
      setShowPermissionDialog(true);
      return;
    }

    if (permissionState === 'prompt') {
      const granted = await requestPermission();
      if (granted) {
        await showNotification({
          title: 'MistikHane - Bildirimler Aktif!',
          body: 'Günlük burç yorumlarınızı artık bildirim olarak alacaksınız.',
        });
      } else {
        setShowPermissionDialog(true);
      }
    } else if (permissionState === 'granted') {
      await showNotification({
        title: 'MistikHane - Bildirimler Zaten Aktif',
        body: 'Günlük burç yorumlarınızı bildirim olarak alıyorsunuz.',
      });
    }
  };

  const getReadingForSign = (sign: string, type: 'daily' | 'weekly' | 'monthly') => {
    const readings = type === 'daily' ? dailyReadings : type === 'weekly' ? weeklyReadings : monthlyReadings;
    return readings.find(r => r.sign === sign);
  };

  const handleGenerateReading = async (period: 'daily' | 'weekly' | 'monthly') => {
    if (!selectedSign) return;
    
    try {
      await generateHoroscope.mutateAsync({
        sign: selectedSign,
        period,
        onProgress: setCurrentStage,
      });
    } catch (error) {
      console.error(`Failed to generate ${period} horoscope:`, error);
    }
  };

  useEffect(() => {
    if (!selectedSign || !signs.length) return;

    const checkAndGenerate = async (period: 'daily' | 'weekly' | 'monthly') => {
      const reading = getReadingForSign(selectedSign, period);
      if (!reading) {
        console.log(`🔄 Generating missing ${period} horoscope for ${selectedSign}`);
        try {
          await generateHoroscope.mutateAsync({
            sign: selectedSign,
            period,
            onProgress: setCurrentStage,
          });
        } catch (error) {
          console.error(`Failed to generate ${period} horoscope:`, error);
        }
      }
    };

    checkAndGenerate('daily');
    checkAndGenerate('weekly');
    checkAndGenerate('monthly');
  }, [selectedSign, signs]);

  // Helper function to combine all fortunes into a single unified text
  const getUnifiedReading = (reading: any) => {
    if (!reading || !reading.fortunes || reading.fortunes.length === 0) {
      return '';
    }
    
    // Combine all interpretations into a single flowing paragraph
    return reading.fortunes
      .map((fortune: any) => fortune.interpretation || fortune)
      .join(' ')
      .trim();
  };

  if (selectedSign) {
    const dailyReading = getReadingForSign(selectedSign, 'daily');
    const weeklyReading = getReadingForSign(selectedSign, 'weekly');
    const monthlyReading = getReadingForSign(selectedSign, 'monthly');

    return (
      <div className="relative min-h-screen">
        <div className="fixed inset-0 z-0 bg-gradient-to-br from-purple-100 via-lavender-50 to-blue-100"></div>
        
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
              onClick={() => setSelectedSign(null)}
              className="bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Geri
            </Button>
            <div className="flex-1 text-center">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-700 via-pink-600 to-blue-700 bg-clip-text text-transparent">
                {zodiacSymbols[selectedSign]} {selectedSign}
              </h1>
              <p className="text-gray-700">{zodiacDateRanges[selectedSign]}</p>
            </div>
          </div>

          <Tabs defaultValue="daily" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-transparent gap-3 h-auto p-0">
              <TabsTrigger 
                value="daily" 
                className="relative h-14 rounded-2xl bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400 text-gray-800 font-semibold shadow-lg border-2 border-purple-300/50 hover:shadow-xl hover:scale-105 transition-all duration-300 data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-400 data-[state=active]:via-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-400 data-[state=active]:shadow-2xl data-[state=active]:shadow-purple-500/50 animate-float"
              >
                <span className="relative z-10">Günlük</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 animate-shimmer"></div>
              </TabsTrigger>
              <TabsTrigger 
                value="weekly" 
                className="relative h-14 rounded-2xl bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 text-gray-800 font-semibold shadow-lg border-2 border-amber-300/50 hover:shadow-xl hover:scale-105 transition-all duration-300 data-[state=active]:bg-gradient-to-br data-[state=active]:from-amber-400 data-[state=active]:via-yellow-500 data-[state=active]:to-amber-600 data-[state=active]:text-white data-[state=active]:border-amber-400 data-[state=active]:shadow-2xl data-[state=active]:shadow-amber-500/50 animate-float"
                style={{ animationDelay: '0.1s' }}
              >
                <span className="relative z-10">Haftalık</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 animate-shimmer"></div>
              </TabsTrigger>
              <TabsTrigger 
                value="monthly" 
                className="relative h-14 rounded-2xl bg-gradient-to-br from-sky-200 via-blue-300 to-cyan-400 text-gray-800 font-semibold shadow-lg border-2 border-sky-300/50 hover:shadow-xl hover:scale-105 transition-all duration-300 data-[state=active]:bg-gradient-to-br data-[state=active]:from-sky-400 data-[state=active]:via-blue-500 data-[state=active]:to-cyan-600 data-[state=active]:text-white data-[state=active]:border-sky-400 data-[state=active]:shadow-2xl data-[state=active]:shadow-sky-500/50 animate-float"
                style={{ animationDelay: '0.2s' }}
              >
                <span className="relative z-10">Aylık</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 animate-shimmer"></div>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="daily" className="mt-6 space-y-4">
              {generateHoroscope.isPending && !dailyReading ? (
                <AnalysisLoadingAnimation 
                  message="Günlük burç yorumunuz hazırlanıyor"
                  stage={currentStage}
                />
              ) : dailyReading ? (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                      Günlük Yorum
                    </CardTitle>
                    <CardDescription className="text-gray-600">Bugün için burç yorumunuz</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
                      <p className="text-base leading-relaxed text-gray-700 whitespace-pre-line">
                        {getUnifiedReading(dailyReading)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-600">Günlük yorum yükleniyor...</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="weekly" className="mt-6">
              {generateHoroscope.isPending && !weeklyReading ? (
                <AnalysisLoadingAnimation 
                  message="Haftalık burç yorumunuz hazırlanıyor"
                  stage={currentStage}
                />
              ) : weeklyReading ? (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                      Haftalık Yorum
                    </CardTitle>
                    <CardDescription className="text-gray-600">Bu hafta için burç yorumunuz</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
                      <p className="text-base leading-relaxed text-gray-700 whitespace-pre-line">
                        {getUnifiedReading(weeklyReading)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-600">Haftalık yorum yükleniyor...</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="monthly" className="mt-6">
              {generateHoroscope.isPending && !monthlyReading ? (
                <AnalysisLoadingAnimation 
                  message="Aylık burç yorumunuz hazırlanıyor"
                  stage={currentStage}
                />
              ) : monthlyReading ? (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Sparkles className="h-5 w-5 text-primary drop-shadow-lg" />
                      Aylık Yorum
                    </CardTitle>
                    <CardDescription className="text-gray-600">Bu ay için burç yorumunuz</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="p-6 rounded-lg bg-white/70 backdrop-blur-sm border-2 border-primary/20 shadow-lg">
                      <p className="text-base leading-relaxed text-gray-700 whitespace-pre-line">
                        {getUnifiedReading(monthlyReading)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-600">Aylık yorum yükleniyor...</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-purple-100 via-lavender-50 to-blue-100"></div>
      
      <div className="fixed inset-0 z-0 opacity-20">
        <img 
          src="/assets/generated/hero-background.dim_1200x800.png" 
          alt="Background" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-6 p-4">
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
              src="/assets/generated/zodiac-wheel.dim_400x400.png" 
              alt="Burç Yorumları" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-700 via-pink-600 to-blue-700 bg-clip-text text-transparent">
            Burç Yorumları
          </h1>
          <p className="text-gray-700 text-lg">Yıldızlar sizin için ne söylüyor?</p>
          
          {isSupported && (
            <Button
              onClick={handleNotificationRequest}
              variant="outline"
              className="mt-4 bg-white/70 backdrop-blur-sm border-primary/30 text-gray-800 hover:bg-white hover:shadow-lg"
            >
              <Bell className="h-4 w-4 mr-2" />
              {permissionState === 'granted' ? 'Bildirimler Aktif' : 'Bildirimleri Aç'}
            </Button>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {signs.map((sign) => (
            <Card
              key={sign}
              className="cursor-pointer transition-all hover:scale-105 hover:shadow-2xl bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-md border-2 border-primary/30 hover:border-primary/50"
              onClick={() => setSelectedSign(sign)}
            >
              <CardHeader className="text-center pb-2">
                <div className="text-5xl mb-2">{zodiacSymbols[sign]}</div>
                <CardTitle className="text-lg text-gray-800">{sign}</CardTitle>
                <CardDescription className="text-xs text-gray-600">
                  {zodiacDateRanges[sign]}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      <PermissionDialog
        open={showPermissionDialog}
        onOpenChange={setShowPermissionDialog}
        permissionType="notifications"
        onPermissionGranted={() => {
          setShowPermissionDialog(false);
          showNotification({
            title: 'MistikHane - Bildirimler Aktif!',
            body: 'Günlük burç yorumlarınızı artık bildirim olarak alacaksınız.',
          });
        }}
      />

      <Dialog open={showUnsupportedModal} onOpenChange={closeUnsupportedModal}>
        <DialogContent className="sm:max-w-md bg-gradient-to-br from-amber-50 to-orange-50">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <AlertCircle className="h-12 w-12 text-amber-600" />
            </div>
            <DialogTitle className="text-center text-gray-800">
              Bildirimler Desteklenmiyor
            </DialogTitle>
            <DialogDescription className="text-center text-gray-600">
              Bu özellik tarayıcınızda veya cihazınızda desteklenmiyor.
            </DialogDescription>
          </DialogHeader>

          <Alert className="bg-amber-50 border-amber-300">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <p className="text-sm">
                Tarayıcınız bildirim özelliğini desteklemiyor. Lütfen farklı bir tarayıcı veya cihaz deneyin.
              </p>
            </AlertDescription>
          </Alert>

          <DialogFooter>
            <Button
              onClick={closeUnsupportedModal}
              className="w-full shadow-lg"
            >
              Tamam
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
