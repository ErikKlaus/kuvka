const SW_SCRIPT_URL = '/sw.js';
const SW_SCOPE = '/';

let registered = false;

// Menjalankan registrasi service worker dan mencatat peringatan bila gagal.
function performRegistration(): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }
  void navigator.serviceWorker
    .register(SW_SCRIPT_URL, { scope: SW_SCOPE })
    .catch((err: unknown) => {
      console.warn('Service worker registration failed:', err);
    });
}

// Mendaftarkan service worker PWA sekali pada lingkungan browser yang mendukung.
export function registerServiceWorker(): void {
  if (registered) {
    return;
  }
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return;
  }
  if (!('serviceWorker' in navigator)) {
    return;
  }

  registered = true;

  if (typeof document !== 'undefined' && document.readyState === 'complete') {
    performRegistration();
    return;
  }

  window.addEventListener('load', performRegistration, { once: true });
}

// Mereset status registrasi internal khusus untuk pengujian unit.
export function resetServiceWorkerRegistrationForTest(): void {
  registered = false;
}
