/**
 * Ad integration helper for web-based medium rectangle ads
 * This file provides utilities for showing inline/native ads in deeper sections
 */

export interface AdPlacement {
  containerId: string;
  adUnitId: string;
  section: string;
}

// Medium rectangle ad placements for deeper engagement sections
export const AD_PLACEMENTS: AdPlacement[] = [
  {
    containerId: 'frekanshane-ad',
    adUnitId: 'ca-app-pub-7936595519986908/3821584025',
    section: 'frekanshane'
  },
  {
    containerId: 'analizler-ad',
    adUnitId: 'ca-app-pub-7936595519986908/3821584025',
    section: 'analizler'
  }
];

/**
 * Check if running in Android WebView
 */
export function isAndroidWebView(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  return ua.includes('wv') || ua.includes('android');
}

/**
 * Create ad container element with mystical styling
 */
export function createAdContainer(containerId: string): HTMLDivElement {
  const container = document.createElement('div');
  container.id = containerId;
  container.className = 'ad-container mystical-ad';
  container.style.cssText = `
    width: 100%;
    max-width: 300px;
    height: 250px;
    margin: 2rem auto;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.5s ease-in;
    border-radius: 12px;
    overflow: hidden;
  `;
  return container;
}

/**
 * Show ad with soft fade-in animation
 */
export function showAdWithAnimation(containerId: string): void {
  const container = document.getElementById(containerId);
  if (container) {
    setTimeout(() => {
      container.style.opacity = '1';
    }, 100);
  }
}

/**
 * Hide ad container on failure (no blank space)
 */
export function hideAdContainer(containerId: string): void {
  const container = document.getElementById(containerId);
  if (container) {
    container.style.display = 'none';
  }
}

/**
 * Inject ad placeholder in section
 * Note: Actual ad loading is handled by Android native code
 */
export function injectAdPlaceholder(section: string): void {
  if (!isAndroidWebView()) return;
  
  const placement = AD_PLACEMENTS.find(p => p.section === section);
  if (!placement) return;
  
  const sectionElement = document.querySelector(`[data-section="${section}"]`);
  if (!sectionElement) return;
  
  // Check if ad already exists
  if (document.getElementById(placement.containerId)) return;
  
  const adContainer = createAdContainer(placement.containerId);
  
  // Insert ad mid-content (after first major content block)
  const contentBlocks = sectionElement.querySelectorAll('.content-block, section, article');
  if (contentBlocks.length > 0) {
    const insertAfter = contentBlocks[Math.floor(contentBlocks.length / 2)];
    insertAfter.parentNode?.insertBefore(adContainer, insertAfter.nextSibling);
  } else {
    sectionElement.appendChild(adContainer);
  }
}
