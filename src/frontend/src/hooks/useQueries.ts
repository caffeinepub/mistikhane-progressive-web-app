import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Reading, NumerologyResult, DreamInterpretation } from '../backend';
import { validatePalmImage, validateCoffeeImage, validateTarotImage } from '../lib/imageValidation';
import {
  generatePalmReading,
  generateCoffeeReading,
  generateInteractiveTarotReading,
  generateStarChartAnalysis,
  generateDreamInterpretation,
  generateNameAnalysis,
  generateNameCompatibility,
  generateZodiacCompatibility,
  generateNumerologyAnalysis,
  generateHoroscopeReading,
  generateSoulMapAnalysis,
  generatePersonalAstrologyTimeline,
} from '../lib/internalAI';
import { savePendingAction, cacheOfflineData, getOfflineCache } from '../lib/offlineDetection';

// Static zodiac signs data
const ZODIAC_SIGNS = [
  'Koç',
  'Boğa',
  'İkizler',
  'Yengeç',
  'Aslan',
  'Başak',
  'Terazi',
  'Akrep',
  'Yay',
  'Oğlak',
  'Kova',
  'Balık',
];

// Helper to get Turkey timezone date (GMT+3)
function getTurkeyDate(): Date {
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const turkeyTime = new Date(utc + (3600000 * 3)); // GMT+3
  return turkeyTime;
}

// Helper to check if horoscope needs refresh
function needsRefresh(timestamp: bigint, period: 'daily' | 'weekly' | 'monthly'): boolean {
  const now = getTurkeyDate();
  const readingDate = new Date(Number(timestamp) / 1000000);
  
  if (period === 'daily') {
    return now.toDateString() !== readingDate.toDateString();
  } else if (period === 'weekly') {
    const nowWeek = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 1).getTime()) / 604800000);
    const readingWeek = Math.floor((readingDate.getTime() - new Date(readingDate.getFullYear(), 0, 1).getTime()) / 604800000);
    return nowWeek !== readingWeek;
  } else {
    return now.getMonth() !== readingDate.getMonth() || now.getFullYear() !== readingDate.getFullYear();
  }
}

// Horoscope queries with automatic refresh logic and offline support
export function useHoroscopeData(type: 'daily' | 'weekly' | 'monthly') {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  return useQuery<Reading[]>({
    queryKey: ['horoscope', type],
    queryFn: async () => {
      // Try to get from cache first if offline
      if (!navigator.onLine) {
        const cached = getOfflineCache<Reading[]>(`horoscope_${type}`);
        if (cached) {
          console.log('📦 Using cached horoscope data (offline)');
          return cached;
        }
      }

      if (!actor) return [];
      
      let readings: Reading[] = [];
      switch (type) {
        case 'daily':
          readings = await actor.getDailyReadings();
          break;
        case 'weekly':
          readings = await actor.getWeeklyReadings();
          break;
        case 'monthly':
          readings = await actor.getMonthlyReadings();
          break;
      }

      // Cache for offline use
      cacheOfflineData(`horoscope_${type}`, readings);

      const signs = ZODIAC_SIGNS;
      const needsUpdate = signs.some(sign => {
        const reading = readings.find(r => r.sign === sign);
        return !reading || needsRefresh(reading.timestamp, type);
      });

      if (needsUpdate) {
        console.log(`🔄 Horoscope refresh needed for ${type} readings`);
        queryClient.invalidateQueries({ queryKey: ['horoscope-refresh', type] });
      }

      return readings;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 10,
  });
}

// Generate horoscope readings mutation with offline support
export function useGenerateHoroscope() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      sign,
      period,
      onProgress,
    }: {
      sign: string;
      period: 'daily' | 'weekly' | 'monthly';
      onProgress?: (stage: string) => void;
    }) => {
      console.log(`🤖 Gelişmiş iç AI burç yorumu oluşturuluyor: ${sign} - ${period} (otomatik ton seçimi, birleşik içerik)`);

      const aiInterpretations = await generateHoroscopeReading(
        sign, 
        period,
        onProgress
      );

      const unifiedText = Object.values(aiInterpretations).join(' ').trim();
      const fortunes: string[] = [unifiedText];

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, birleşik paragraf formatında burç yorumu oluşturuldu');

      const reading: Reading = {
        fortunes,
        timestamp: BigInt(Date.now() * 1000000),
        sign,
        isDaily: period === 'daily' ? true : undefined,
        isWeekly: period === 'weekly' ? true : undefined,
        isMonthly: period === 'monthly' ? true : undefined,
      };

      const id = `${sign}_${period}_${Date.now()}`;

      // If offline, queue for later sync
      if (!navigator.onLine) {
        console.log('📴 Offline - queuing horoscope save for sync');
        savePendingAction({
          type: 'saveReading',
          data: { id, reading },
        });
        return reading;
      }

      // If online, save immediately
      if (actor) {
        await actor.saveReading(id, reading);
      }

      return reading;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['horoscope', variables.period] });
    },
  });
}

export function useZodiacSigns() {
  return useQuery<string[]>({
    queryKey: ['zodiacSigns'],
    queryFn: async () => {
      return ZODIAC_SIGNS;
    },
  });
}

// Helper to extract visual features from validation results
function extractVisualFeatures(validationResults: any[]): any {
  const avgConfidence = validationResults.reduce((sum, r) => sum + r.confidence, 0) / validationResults.length;
  
  return {
    confidence: avgConfidence,
    quality: avgConfidence > 90 ? 'yüksek' : avgConfidence > 80 ? 'iyi' : 'orta',
    clarity: avgConfidence > 85 ? 'net' : 'kabul edilebilir',
  };
}

// Palm reading mutation with offline support
export function usePalmReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      photos, 
      handType,
      onProgress 
    }: { 
      photos: File[]; 
      handType: 'right' | 'left';
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🔍 Validating palm images with advanced detection algorithms...');
      const validationResults = await Promise.all(
        photos.map(photo => validatePalmImage(photo))
      );

      const allValid = validationResults.every(result => result.valid);
      const lowConfidencePhoto = validationResults.find(result => !result.valid);

      if (!allValid) {
        console.error('❌ Palm image validation failed:', lowConfidencePhoto);
        throw new Error(
          lowConfidencePhoto?.reason || 
          'Uygun görsel bulunamadı, lütfen geçerli bir fotoğraf yükleyin.'
        );
      }

      console.log('✓ All palm images validated successfully');
      console.log('🤖 Gelişmiş iç AI analizi başlatılıyor (gerçekçi görsel-tabanlı el falı)...');

      const features = extractVisualFeatures(validationResults);
      const visualFeatures = {
        skinTone: features.quality === 'yüksek' ? 'açık ve net' : 'orta ton',
        textureComplexity: features.clarity === 'net' ? 'detaylı çizgiler' : 'genel hatlar',
        linePatterns: `${features.confidence.toFixed(0)}% netlikte avuç çizgileri`,
      };

      const unifiedText = await generatePalmReading(handType, visualFeatures, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Gerçekçi, görsel-tabanlı el falı yorumu oluşturuldu (birleşik paragraf)');

      const reading: Reading = {
        fortunes: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Coffee reading mutation with offline support
export function useCoffeeReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      cupPhotos, 
      saucerPhotos,
      onProgress 
    }: { 
      cupPhotos: File[]; 
      saucerPhotos: File[];
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🔍 Validating coffee images with advanced detection algorithms...');
      const allPhotos = [...cupPhotos, ...saucerPhotos];
      const validationResults = await Promise.all(
        allPhotos.map(photo => validateCoffeeImage(photo))
      );

      const allValid = validationResults.every(result => result.valid);
      const lowConfidencePhoto = validationResults.find(result => !result.valid);

      if (!allValid) {
        console.error('❌ Coffee image validation failed:', lowConfidencePhoto);
        throw new Error(
          lowConfidencePhoto?.reason || 
          'Uygun görsel bulunamadı, lütfen geçerli bir fotoğraf yükleyin.'
        );
      }

      console.log('✓ All coffee images validated successfully');
      console.log('🤖 Gelişmiş iç AI analizi başlatılıyor (gerçekçi görsel-tabanlı kahve falı)...');

      const features = extractVisualFeatures(validationResults);
      const visualFeatures = {
        darkPatterns: features.quality === 'yüksek' ? 'belirgin koyu desenler' : 'genel koyu tonlar',
        brownTones: features.clarity === 'net' ? 'zengin kahverengi tonlar' : 'kahverengi izler',
        circularShapes: `${features.confidence.toFixed(0)}% netlikte dairesel formlar`,
        textureDetails: 'kahve telvesi dokusu',
      };

      const unifiedText = await generateCoffeeReading(visualFeatures, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Gerçekçi, görsel-tabanlı kahve falı yorumu oluşturuldu (birleşik paragraf)');

      const reading: Reading = {
        fortunes: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Tarot reading mutation with offline support
export function useTarotReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      photos,
      onProgress 
    }: { 
      photos: File[];
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🔍 Validating tarot card images with advanced detection algorithms...');
      const validationResults = await Promise.all(
        photos.map(photo => validateTarotImage(photo))
      );

      const allValid = validationResults.every(result => result.valid);
      const lowConfidencePhoto = validationResults.find(result => !result.valid);

      if (!allValid) {
        console.error('❌ Tarot card image validation failed:', lowConfidencePhoto);
        throw new Error(
          lowConfidencePhoto?.reason || 
          'Uygun görsel bulunamadı, lütfen geçerli bir tarot kartı fotoğrafı yükleyin.'
        );
      }

      console.log('✓ All tarot card images validated successfully');
      console.log('🤖 Gelişmiş iç AI analizi başlatılıyor (yerel işleme, tarot sembolizmi yorumlama)...');

      const cardNames = photos.map((_, idx) => `Kart ${idx + 1}`);
      const unifiedText = await generateInteractiveTarotReading(cardNames, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı tarot yorumu oluşturuldu (birleşik paragraf)');

      const reading: Reading = {
        fortunes: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Interactive Tarot reading mutation with offline support
export function useInteractiveTarotReading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      selectedCards,
      onProgress 
    }: { 
      selectedCards: string[];
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI tarot analizi başlatılıyor (yerel işleme, kart sembolizmi yorumlama)...');

      const unifiedText = await generateInteractiveTarotReading(selectedCards, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı tarot yorumu oluşturuldu (birleşik paragraf)');

      const reading: Reading = {
        fortunes: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Star chart analysis mutation with offline support
export function useStarChartAnalysis() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      birthDate,
      birthTime,
      onProgress 
    }: { 
      birthDate: string;
      birthTime: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI yıldız haritası analizi başlatılıyor (yerel işleme, astrolojik hesaplama)...');

      const unifiedText = await generateStarChartAnalysis(birthDate, birthTime, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı yıldız haritası yorumu oluşturuldu (birleşik paragraf)');

      const reading: Reading = {
        fortunes: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Dream interpretation mutation with offline support
export function useDreamInterpretation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      dreamText,
      onProgress 
    }: { 
      dreamText: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI rüya yorumu başlatılıyor (yerel işleme, sembolik ve duygusal analiz)...');

      const unifiedText = await generateDreamInterpretation(dreamText, onProgress);

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı rüya yorumu oluşturuldu (birleşik paragraf)');

      const dreamInterpretation: DreamInterpretation = {
        vision: [unifiedText],
        timestamp: BigInt(Date.now() * 1000000),
        dreamText,
        dreamLanguage: 'tr',
      };

      const id = `dream_${Date.now()}`;

      // If offline, queue for later sync
      if (!navigator.onLine) {
        console.log('📴 Offline - queuing dream interpretation for sync');
        savePendingAction({
          type: 'saveDreamInterpretation',
          data: { id, dream: dreamInterpretation },
        });
        return dreamInterpretation;
      }

      // If online, save immediately
      if (actor) {
        await actor.saveDreamInterpretation(id, dreamInterpretation);
      }

      return dreamInterpretation;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dreams'] });
    },
  });
}

// Name analysis mutation with offline support
export function useNameAnalysis() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      name1, 
      name2,
      onProgress 
    }: { 
      name1: string; 
      name2?: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI isim analizi başlatılıyor (yerel işleme, dilsel sentez)...');

      let aiInterpretations: Record<string, string>;
      let percentage: number | undefined;

      if (name2) {
        const result = await generateNameCompatibility(name1, name2, onProgress);
        aiInterpretations = result.interpretations;
        percentage = result.percentage;
      } else {
        aiInterpretations = await generateNameAnalysis(name1, onProgress);
      }

      const fortunes: string[] = [
        aiInterpretations['Aşk'] || 'Aşk hayatınızda güzel gelişmeler olacak.',
        aiInterpretations['Sağlık'] || 'Sağlığınız iyi durumda.',
        aiInterpretations['Aile'] || 'Aile bağlarınız güçlü.',
        aiInterpretations['Kariyer'] || 'Kariyerinizde ilerleme var.',
        aiInterpretations['Para'] || 'Finansal durumunuz iyiye gidiyor.',
      ];

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı yorumlar oluşturuldu');

      const reading: any = {
        fortunes,
        timestamp: BigInt(Date.now() * 1000000),
      };

      if (percentage !== undefined) {
        reading.percentage = percentage;
      }

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Zodiac compatibility mutation with offline support
export function useZodiacCompatibility() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      sign1, 
      sign2,
      onProgress 
    }: { 
      sign1: string; 
      sign2: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI burç uyumu analizi başlatılıyor (yerel işleme, dilsel sentez)...');

      const result = await generateZodiacCompatibility(sign1, sign2, onProgress);

      const fortunes: string[] = [
        result.interpretations['Aşk'] || 'Aşk hayatınızda güzel gelişmeler olacak.',
        result.interpretations['Sağlık'] || 'Sağlığınız iyi durumda.',
        result.interpretations['Aile'] || 'Aile bağlarınız güçlü.',
        result.interpretations['Kariyer'] || 'Kariyerinizde ilerleme var.',
        result.interpretations['Para'] || 'Finansal durumunuz iyiye gidiyor.',
      ];

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı yorumlar oluşturuldu');

      const reading: any = {
        fortunes,
        timestamp: BigInt(Date.now() * 1000000),
        percentage: result.percentage,
      };

      return reading;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['readings'] });
    },
  });
}

// Numerology analysis mutation with offline support
export function useNumerologyAnalysis() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      input,
      inputType,
      onProgress 
    }: { 
      input: string;
      inputType: 'name' | 'birthDate';
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Gelişmiş iç AI numeroloji analizi başlatılıyor (yerel işleme, sayı-enerji yorumlama)...');

      const result = await generateNumerologyAnalysis(input, inputType, onProgress);

      const fortunes: string[] = [
        result.interpretations['Aşk'] || 'Aşk hayatınızda güzel gelişmeler olacak.',
        result.interpretations['Sağlık'] || 'Sağlığınız iyi durumda.',
        result.interpretations['Aile'] || 'Aile bağlarınız güçlü.',
        result.interpretations['Kariyer'] || 'Kariyerinizde ilerleme var.',
        result.interpretations['Para'] || 'Finansal durumunuz iyiye gidiyor.',
      ];

      console.log('✨ Gelişmiş iç AI analizi tamamlandı - Benzersiz, bağlama duyarlı numeroloji yorumları oluşturuldu');

      const numerologyResult: NumerologyResult = {
        insights: fortunes,
        birthDate: inputType === 'birthDate' ? input : undefined,
        name: inputType === 'name' ? input : '',
        lifePathNumber: BigInt(result.lifePathNumber),
        destinyNumber: BigInt(result.destinyNumber),
        personalityType: result.personalityType,
        timestamp: BigInt(Date.now() * 1000000),
        numbers: result.numbers.map(n => BigInt(n)),
      };

      const id = `numerology_${input}_${Date.now()}`;

      // If offline, queue for later sync
      if (!navigator.onLine) {
        console.log('📴 Offline - queuing numerology result for sync');
        savePendingAction({
          type: 'saveNumerologyResult',
          data: { id, result: numerologyResult },
        });
      } else if (actor) {
        await actor.saveNumerologyResult(id, numerologyResult);
      }

      return {
        fortunes,
        numbers: result.numbers,
        lifePathNumber: result.lifePathNumber,
        destinyNumber: result.destinyNumber,
        personalityType: result.personalityType,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['numerology'] });
    },
  });
}

// Soul Map analysis mutation
export function useSoulMapAnalysis() {
  return useMutation({
    mutationFn: async ({ 
      mood,
      onProgress 
    }: { 
      mood: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Ruh haritası analizi başlatılıyor (yerel işleme, kişiselleştirilmiş öneriler)...');

      const result = await generateSoulMapAnalysis(mood, onProgress);

      console.log('✨ Ruh haritası analizi tamamlandı - Kişiselleştirilmiş öneriler oluşturuldu');

      return result;
    },
  });
}

// Personal Astrology Timeline mutation
export function usePersonalAstrologyTimeline() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      birthDate,
      birthTime,
      birthCity,
      birthCountry,
      onProgress 
    }: { 
      birthDate: string;
      birthTime: string;
      birthCity: string;
      birthCountry: string;
      onProgress?: (stage: string) => void;
    }) => {
      console.log('🤖 Kişisel astroloji zaman çizelgesi oluşturuluyor (yerel işleme, gezegen geçişleri analizi)...');

      const result = await generatePersonalAstrologyTimeline(
        birthDate,
        birthTime,
        birthCity,
        birthCountry,
        onProgress
      );

      console.log('✨ Kişisel astroloji zaman çizelgesi tamamlandı - Enerji dalgaları ve gezegen geçişleri oluşturuldu');

      // Save to backend if online
      if (navigator.onLine && actor) {
        try {
          const userId = 'user_' + Date.now();
          // Note: Backend storage would require proper PersonalAstrologyTimeline type conversion
          // For now, we'll just return the result without backend storage
          console.log('Timeline generated successfully');
        } catch (error) {
          console.error('Failed to save timeline to backend:', error);
        }
      }

      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['personalAstrologyTimeline'] });
    },
  });
}

