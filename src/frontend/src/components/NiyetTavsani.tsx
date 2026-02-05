import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

const NIYET_PHRASES = [
  "Bugün sevgiyle dolu bir gün geçireceksin 💜",
  "Şans kapını çalacak, hazır ol ✨",
  "İçindeki güç seni zirveye taşıyacak 🌟",
  "Huzur ve sükûnet seninle olsun 🕊️",
  "Yeni başlangıçlar seni bekliyor 🌅",
  "Bolluk ve bereket kapına gelecek 🌾",
  "Cesaretinle her engeli aşacaksın 🦁",
  "Şifa ve sağlık seninle olsun 🌿",
  "Mutluluk yolunda ilerliyorsun 🌈",
  "Hayallerini gerçekleştirme zamanı 🎯",
  "İyilik sana kat kat dönecek 🌸",
  "Güzel sürprizler yolda 🎁",
  "İçsel huzurunu bulacaksın 🧘",
  "Sevdiklerinle güzel anlar yaşayacaksın 💕",
  "Başarı seninle olacak 🏆",
  "Yeni dostluklar kapında 🤝",
  "Maddi refah yolda 💰",
  "Ruhsal gelişimin hızlanacak 🦋",
  "Koruyucu melekler seninle 👼",
  "Evrenin desteği her zaman yanında 🌌"
];

const COOLDOWN_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const COOLDOWN_KEY = 'niyetTavsaniCooldown';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export function NiyetTavsani() {
  const [currentNiyet, setCurrentNiyet] = useState<string | null>(null);
  const [isHopping, setIsHopping] = useState(false);
  const [showNiyet, setShowNiyet] = useState(false);
  const [usedNiyets, setUsedNiyets] = useState<Set<number>>(new Set());
  const [isCooldown, setIsCooldown] = useState(false);
  const [cooldownEndTime, setCooldownEndTime] = useState<number | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isReactivating, setIsReactivating] = useState(false);

  // Check cooldown status on mount and set up interval
  useEffect(() => {
    checkCooldownStatus();
    
    // Check cooldown every minute
    const cooldownInterval = setInterval(checkCooldownStatus, 60000);
    
    return () => clearInterval(cooldownInterval);
  }, []);

  // Continuous hopping animation (only when not in cooldown)
  useEffect(() => {
    if (isCooldown) return;

    const hopInterval = setInterval(() => {
      setIsHopping(true);
      setTimeout(() => setIsHopping(false), 600);
    }, 3000);

    return () => clearInterval(hopInterval);
  }, [isCooldown]);

  // Generate particles for active state
  useEffect(() => {
    if (isCooldown) {
      setParticles([]);
      return;
    }

    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 8; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          size: Math.random() * 8 + 4,
          duration: Math.random() * 2 + 2,
          delay: Math.random() * 2,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
    const particleInterval = setInterval(generateParticles, 4000);

    return () => clearInterval(particleInterval);
  }, [isCooldown]);

  const checkCooldownStatus = () => {
    const storedCooldown = localStorage.getItem(COOLDOWN_KEY);
    
    if (storedCooldown) {
      const endTime = parseInt(storedCooldown, 10);
      const now = Date.now();
      
      if (now < endTime) {
        // Still in cooldown
        setIsCooldown(true);
        setCooldownEndTime(endTime);
      } else {
        // Cooldown expired - trigger reactivation animation
        if (isCooldown) {
          triggerReactivation();
        }
        setIsCooldown(false);
        setCooldownEndTime(null);
        localStorage.removeItem(COOLDOWN_KEY);
      }
    } else {
      setIsCooldown(false);
      setCooldownEndTime(null);
    }
  };

  const triggerReactivation = () => {
    setIsReactivating(true);
    setTimeout(() => setIsReactivating(false), 1500);
  };

  const handleRabbitClick = () => {
    if (isCooldown) {
      // Show remaining time message
      if (cooldownEndTime) {
        const remainingHours = Math.ceil((cooldownEndTime - Date.now()) / (60 * 60 * 1000));
        setCurrentNiyet(`Tavşan dinleniyor... ${remainingHours} saat sonra tekrar deneyin 🐰💤`);
        setShowNiyet(true);
        setTimeout(() => setShowNiyet(false), 3000);
      }
      return;
    }

    // Get random niyet that hasn't been used recently
    let availableIndices = NIYET_PHRASES.map((_, i) => i).filter(i => !usedNiyets.has(i));
    
    // Reset if all have been used
    if (availableIndices.length === 0) {
      setUsedNiyets(new Set());
      availableIndices = NIYET_PHRASES.map((_, i) => i);
    }

    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    const selectedNiyet = NIYET_PHRASES[randomIndex];

    // Update used niyets
    setUsedNiyets(prev => new Set([...prev, randomIndex]));

    // Show niyet with animation
    setCurrentNiyet(selectedNiyet);
    setShowNiyet(true);

    // Trigger hop animation
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 600);

    // Set cooldown
    const endTime = Date.now() + COOLDOWN_DURATION;
    localStorage.setItem(COOLDOWN_KEY, endTime.toString());
    setIsCooldown(true);
    setCooldownEndTime(endTime);

    // Hide niyet after 5 seconds
    setTimeout(() => {
      setShowNiyet(false);
    }, 5000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center py-8 px-4">
      {/* Niyet Text Display */}
      {showNiyet && currentNiyet && (
        <div 
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 -translate-y-full mb-4 z-20"
          style={{
            animation: 'fadeInGlow 0.5s ease-out forwards'
          }}
        >
          <div className="relative bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 border-2 border-purple-300/50 rounded-2xl px-6 py-4 shadow-2xl max-w-xs md:max-w-md">
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-100 border-r-2 border-b-2 border-purple-300/50 rotate-45"></div>
            <p className="text-center text-gray-800 font-medium text-sm md:text-base leading-relaxed">
              {currentNiyet}
            </p>
            <div className="absolute top-2 right-2">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {/* Rabbit Container */}
      <div className="relative">
        {/* Enhanced Glow Effect - changes based on state */}
        <div 
          className={`absolute inset-0 rounded-full blur-xl transition-all duration-1000 ${
            isCooldown 
              ? 'bg-gradient-radial from-gray-300/20 via-gray-200/10 to-transparent animate-pulse-slow opacity-40'
              : isReactivating
              ? 'bg-gradient-radial from-yellow-300/60 via-purple-300/40 to-transparent animate-glow'
              : 'bg-gradient-radial from-purple-300/50 via-pink-200/30 to-transparent animate-pulse-slow'
          }`}
        ></div>
        
        {/* Particle Effects - only when active */}
        {!isCooldown && particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute pointer-events-none"
            style={{
              left: `calc(50% + ${particle.x}px)`,
              top: `calc(50% + ${particle.y}px)`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `particle-float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 to-pink-400 opacity-60 blur-sm"></div>
          </div>
        ))}
        
        {/* Rabbit Image */}
        <button
          onClick={handleRabbitClick}
          className={`relative transition-all duration-300 focus:outline-none focus:ring-4 rounded-full ${
            isCooldown 
              ? 'cursor-not-allowed opacity-50 grayscale focus:ring-gray-300/50' 
              : 'cursor-pointer hover:scale-110 focus:ring-purple-300/50'
          } ${
            isHopping && !isCooldown ? 'animate-hop' : ''
          } ${
            isReactivating ? 'animate-reactivate' : ''
          }`}
          aria-label={isCooldown ? "Niyet Tavşanı - Dinleniyor" : "Niyet Tavşanı - Tıklayın"}
          disabled={isCooldown && !showNiyet}
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40">
            <img
              src="/assets/generated/niyet-tavşanı-transparent.dim_200x200.png"
              alt="Niyet Tavşanı"
              className={`w-full h-full object-contain drop-shadow-2xl transition-all duration-500 ${
                isCooldown ? 'filter brightness-75' : ''
              }`}
            />
            
            {/* Sparkle effects - only when active */}
            {!isCooldown && (
              <>
                <div className="absolute top-0 right-0 w-6 h-6 text-yellow-300 animate-sparkle-1">✨</div>
                <div className="absolute bottom-2 left-2 w-5 h-5 text-pink-300 animate-sparkle-2">✨</div>
                <div className="absolute top-1/2 right-0 w-4 h-4 text-purple-300 animate-sparkle-3">✨</div>
              </>
            )}
            
            {/* Resting animation indicator */}
            {isCooldown && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="text-4xl animate-breathing">💤</div>
              </div>
            )}
          </div>
        </button>

        {/* Label */}
        <div className="text-center mt-4">
          <p className={`text-lg md:text-xl font-semibold transition-all duration-500 ${
            isCooldown 
              ? 'text-gray-500'
              : 'bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent'
          }`}>
            Niyet Tavşanı
          </p>
          <p className={`text-sm mt-1 transition-all duration-500 ${
            isCooldown ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {isCooldown 
              ? 'Dinleniyor... 24 saat sonra tekrar' 
              : 'Tıklayın ve niyetinizi alın'
            }
          </p>
        </div>
      </div>
    </div>
  );
}
