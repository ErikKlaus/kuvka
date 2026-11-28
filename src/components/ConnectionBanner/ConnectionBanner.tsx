import { Banner } from '@components/Banner/Banner';

export interface ConnectionBannerProps {
  readonly isReconnecting?: boolean;
  readonly awayPlayerName?: string | null;
  readonly awayCountdownSeconds?: number | null;
}

// Spanduk status koneksi terputus (N4) dan pemain away dengan hitung mundur 30 detik (N8).
export function ConnectionBanner({
  isReconnecting = false,
  awayPlayerName = null,
  awayCountdownSeconds = null,
}: ConnectionBannerProps) {
  if (isReconnecting) {
    return (
      <Banner
        tone="butter"
        message="Koneksi terputus. Reconnecting…"
        testID="reconnecting-banner"
      />
    );
  }

  if (awayPlayerName) {
    const suffix =
      typeof awayCountdownSeconds === 'number' && awayCountdownSeconds > 0
        ? ` (${awayCountdownSeconds} dtk)`
        : '';
    return (
      <Banner
        tone="periwinkle"
        message={`${awayPlayerName} lagi away${suffix}`}
        testID="away-banner"
      />
    );
  }

  return null;
}
