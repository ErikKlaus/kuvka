import { useNavigation } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Platform } from 'react-native';

interface BeforeRemoveEvent {
  readonly preventDefault: () => void;
  readonly data?: {
    readonly action?: {
      readonly type?: string;
    };
  };
}

interface NavigationLike {
  readonly addListener?: (
    event: 'beforeRemove',
    listener: (e: BeforeRemoveEvent) => void,
  ) => () => void;
}

export interface LeaveGuardResult {
  readonly isDialogOpen: boolean;
  readonly openDialog: () => void;
  readonly closeDialog: () => void;
  readonly confirmLeave: (onConfirmed: () => void) => void;
}

// Mengambil objek navigasi secara aman agar tidak error di luar NavigationContainer.
function useOptionalNavigation(): NavigationLike | null {
  try {
    return useNavigation() as unknown as NavigationLike;
  } catch {
    return null;
  }
}

// Menangkap gestur kembali di Android, iOS, dan web lalu membuka dialog konfirmasi keluar (W7).
export function useLeaveGuard(enabled = true): LeaveGuardResult {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const isConfirmedRef = useRef(false);
  const navigation = useOptionalNavigation();

  useEffect(() => {
    if (enabled) {
      isConfirmedRef.current = false;
    }
  }, [enabled]);

  const openDialog = useCallback(() => setIsDialogOpen(true), []);
  const closeDialog = useCallback(() => setIsDialogOpen(false), []);
  const confirmLeave = useCallback((onConfirmed: () => void) => {
    isConfirmedRef.current = true;
    setIsDialogOpen(false);
    onConfirmed();
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isConfirmedRef.current) return false;
      setIsDialogOpen(true);
      return true;
    });
    return () => {
      sub.remove();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !navigation?.addListener) return;
    return navigation.addListener('beforeRemove', (e) => {
      const actionType = e.data?.action?.type;
      if (isConfirmedRef.current || actionType === 'REPLACE') return;
      e.preventDefault();
      setIsDialogOpen(true);
    });
  }, [enabled, navigation]);

  useEffect(() => {
    if (!enabled || Platform.OS !== 'web' || typeof window === 'undefined') return;
    if (typeof window.history?.pushState !== 'function') return;

    const guardState = { kuvkaLeaveGuard: true };
    window.history.pushState(guardState, '', window.location.href);

    const onPopState = () => {
      if (isConfirmedRef.current) return;
      window.history.pushState(guardState, '', window.location.href);
      setIsDialogOpen(true);
    };

    window.addEventListener?.('popstate', onPopState);
    return () => {
      window.removeEventListener?.('popstate', onPopState);
    };
  }, [enabled]);

  return { isDialogOpen, openDialog, closeDialog, confirmLeave };
}
