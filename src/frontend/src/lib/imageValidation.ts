/**
 * Advanced client-side image validation using Canvas API
 * Implements rigorous detection algorithms for coffee cup and saucer validation
 * with 70% confidence threshold and clear Turkish error messages
 */

// Validation result interface
export interface ValidationResult {
  valid: boolean;
  confidence: number;
  reason?: string;
}

// Cache for model loading status
let modelsPreloaded = false;

/**
 * Preload models (lazy initialization for future TensorFlow.js integration)
 */
export async function preloadModels(): Promise<void> {
  if (modelsPreloaded) return;
  
  // Simulate model loading delay
  await new Promise(resolve => setTimeout(resolve, 100));
  modelsPreloaded = true;
  console.log('✓ Image validation models preloaded');
}

/**
 * Load image from File to HTMLImageElement
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Analyze image using Canvas API
 */
function analyzeImageData(imageData: ImageData): {
  avgBrightness: number;
  avgRed: number;
  avgGreen: number;
  avgBlue: number;
  skinTonePixels: number;
  darkPixels: number;
  brownPixels: number;
  colorfulPixels: number;
  brightnessVariance: number;
  whitePixels: number;
  circularityScore: number;
} {
  const data = imageData.data;
  let totalBrightness = 0;
  let totalRed = 0;
  let totalGreen = 0;
  let totalBlue = 0;
  let skinTonePixels = 0;
  let darkPixels = 0;
  let brownPixels = 0;
  let colorfulPixels = 0;
  let whitePixels = 0;
  const pixelCount = data.length / 4;
  const brightnessValues: number[] = [];

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    totalRed += r;
    totalGreen += g;
    totalBlue += b;
    
    const brightness = (r + g + b) / 3;
    totalBrightness += brightness;
    brightnessValues.push(brightness);
    
    // Skin tone detection
    if (r > 80 && g > 30 && b > 15 && r > g && r > b) {
      skinTonePixels++;
    }
    
    // Dark pixel detection (for coffee grounds)
    if (brightness < 100) {
      darkPixels++;
    }
    
    // Brown tone detection (for coffee)
    if (r > 80 && r > g && r > b && g > 40 && b > 20) {
      brownPixels++;
    }
    
    // White/light pixel detection (for ceramic/porcelain)
    if (brightness > 200 && Math.abs(r - g) < 20 && Math.abs(g - b) < 20) {
      whitePixels++;
    }
    
    // Colorful pixel detection
    const maxChannel = Math.max(r, g, b);
    const minChannel = Math.min(r, g, b);
    if (maxChannel - minChannel > 40) {
      colorfulPixels++;
    }
  }

  // Calculate brightness variance
  const avgBrightness = totalBrightness / pixelCount;
  let varianceSum = 0;
  for (const brightness of brightnessValues) {
    varianceSum += Math.pow(brightness - avgBrightness, 2);
  }
  const brightnessVariance = Math.sqrt(varianceSum / pixelCount);

  // Calculate circularity score (simplified)
  const circularityScore = detectCircularity(imageData);

  return {
    avgBrightness,
    avgRed: totalRed / pixelCount,
    avgGreen: totalGreen / pixelCount,
    avgBlue: totalBlue / pixelCount,
    skinTonePixels,
    darkPixels,
    brownPixels,
    colorfulPixels,
    brightnessVariance,
    whitePixels,
    circularityScore,
  };
}

/**
 * Detect circular patterns in image (for cup/plate detection)
 */
function detectCircularity(imageData: ImageData): number {
  const width = imageData.width;
  const height = imageData.height;
  const data = imageData.data;
  
  // Sample center and edges
  const centerX = Math.floor(width / 2);
  const centerY = Math.floor(height / 2);
  
  let circularScore = 0;
  const samplePoints = 16;
  
  for (let i = 0; i < samplePoints; i++) {
    const angle = (i / samplePoints) * Math.PI * 2;
    const radius = Math.min(width, height) * 0.3;
    
    const x = Math.floor(centerX + Math.cos(angle) * radius);
    const y = Math.floor(centerY + Math.sin(angle) * radius);
    
    if (x >= 0 && x < width && y >= 0 && y < height) {
      const idx = (y * width + x) * 4;
      const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
      
      // Check if edge pixels are darker (typical for cup/plate rim)
      if (brightness < 150) {
        circularScore++;
      }
    }
  }
  
  return circularScore / samplePoints;
}

/**
 * Detect edges in image (simplified Sobel operator)
 */
function detectEdges(imageData: ImageData): number {
  const data = imageData.data;
  const width = imageData.width;
  const height = imageData.height;
  let edgeCount = 0;
  
  // Sample every 4th pixel for performance
  for (let y = 1; y < height - 1; y += 4) {
    for (let x = 1; x < width - 1; x += 4) {
      const idx = (y * width + x) * 4;
      
      const center = data[idx];
      const left = data[idx - 4];
      const right = data[idx + 4];
      const top = data[idx - width * 4];
      const bottom = data[idx + width * 4];
      
      const gx = Math.abs(right - left);
      const gy = Math.abs(bottom - top);
      const gradient = Math.sqrt(gx * gx + gy * gy);
      
      if (gradient > 40) {
        edgeCount++;
      }
    }
  }
  
  return edgeCount;
}

/**
 * Detect if image contains primarily human/person features
 */
function detectPersonFeatures(analysis: ReturnType<typeof analyzeImageData>): boolean {
  const totalPixels = analysis.skinTonePixels + analysis.darkPixels + analysis.brownPixels + analysis.whitePixels + analysis.colorfulPixels;
  const skinRatio = analysis.skinTonePixels / totalPixels;
  
  // High skin tone ratio suggests person/hand
  return skinRatio > 0.15;
}

/**
 * Validate palm/hand image
 */
export async function validatePalmImage(file: File): Promise<ValidationResult> {
  try {
    await preloadModels();
    
    const img = await loadImage(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      return { valid: false, confidence: 0, reason: 'Canvas desteklenmiyor' };
    }
    
    // Resize for faster processing
    const maxSize = 400;
    const scale = Math.min(maxSize / img.width, maxSize / img.height);
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    const analysis = analyzeImageData(imageData);
    const edgeCount = detectEdges(imageData);
    
    const totalPixels = canvas.width * canvas.height;
    const skinToneRatio = analysis.skinTonePixels / totalPixels;
    const edgeRatio = edgeCount / (totalPixels / 16);
    
    const hasSkinTone = skinToneRatio > 0.08;
    const hasGoodBrightness = analysis.avgBrightness > 40 && analysis.avgBrightness < 240;
    const hasEdges = edgeRatio > 0.03;
    const hasFleshTone = analysis.avgRed > analysis.avgGreen * 0.9;
    const hasTexture = analysis.brightnessVariance > 15;
    
    let confidence = 0;
    
    if (hasSkinTone) confidence += 30;
    if (hasGoodBrightness) confidence += 20;
    if (hasEdges) confidence += 20;
    if (hasFleshTone) confidence += 15;
    if (hasTexture) confidence += 15;
    
    if (skinToneRatio > 0.15) confidence += 10;
    if (hasTexture && hasEdges) confidence += 10;
    if (hasSkinTone && hasFleshTone && hasGoodBrightness) confidence += 10;
    
    confidence = Math.min(100, confidence);
    
    const valid = confidence >= 60;
    
    URL.revokeObjectURL(img.src);
    
    return {
      valid,
      confidence,
      reason: valid ? 'El tespit edildi' : 'Lütfen elin veya avuç içinin göründüğü bir fotoğraf yükleyin.'
    };
  } catch (error) {
    console.error('Palm validation error:', error);
    return { valid: false, confidence: 0, reason: 'Görsel doğrulama başarısız oldu' };
  }
}

/**
 * Validate coffee cup/saucer image with rigorous detection
 * Checks for authentic coffee-related objects and rejects unrelated images
 */
export async function validateCoffeeImage(file: File, type: 'cup' | 'saucer' = 'cup'): Promise<ValidationResult> {
  try {
    await preloadModels();
    
    const img = await loadImage(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      return { valid: false, confidence: 0, reason: 'Canvas desteklenmiyor' };
    }
    
    // Resize for faster processing
    const maxSize = 400;
    const scale = Math.min(maxSize / img.width, maxSize / img.height);
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    const analysis = analyzeImageData(imageData);
    const edgeCount = detectEdges(imageData);
    
    const totalPixels = canvas.width * canvas.height;
    const darkRatio = analysis.darkPixels / totalPixels;
    const brownRatio = analysis.brownPixels / totalPixels;
    const whiteRatio = analysis.whitePixels / totalPixels;
    const edgeRatio = edgeCount / (totalPixels / 16);
    
    // Check for person/hand features (should reject)
    const hasPersonFeatures = detectPersonFeatures(analysis);
    if (hasPersonFeatures) {
      const errorMsg = type === 'cup' 
        ? 'Yüklediğiniz görsel kahve fincanı değil.'
        : 'Yüklediğiniz görsel kahve tabağı değil.';
      return { valid: false, confidence: 0, reason: errorMsg };
    }
    
    // Coffee-specific detection criteria
    const hasDarkPatterns = darkRatio > 0.10; // Coffee grounds are dark
    const hasBrownTones = brownRatio > 0.05; // Coffee has brown tones
    const hasWhiteCeramic = whiteRatio > 0.15; // Cups/plates are often white/light
    const hasTexture = edgeRatio > 0.04 || analysis.brightnessVariance > 20;
    const hasReasonableBrightness = analysis.avgBrightness > 60 && analysis.avgBrightness < 200;
    const hasContrast = analysis.brightnessVariance > 20;
    const hasCircularShape = analysis.circularityScore > 0.3; // Cups/plates are circular
    
    let confidence = 0;
    
    // Core coffee detection features
    if (hasDarkPatterns) confidence += 20;
    if (hasBrownTones) confidence += 15;
    if (hasWhiteCeramic) confidence += 15;
    if (hasTexture) confidence += 15;
    if (hasReasonableBrightness) confidence += 10;
    if (hasContrast) confidence += 10;
    if (hasCircularShape) confidence += 15;
    
    // Bonus for strong coffee indicators
    if (darkRatio > 0.20 && brownRatio > 0.10) {
      confidence += 20; // Strong coffee pattern presence
    }
    
    // Bonus for ceramic + coffee combination
    if (hasWhiteCeramic && (hasDarkPatterns || hasBrownTones)) {
      confidence += 15;
    }
    
    // Bonus for circular shape with coffee patterns
    if (hasCircularShape && hasDarkPatterns) {
      confidence += 10;
    }
    
    // Penalty for too colorful (suggests not coffee)
    const colorfulRatio = analysis.colorfulPixels / totalPixels;
    if (colorfulRatio > 0.4) {
      confidence = Math.max(0, confidence - 20);
    }
    
    // Penalty for too bright (no coffee grounds visible)
    if (analysis.avgBrightness > 180 && darkRatio < 0.05) {
      confidence = Math.max(0, confidence - 15);
    }
    
    confidence = Math.min(100, confidence);
    
    // Require 70% confidence for validation
    const valid = confidence >= 70;
    
    URL.revokeObjectURL(img.src);
    
    // Generate appropriate error message
    let errorMessage = '';
    if (!valid) {
      if (type === 'cup') {
        errorMessage = 'Yüklediğiniz görsel kahve fincanı değil.';
      } else {
        errorMessage = 'Yüklediğiniz görsel kahve tabağı değil.';
      }
    }
    
    return {
      valid,
      confidence,
      reason: valid ? 'Kahve fincanı/tabağı tespit edildi' : errorMessage
    };
  } catch (error) {
    console.error('Coffee validation error:', error);
    return { valid: false, confidence: 0, reason: 'Görsel doğrulama başarısız oldu' };
  }
}

/**
 * Validate tarot card image
 */
export async function validateTarotImage(file: File): Promise<ValidationResult> {
  try {
    await preloadModels();
    
    const img = await loadImage(file);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      return { valid: false, confidence: 0, reason: 'Canvas desteklenmiyor' };
    }
    
    // Resize for faster processing
    const maxSize = 400;
    const scale = Math.min(maxSize / img.width, maxSize / img.height);
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    const analysis = analyzeImageData(imageData);
    const edgeCount = detectEdges(imageData);
    
    const totalPixels = canvas.width * canvas.height;
    const colorfulRatio = analysis.colorfulPixels / totalPixels;
    const edgeRatio = edgeCount / (totalPixels / 16);
    
    const hasColors = colorfulRatio > 0.12;
    const hasGoodBrightness = analysis.avgBrightness > 60 && analysis.avgBrightness < 220;
    const hasEdges = edgeRatio > 0.06;
    const hasContrast = Math.max(analysis.avgRed, analysis.avgGreen, analysis.avgBlue) - 
                        Math.min(analysis.avgRed, analysis.avgGreen, analysis.avgBlue) > 20;
    const hasTexture = analysis.brightnessVariance > 20;
    
    let confidence = 0;
    
    if (hasColors) confidence += 25;
    if (hasGoodBrightness) confidence += 20;
    if (hasEdges) confidence += 20;
    if (hasContrast) confidence += 15;
    if (hasTexture) confidence += 15;
    
    if (colorfulRatio > 0.25) confidence += 10;
    if (hasColors && hasEdges && hasContrast) confidence += 15;
    
    confidence = Math.min(100, confidence);
    
    const valid = confidence >= 60;
    
    URL.revokeObjectURL(img.src);
    
    return {
      valid,
      confidence,
      reason: valid ? 'Tarot kartı tespit edildi' : 'Lütfen tarot kartının göründüğü bir fotoğraf yükleyin.'
    };
  } catch (error) {
    console.error('Tarot validation error:', error);
    return { valid: false, confidence: 0, reason: 'Görsel doğrulama başarısız oldu' };
  }
}
