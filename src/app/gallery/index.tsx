import { useRouter } from 'expo-router';

import { EmptyState } from '@components/EmptyState/EmptyState';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { ScreenHeader } from '@components/ScreenHeader/ScreenHeader';
import { ROUTE_PATHS } from '@constants/app/routes';
import { COPY } from '@copy/copy';

// Rute tipis Gallery (N9 kosong): mengarahkan pemain ke Beranda untuk membuat Room.
export default function GalleryRoute() {
  const router = useRouter();
  return (
    <ScreenContainer variant="default">
      <ScreenHeader title={COPY.profile.galleryLink} onBack={() => router.back()} />
      <EmptyState
        title={COPY.emptyStates.gallery.title}
        body={COPY.emptyStates.gallery.body}
        ctaLabel={COPY.emptyStates.gallery.cta}
        onPressCta={() => router.replace(ROUTE_PATHS.Home as never)}
      />
    </ScreenContainer>
  );
}
