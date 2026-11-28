import { useRouter } from 'expo-router';

import { EmptyState } from '@components/EmptyState/EmptyState';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { ROUTE_PATHS } from '@constants/app/routes';
import { COPY } from '@copy/copy';

// Rute tipis History (N9 kosong): mengarahkan pemain ke Beranda untuk membuat Room pertama.
export default function HistoryRoute() {
  const router = useRouter();
  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.profile.historyLink} onBack={() => router.back()} />
      <EmptyState
        title={COPY.emptyStates.history.title}
        body={COPY.emptyStates.history.body}
        ctaLabel={COPY.emptyStates.history.cta}
        onPressCta={() => router.replace(ROUTE_PATHS.Home as never)}
      />
    </ScreenContainer>
  );
}
