import { useState } from 'react';
import { ArrowLeft, Sparkles, Flower2, Zap, Wind, Star, Sun, Moon, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SymbolMatchingGame } from '@/components/games/SymbolMatchingGame';
import { SpiritualGardenGame } from '@/components/games/SpiritualGardenGame';
import { EnergyCollectionGame } from '@/components/games/EnergyCollectionGame';
import { FlowEnergyGame } from '@/components/games/FlowEnergyGame';
import { TouchDisperseMistGame } from '@/components/games/TouchDisperseMistGame';
import SymbolMeditationGame from '@/components/games/SymbolMeditationGame';
import LightRitualGame from '@/components/games/LightRitualGame';
import MoonPhaseGame from '@/components/games/MoonPhaseGame';
import SilentExplorationGame from '@/components/games/SilentExplorationGame';

type GameType = 
  | 'menu' 
  | 'symbol-matching' 
  | 'spiritual-garden' 
  | 'energy-collection' 
  | 'flow-energy' 
  | 'touch-disperse'
  | 'symbol-meditation'
  | 'light-ritual'
  | 'moon-phase'
  | 'silent-exploration';

export default function MiniGamesSection({ onBack }: { onBack: () => void }) {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');

  const games = [
    {
      id: 'symbol-matching' as GameType,
      name: 'Sembolleri Birleştir',
      description: 'Mistik sembolleri birleştirerek enerji patlamaları yarat',
      icon: Sparkles,
      gradient: 'from-purple-400 via-pink-400 to-rose-400',
    },
    {
      id: 'spiritual-garden' as GameType,
      name: 'Ruhani Bahçe',
      description: 'Kendi meditasyon bahçeni inşa et ve büyüt',
      icon: Flower2,
      gradient: 'from-green-400 via-emerald-400 to-teal-400',
    },
    {
      id: 'energy-collection' as GameType,
      name: 'Enerji Toplama',
      description: 'Renkli enerji kürelerini topla ve dengeyi sağla',
      icon: Zap,
      gradient: 'from-yellow-400 via-orange-400 to-red-400',
    },
    {
      id: 'flow-energy' as GameType,
      name: 'Enerji Akışı',
      description: 'Akan şekilleri yönlendir ve akış hissi yarat',
      icon: Wind,
      gradient: 'from-blue-400 via-cyan-400 to-teal-400',
    },
    {
      id: 'touch-disperse' as GameType,
      name: 'Sis Perdesi',
      description: 'Yıldızlara ve sis bulutlarına dokunarak dağıt',
      icon: Star,
      gradient: 'from-indigo-400 via-purple-400 to-pink-400',
    },
    {
      id: 'symbol-meditation' as GameType,
      name: 'Sembol Meditasyonu',
      description: 'Tek bir mistik sembole odaklanarak meditasyon yap',
      icon: Eye,
      gradient: 'from-violet-400 via-purple-400 to-fuchsia-400',
    },
    {
      id: 'light-ritual' as GameType,
      name: 'Işık Ritüeli',
      description: 'Ekrana dokunarak ışık dalgaları yarat',
      icon: Sun,
      gradient: 'from-amber-400 via-yellow-400 to-orange-400',
    },
    {
      id: 'moon-phase' as GameType,
      name: 'Ay Döngüsü Takibi',
      description: 'Ay evrelerinin akışını izle ve huzur bul',
      icon: Moon,
      gradient: 'from-slate-400 via-gray-400 to-zinc-400',
    },
    {
      id: 'silent-exploration' as GameType,
      name: 'Sessiz Keşif',
      description: 'Kelimesiz mistik bir alanda keşfe çık',
      icon: Star,
      gradient: 'from-pink-400 via-rose-400 to-red-400',
    },
  ];

  if (currentGame === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-orange-300 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              onClick={onBack}
              variant="ghost"
              size="icon"
              className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
              Mini Oyunlar
            </h1>
          </div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => {
              const Icon = game.icon;
              return (
                <button
                  key={game.id}
                  onClick={() => setCurrentGame(game.id)}
                  className="group relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 text-left"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${game.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                  
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${game.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                      {game.name}
                    </h3>
                    
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {game.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Render selected game
  return (
    <div className="min-h-screen">
      {currentGame === 'symbol-matching' && (
        <SymbolMatchingGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'spiritual-garden' && (
        <SpiritualGardenGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'energy-collection' && (
        <EnergyCollectionGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'flow-energy' && (
        <FlowEnergyGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'touch-disperse' && (
        <TouchDisperseMistGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'symbol-meditation' && (
        <SymbolMeditationGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'light-ritual' && (
        <LightRitualGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'moon-phase' && (
        <MoonPhaseGame onBack={() => setCurrentGame('menu')} />
      )}
      {currentGame === 'silent-exploration' && (
        <SilentExplorationGame onBack={() => setCurrentGame('menu')} />
      )}
    </div>
  );
}
