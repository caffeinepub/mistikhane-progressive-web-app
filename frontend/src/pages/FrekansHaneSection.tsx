import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, Pause, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

interface FrekansHaneSectionProps {
  onBackToHome: () => void;
}

interface FrequencyConfig {
  name: string;
  description: string;
  frequency: number | string;
  icon: string;
  gradient: string;
}

const frequencies: FrequencyConfig[] = [
  {
    name: '174 Hz',
    description: 'En çok "ağrı azaltma" etiketiyle kullanılan frekans',
    frequency: 174,
    icon: '/assets/generated/pain-relief-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-rose-200/80 via-pink-100/60 to-red-100/60',
  },
  {
    name: '285 Hz',
    description: 'Hücreleri ve enerjiyi canlandırır, iyileşmeyi destekler',
    frequency: 285,
    icon: '/assets/generated/healing-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-emerald-200/80 via-green-100/60 to-lime-100/60',
  },
  {
    name: '396 Hz',
    description: 'Stres, gerginlik, huzursuzluk',
    frequency: 396,
    icon: '/assets/generated/meditation-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-purple-200/80 via-violet-100/60 to-indigo-100/60',
  },
  {
    name: '417 Hz',
    description: 'Zihinsel yükü hafifletme',
    frequency: 417,
    icon: '/assets/generated/transformation-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-amber-200/80 via-orange-100/60 to-yellow-100/60',
  },
  {
    name: '432 Hz',
    description: 'En popüler "rahatlama" frekansı',
    frequency: 432,
    icon: '/assets/generated/relaxation-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-blue-200/80 via-cyan-100/60 to-teal-100/60',
  },
  {
    name: '528 Hz',
    description: 'Motivasyon + pozitif his (çok popüler)',
    frequency: 528,
    icon: '/assets/generated/focus-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-green-200/80 via-emerald-100/60 to-teal-100/60',
  },
  {
    name: '639 Hz',
    description: 'Sosyal enerji, moral',
    frequency: 639,
    icon: '/assets/generated/energy-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-orange-200/80 via-amber-100/60 to-yellow-100/60',
  },
  {
    name: '741 Hz',
    description: 'Zihinsel netlik, harekete geçme',
    frequency: 741,
    icon: '/assets/generated/spiritual-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-indigo-200/80 via-purple-100/60 to-pink-100/60',
  },
  {
    name: '852 Hz',
    description: 'İçsel bilinci ve sezgiyi açar',
    frequency: 852,
    icon: '/assets/generated/sleep-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-slate-200/80 via-blue-100/60 to-indigo-100/60',
  },
  {
    name: '963 Hz',
    description: 'Taç çakrayı aktive eder, yüksek bilinçle bağlantı',
    frequency: 963,
    icon: '/assets/generated/divine-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-violet-200/80 via-purple-100/60 to-fuchsia-100/60',
  },
  {
    name: 'Theta (4–7 Hz)',
    description: 'Derin gevşeme, migren öncesi rahatlama',
    frequency: '4-7',
    icon: '/assets/generated/meditation-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-indigo-200/80 via-blue-100/60 to-purple-100/60',
  },
  {
    name: 'Alpha (8–12 Hz)',
    description: 'Günlük sakinleşme, stres düşürme',
    frequency: '8-12',
    icon: '/assets/generated/relaxation-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-cyan-200/80 via-teal-100/60 to-blue-100/60',
  },
  {
    name: 'Beta (13–30 Hz)',
    description: 'Uyanıklık, dikkat, enerji',
    frequency: '13-30',
    icon: '/assets/generated/energy-frequency-icon-transparent.dim_100x100.png',
    gradient: 'from-yellow-200/80 via-amber-100/60 to-orange-100/60',
  },
];

export function FrekansHaneSection({ onBackToHome }: FrekansHaneSectionProps) {
  const [selectedFrequency, setSelectedFrequency] = useState<FrequencyConfig | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);
  const [wavePhase, setWavePhase] = useState(0);
  const [particlePhase, setParticlePhase] = useState(0);

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<number | null>(null);
  const wakeLockRef = useRef<any>(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stopFrequency();
    };
  }, []);

  useEffect(() => {
    // Animate wave visualization with enhanced effects
    if (isPlaying) {
      const animate = () => {
        setWavePhase((prev) => (prev + 0.12) % (Math.PI * 2));
        setParticlePhase((prev) => (prev + 0.05) % (Math.PI * 2));
        animationRef.current = requestAnimationFrame(animate);
      };
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  const requestWakeLock = async () => {
    try {
      if ('wakeLock' in navigator) {
        wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
        console.log('Wake Lock activated');
      }
    } catch (err) {
      console.log('Wake Lock error:', err);
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockRef.current) {
      try {
        await wakeLockRef.current.release();
        wakeLockRef.current = null;
        console.log('Wake Lock released');
      } catch (err) {
        console.log('Wake Lock release error:', err);
      }
    }
  };

  const startFrequency = async () => {
    if (!selectedFrequency || selectedDuration < 1) return;

    try {
      // Request wake lock to keep screen on
      await requestWakeLock();

      // Create audio context
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const context = audioContextRef.current;

      // Create oscillator with appropriate frequency
      oscillatorRef.current = context.createOscillator();
      oscillatorRef.current.type = 'sine';
      
      // Handle range frequencies (Theta, Alpha, Beta) by using middle value
      let freqValue: number;
      if (typeof selectedFrequency.frequency === 'string') {
        const [min, max] = selectedFrequency.frequency.split('-').map(Number);
        freqValue = (min + max) / 2;
      } else {
        freqValue = selectedFrequency.frequency;
      }
      
      oscillatorRef.current.frequency.setValueAtTime(freqValue, context.currentTime);

      gainNodeRef.current = context.createGain();
      gainNodeRef.current.gain.setValueAtTime(0, context.currentTime);

      oscillatorRef.current.connect(gainNodeRef.current);
      gainNodeRef.current.connect(context.destination);

      // Fade in
      gainNodeRef.current.gain.linearRampToValueAtTime(0.3, context.currentTime + 1);

      oscillatorRef.current.start();

      setIsPlaying(true);
      setRemainingTime(selectedDuration * 60);

      // Start countdown timer
      timerRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            stopFrequency();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      console.error('Error starting frequency:', error);
    }
  };

  const stopFrequency = async () => {
    // Release wake lock
    await releaseWakeLock();

    // Fade out audio
    if (audioContextRef.current && gainNodeRef.current) {
      const context = audioContextRef.current;
      gainNodeRef.current.gain.linearRampToValueAtTime(0, context.currentTime + 0.5);
      
      setTimeout(() => {
        if (oscillatorRef.current) {
          try {
            oscillatorRef.current.stop();
          } catch (e) {
            // Oscillator already stopped
          }
          oscillatorRef.current = null;
        }
        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }
        gainNodeRef.current = null;
      }, 500);
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setIsPlaying(false);
    setRemainingTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderEnhancedWaveVisualization = () => {
    if (!isPlaying || !selectedFrequency) return null;

    const points = 100;
    const amplitude = 40;
    
    // Get frequency value for visualization
    let freqValue: number;
    if (typeof selectedFrequency.frequency === 'string') {
      const [min, max] = selectedFrequency.frequency.split('-').map(Number);
      freqValue = (min + max) / 2;
    } else {
      freqValue = selectedFrequency.frequency;
    }
    const frequency = freqValue / 100;

    // Main wave path with enhanced amplitude
    const mainPath = Array.from({ length: points }, (_, i) => {
      const x = (i / points) * 100;
      const y = 50 + amplitude * Math.sin((i / points) * Math.PI * 8 * frequency + wavePhase);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // Secondary wave path (offset)
    const secondaryPath = Array.from({ length: points }, (_, i) => {
      const x = (i / points) * 100;
      const y = 50 + amplitude * 0.75 * Math.sin((i / points) * Math.PI * 8 * frequency + wavePhase + Math.PI / 3);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // Tertiary wave path (another offset)
    const tertiaryPath = Array.from({ length: points }, (_, i) => {
      const x = (i / points) * 100;
      const y = 50 + amplitude * 0.55 * Math.sin((i / points) * Math.PI * 8 * frequency + wavePhase + Math.PI / 1.5);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    // Enhanced particle positions with more particles
    const particles = Array.from({ length: 25 }, (_, i) => {
      const x = ((i / 25) * 100 + (particlePhase * 15)) % 100;
      const y = 50 + amplitude * Math.sin((i / 25) * Math.PI * 8 * frequency + particlePhase);
      const size = 2.5 + Math.sin(particlePhase + i) * 2;
      const opacity = 0.6 + Math.sin(particlePhase + i * 0.5) * 0.4;
      return { x, y, size, opacity };
    });

    return (
      <div className="relative w-full h-80 md:h-96 lg:h-[28rem] bg-gradient-to-br from-purple-200/70 via-pink-100/60 to-blue-200/70 rounded-3xl overflow-hidden shadow-2xl border-2 border-purple-300/60">
        {/* Enhanced animated background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/30 via-pink-400/30 to-blue-400/30 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 animate-pulse-glow"></div>
        
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="1" />
              <stop offset="50%" stopColor="rgb(236, 72, 153)" stopOpacity="1" />
              <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(236, 72, 153)" stopOpacity="0.75" />
              <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.75" />
              <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="waveGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.5" />
              <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="rgb(236, 72, 153)" stopOpacity="0.5" />
            </linearGradient>
            <radialGradient id="particleGradient">
              <stop offset="0%" stopColor="rgb(236, 72, 153)" stopOpacity="1" />
              <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.6" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="strongGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Tertiary wave */}
          <path
            d={tertiaryPath}
            fill="none"
            stroke="url(#waveGradient3)"
            strokeWidth="2"
            filter="url(#glow)"
          />
          
          {/* Secondary wave */}
          <path
            d={secondaryPath}
            fill="none"
            stroke="url(#waveGradient2)"
            strokeWidth="3"
            filter="url(#glow)"
          />
          
          {/* Main wave with stronger glow */}
          <path
            d={mainPath}
            fill="none"
            stroke="url(#waveGradient1)"
            strokeWidth="4"
            filter="url(#strongGlow)"
          />
          
          {/* Enhanced particles with gradient */}
          {particles.map((particle, i) => (
            <circle
              key={i}
              cx={particle.x}
              cy={particle.y}
              r={particle.size}
              fill="url(#particleGradient)"
              opacity={particle.opacity}
              filter="url(#glow)"
            />
          ))}
        </svg>
        
        {/* Enhanced overlay info */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl px-10 py-8 shadow-2xl border-2 border-purple-300/60 transform hover:scale-105 transition-transform duration-300">
            <div className="text-center space-y-4">
              <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-pulse">
                {selectedFrequency.name}
              </div>
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 animate-pulse">
                {formatTime(remainingTime)}
              </div>
              <div className="text-base md:text-lg text-gray-600 font-medium">
                Kalan Süre
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced pulsing aura effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 via-pink-500/15 to-blue-500/15 animate-pulse-glow pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none"></div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBackToHome}
          className="rounded-full hover:bg-primary/10"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            FrekansHane
          </h1>
          <p className="text-muted-foreground mt-1">
            Şifa frekanslarıyla huzur ve denge bulun
          </p>
        </div>
      </div>

      {/* Main Container with Duration Selection and Start Button */}
      <Card className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border-2 border-purple-300 shadow-xl">
        <CardContent className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Şifa Frekansları ile İç Huzur
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Her frekans, bedeniniz ve zihniniz üzerinde farklı etkiler yaratır. 
              İhtiyacınıza uygun frekansı ve süreyi seçin, dinginliğe adım atın.
            </p>
          </div>

          {/* Duration Selection with Enhanced Modern Slider */}
          {!isPlaying && (
            <div className="space-y-6 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-300/60 shadow-xl">
              <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text flex items-center gap-3 justify-center">
                <Volume2 className="h-7 w-7 text-purple-600" />
                Süre Seçin
              </h3>
              <div className="space-y-8">
                <div className="flex items-center justify-between px-2">
                  <span className="text-base font-semibold text-gray-600 bg-purple-100/60 px-3 py-1 rounded-full">1 dk</span>
                  <div className="text-center relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-purple-400/20 via-pink-400/20 to-blue-400/20 rounded-full blur-xl animate-pulse"></div>
                    <div className="relative">
                      <div className="text-6xl md:text-7xl font-black bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent drop-shadow-lg animate-pulse-slow">
                        {selectedDuration}
                      </div>
                      <div className="text-lg text-gray-700 font-bold mt-2 tracking-wide">dakika</div>
                    </div>
                  </div>
                  <span className="text-base font-semibold text-gray-600 bg-purple-100/60 px-3 py-1 rounded-full">60 dk</span>
                </div>
                
                {/* Enhanced Modern Energy-Themed Gradient Slider */}
                <div className="relative px-2 py-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-200/40 via-pink-200/40 to-blue-200/40 rounded-full blur-md"></div>
                  <Slider
                    value={[selectedDuration]}
                    onValueChange={(value) => setSelectedDuration(value[0])}
                    min={1}
                    max={60}
                    step={1}
                    className="relative w-full [&_[role=slider]]:h-8 [&_[role=slider]]:w-8 [&_[role=slider]]:bg-gradient-to-br [&_[role=slider]]:from-purple-500 [&_[role=slider]]:via-pink-500 [&_[role=slider]]:to-blue-500 [&_[role=slider]]:border-4 [&_[role=slider]]:border-white [&_[role=slider]]:shadow-2xl [&_[role=slider]]:transition-all [&_[role=slider]]:duration-300 [&_[role=slider]]:hover:scale-125 [&_[role=slider]]:hover:shadow-[0_0_20px_rgba(168,85,247,0.6)] [&_[role=slider]]:active:scale-110 [&_.slider-track]:h-4 [&_.slider-track]:bg-gradient-to-r [&_.slider-track]:from-purple-100 [&_.slider-track]:via-pink-100 [&_.slider-track]:to-blue-100 [&_.slider-track]:rounded-full [&_.slider-track]:shadow-inner [&_.slider-range]:bg-gradient-to-r [&_.slider-range]:from-purple-500 [&_.slider-range]:via-pink-500 [&_.slider-range]:to-blue-500 [&_.slider-range]:shadow-lg [&_.slider-range]:rounded-full"
                  />
                  <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-sm font-semibold text-gray-600 px-2">
                    <span className="bg-purple-100/60 px-2 py-0.5 rounded-full">Kısa</span>
                    <span className="bg-pink-100/60 px-2 py-0.5 rounded-full">Orta</span>
                    <span className="bg-blue-100/60 px-2 py-0.5 rounded-full">Uzun</span>
                  </div>
                </div>
                
                <p className="text-base text-gray-700 text-center pt-6 font-medium bg-white/60 rounded-xl py-3 px-4 border border-purple-200/60">
                  ✨ Kaydırarak 1 ile 60 dakika arasında süre seçebilirsiniz
                </p>
              </div>
            </div>
          )}

          {/* Start/Stop Button */}
          <div className="flex justify-center">
            {!isPlaying ? (
              <Button
                size="lg"
                onClick={startFrequency}
                disabled={!selectedFrequency || selectedDuration < 1}
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 text-white px-12 py-7 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl transform hover:scale-105 active:scale-95"
              >
                <Play className="h-7 w-7 mr-3" />
                Başlat
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={stopFrequency}
                variant="destructive"
                className="px-12 py-7 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 rounded-2xl transform hover:scale-105 active:scale-95"
              >
                <Pause className="h-7 w-7 mr-3" />
                Durdur
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Wave Visualization - Larger and More Immersive */}
      {isPlaying && renderEnhancedWaveVisualization()}

      {/* Frequency Selection - No Star Ratings */}
      {!isPlaying && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800">Frekans Seçin</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {frequencies.map((freq, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${
                  selectedFrequency === freq
                    ? 'ring-2 ring-purple-500 shadow-lg'
                    : 'border-2 border-gray-200'
                }`}
                onClick={() => setSelectedFrequency(freq)}
              >
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-br ${freq.gradient} p-6 space-y-3`}>
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                        <img 
                          src={freq.icon} 
                          alt={freq.name}
                          className="max-w-full max-h-full object-contain drop-shadow-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-800 text-lg mb-1">{freq.name}</h4>
                        <p className="text-sm text-gray-700 leading-relaxed">{freq.description}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-purple-600" />
            Kullanım İpuçları
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-purple-600 mt-1">•</span>
              <span>Rahat bir ortamda, sessiz bir yerde dinleyin</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 mt-1">•</span>
              <span>Kulaklık kullanmak daha etkili sonuçlar verir</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 mt-1">•</span>
              <span>Gözlerinizi kapatıp derin nefes alın</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-600 mt-1">•</span>
              <span>Frekans çalarken ekran kapansa bile ses ve sayaç devam eder</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
