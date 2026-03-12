import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Sparkles, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface SpiritualGardenGameProps {
  onBack: () => void;
}

interface GardenElement {
  id: string;
  type: string;
  image: string;
  x: number;
  y: number;
}

interface DailyTask {
  id: string;
  text: string;
  completed: boolean;
}

export function SpiritualGardenGame({ onBack }: SpiritualGardenGameProps) {
  const [gardenElements, setGardenElements] = useState<GardenElement[]>([]);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>([]);

  const availableElements = [
    { type: 'plant', image: '/assets/generated/mystical-plant-1-transparent.dim_150x150.png', name: 'Mistik Bitki' },
    { type: 'crystal', image: '/assets/generated/garden-crystal-transparent.dim_100x100.png', name: 'Kristal' },
    { type: 'moonlight', image: '/assets/generated/moonlight-effect-transparent.dim_200x200.png', name: 'Ay Işığı' },
  ];

  useEffect(() => {
    // Load saved garden from localStorage
    const saved = localStorage.getItem('spiritualGarden');
    if (saved) {
      setGardenElements(JSON.parse(saved));
    }

    // Initialize daily tasks
    const tasks: DailyTask[] = [
      { id: '1', text: 'Bir bitki ekle', completed: false },
      { id: '2', text: 'Ay ışığını etkinleştir', completed: false },
      { id: '3', text: 'Bir kristal yerleştir', completed: false },
    ];
    setDailyTasks(tasks);
  }, []);

  useEffect(() => {
    // Save garden to localStorage
    localStorage.setItem('spiritualGarden', JSON.stringify(gardenElements));
  }, [gardenElements]);

  const addElement = (type: string, image: string) => {
    const newElement: GardenElement = {
      id: `element-${Date.now()}`,
      type,
      image,
      x: Math.random() * 60 + 20,
      y: Math.random() * 60 + 20,
    };
    setGardenElements(prev => [...prev, newElement]);

    // Check and complete tasks
    if (type === 'plant') {
      completeTask('1');
    } else if (type === 'moonlight') {
      completeTask('2');
    } else if (type === 'crystal') {
      completeTask('3');
    }
  };

  const removeElement = (id: string) => {
    setGardenElements(prev => prev.filter(el => el.id !== id));
    setSelectedElement(null);
  };

  const completeTask = (taskId: string) => {
    setDailyTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    );
  };

  const resetGarden = () => {
    setGardenElements([]);
    setSelectedElement(null);
    localStorage.removeItem('spiritualGarden');
    
    // Reset daily tasks
    const tasks: DailyTask[] = [
      { id: '1', text: 'Bir bitki ekle', completed: false },
      { id: '2', text: 'Ay ışığını etkinleştir', completed: false },
      { id: '3', text: 'Bir kristal yerleştir', completed: false },
    ];
    setDailyTasks(tasks);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="rounded-full border-2 border-primary/30 hover:border-primary/60"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Ruhani Bahçe
            </h2>
            <p className="text-sm text-muted-foreground">Kendi mistik bahçenizi oluşturun</p>
          </div>
        </div>
        
        {/* Reset Button */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
            >
              <RotateCcw className="h-4 w-4" />
              Bahçeyi Sıfırla
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Bahçeyi Sıfırlamak İstiyor Musunuz?</AlertDialogTitle>
              <AlertDialogDescription>
                Bu işlem tüm bahçe öğelerinizi ve görev ilerlemesini silecektir. Bu işlem geri alınamaz.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>İptal</AlertDialogCancel>
              <AlertDialogAction onClick={resetGarden} className="bg-red-600 hover:bg-red-700">
                Evet, Sıfırla
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Garden Canvas */}
        <div className="lg:col-span-2">
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-emerald-100/80 via-green-100/60 to-teal-100/60 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-gradient-to-br from-green-200/50 to-emerald-300/50 overflow-hidden">
                {/* Garden Elements */}
                {gardenElements.map((element) => (
                  <button
                    key={element.id}
                    onClick={() => setSelectedElement(element.id)}
                    className={`absolute transition-all duration-300 ${
                      selectedElement === element.id
                        ? 'scale-110 z-10'
                        : 'hover:scale-105'
                    }`}
                    style={{
                      left: `${element.x}%`,
                      top: `${element.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <img
                      src={element.image}
                      alt={element.type}
                      className={`w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-lg ${
                        selectedElement === element.id ? 'animate-pulse' : ''
                      }`}
                    />
                    {selectedElement === element.id && (
                      <div className="absolute inset-0 bg-purple-500/20 rounded-full animate-ping" />
                    )}
                  </button>
                ))}

                {/* Ambient Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-300/50 rounded-full animate-float"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + (i % 2) * 20}%`,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedElement && (
            <div className="mt-4 flex justify-center">
              <Button
                variant="destructive"
                onClick={() => removeElement(selectedElement)}
                className="gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Seçili Öğeyi Kaldır
              </Button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Available Elements */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Öğeler Ekle
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {availableElements.map((element) => (
                <Button
                  key={element.type}
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => addElement(element.type, element.image)}
                >
                  <img
                    src={element.image}
                    alt={element.name}
                    className="w-8 h-8 object-contain"
                  />
                  <span>{element.name}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Daily Tasks */}
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Günlük Görevler
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-40">
                <div className="space-y-2">
                  {dailyTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-2 p-2 rounded-lg ${
                        task.completed
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          task.completed
                            ? 'bg-green-500 border-green-600'
                            : 'border-gray-400'
                        }`}
                      >
                        {task.completed && <span className="text-white text-xs">✓</span>}
                      </div>
                      <span className="text-sm">{task.text}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Instructions */}
      <Card className="border-2 border-primary/20 bg-white/80">
        <CardContent className="p-4 text-center text-sm text-muted-foreground">
          <p>🌱 Bahçenize öğeler ekleyin ve günlük görevleri tamamlayın</p>
          <p className="mt-2">✨ Bahçeniz otomatik olarak kaydedilir</p>
          <p className="mt-2">🔄 Yeni bir bahçe başlatmak için "Bahçeyi Sıfırla" butonunu kullanın</p>
        </CardContent>
      </Card>
    </div>
  );
}
