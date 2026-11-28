import { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';

export interface LeaveGuardResult {
  readonly isDialogOpen: boolean;
  readonly openDialog: () => void;
  readonly closeDialog: () => void;
}

// Menangkap tombol kembali Android saat bermain dan membuka dialog konfirmasi keluar (W7).
export function useLeaveGuard(enabled = true): LeaveGuardResult {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openDialog = useCallback(() => setIsDialogOpen(true), []);
  const closeDialog = useCallback(() => setIsDialogOpen(false), []);

  useEffect(() => {
    if (!enabled) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setIsDialogOpen(true);
      return true;
    });
    return () => {
      sub.remove();
    };
  }, [enabled]);

  return { isDialogOpen, openDialog, closeDialog };
}
