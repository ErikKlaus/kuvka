import { Button } from '@components/Button/Button';
import { COPY } from '@copy/copy';

export interface HoldRevealButtonProps {
  readonly isHeld: boolean;
  readonly remainingSeconds?: number;
  readonly onHold: () => void;
}

// Tombol "Tahan dulu" untuk menunda perpindahan ronde hasil paling lama 30 detik.
export function HoldRevealButton({ isHeld, remainingSeconds = 30, onHold }: HoldRevealButtonProps) {
  const label = isHeld ? COPY.studyCase.holdSeconds(remainingSeconds) : COPY.studyCase.hold;
  return (
    <Button
      label={label}
      variant="secondary"
      disabled={isHeld}
      onPress={onHold}
      testID="hold-reveal-button"
    />
  );
}
