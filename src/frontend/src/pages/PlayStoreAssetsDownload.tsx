import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, ArrowLeft } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

const PlayStoreAssetsDownload: React.FC = () => {
  const navigate = useNavigate();

  const handleDownload = async () => {
    try {
      // Create a simple download trigger for the ZIP file
      // In production, this would point to a pre-built ZIP file hosted on your server
      const link = document.createElement('a');
      link.href = '/assets/MistikHane_PlayStore_Gorseller.zip';
      link.download = 'MistikHane_PlayStore_Gorseller.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('İndirme başarısız oldu. Lütfen tekrar deneyin.');
    }
  };

  const assets = [
    { name: 'app-icon.jpeg', size: '512×512', description: 'Uygulama ikonu' },
    { name: 'feature-graphic.jpeg', size: '1024×500', description: 'Öne çıkan grafik' },
    { name: 'screenshot-homepage.jpeg', size: '1080×1920', description: 'Ana sayfa ekran görüntüsü' },
    { name: 'screenshot-analizler.jpeg', size: '1080×1920', description: 'Analizler ekran görüntüsü' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Button
          onClick={() => navigate({ to: '/' })}
          variant="ghost"
          className="mb-6 hover:bg-white/50"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Ana Sayfaya Dön
        </Button>

        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-6">
          <h1 className="text-3xl font-bold text-purple-900 mb-2">
            Play Store Görselleri
          </h1>
          <p className="text-gray-600">
            MistikHane uygulaması için Play Store görselleri paketi
          </p>
        </div>

        {/* Assets List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-6">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">
            Paket İçeriği
          </h2>
          <div className="space-y-3">
            {assets.map((asset, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{asset.name}</p>
                  <p className="text-sm text-gray-600">{asset.description}</p>
                </div>
                <span className="text-sm font-mono text-purple-600 bg-white px-3 py-1 rounded-full">
                  {asset.size}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Download Button */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <Button
              onClick={handleDownload}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              ZIP Dosyasını İndir
            </Button>
            <p className="text-sm text-gray-600 mt-4">
              Dosya adı: <span className="font-mono">MistikHane_PlayStore_Gorseller.zip</span>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Opera ve tüm modern tarayıcılarla uyumludur
            </p>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mt-6">
          <h2 className="text-xl font-semibold text-purple-900 mb-4">
            Kullanım Talimatları
          </h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Yukarıdaki "ZIP Dosyasını İndir" butonuna tıklayın</li>
            <li>İndirilen ZIP dosyasını açın</li>
            <li>İçindeki JPEG dosyalarını Play Store Console'a yükleyin</li>
            <li>Her görselin doğru boyutta olduğundan emin olun</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default PlayStoreAssetsDownload;
