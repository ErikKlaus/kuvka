import {
  registerServiceWorker,
  resetServiceWorkerRegistrationForTest,
} from './registerServiceWorker';

interface MockServiceWorkerContainer {
  register: jest.Mock<Promise<unknown>, [string, { scope: string }]>;
}

describe('registerServiceWorker', () => {
  const originalWindow = globalThis.window;
  const originalNavigator = globalThis.navigator;
  const originalDocument = globalThis.document;

  beforeEach(() => {
    resetServiceWorkerRegistrationForTest();
  });

  afterEach(() => {
    Object.defineProperty(globalThis, 'window', {
      value: originalWindow,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: originalNavigator,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'document', {
      value: originalDocument,
      configurable: true,
      writable: true,
    });
    jest.restoreAllMocks();
  });

  it('tidak gagal ketika serviceWorker tidak tersedia di navigator', () => {
    Object.defineProperty(globalThis, 'window', {
      value: {},
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: {},
      configurable: true,
      writable: true,
    });

    expect(() => registerServiceWorker()).not.toThrow();
  });

  it('mendaftarkan /sw.js dengan scope / ketika dokumen sudah selesai dimuat', () => {
    const sw: MockServiceWorkerContainer = {
      register: jest.fn().mockResolvedValue({}),
    };
    Object.defineProperty(globalThis, 'window', {
      value: { addEventListener: jest.fn() },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: { serviceWorker: sw },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'document', {
      value: { readyState: 'complete' },
      configurable: true,
      writable: true,
    });

    registerServiceWorker();
    registerServiceWorker();

    expect(sw.register).toHaveBeenCalledTimes(1);
    expect(sw.register).toHaveBeenCalledWith('/sw.js', { scope: '/' });
  });

  it('menunda pendaftaran sampai event load saat dokumen masih dimuat', () => {
    const sw: MockServiceWorkerContainer = {
      register: jest.fn().mockResolvedValue({}),
    };
    let onLoad: (() => void) | undefined;
    const addEventListener = jest.fn((event: string, listener: () => void) => {
      if (event === 'load') {
        onLoad = listener;
      }
    });

    Object.defineProperty(globalThis, 'window', {
      value: { addEventListener },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'navigator', {
      value: { serviceWorker: sw },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, 'document', {
      value: { readyState: 'loading' },
      configurable: true,
      writable: true,
    });

    registerServiceWorker();
    expect(sw.register).not.toHaveBeenCalled();
    expect(addEventListener).toHaveBeenCalledWith('load', expect.any(Function), { once: true });

    onLoad?.();
    expect(sw.register).toHaveBeenCalledWith('/sw.js', { scope: '/' });
  });
});
