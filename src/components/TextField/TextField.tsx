import { TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  readonly label?: string;
  readonly value: string;
  readonly maxCount?: number;
  readonly error?: string | null;
  readonly testID?: string;
}

// Kolom masukan teks dengan penghitung karakter dan keadaan galat bergaris tepi danger.
export function TextField({
  label,
  value,
  maxCount,
  error,
  testID = 'text-field',
  ...rest
}: TextFieldProps) {
  const isOverLimit = maxCount !== undefined && value.length > maxCount;
  const resolvedError =
    error ?? (isOverLimit ? COPY.profile.edit.tooLong(value.length - maxCount) : null);
  const hasError = Boolean(resolvedError);

  return (
    <View className="w-full gap-2">
      <View className="flex-row items-center justify-between">
        {label ? <Text variant="bodyBold">{label}</Text> : <View />}
        {maxCount !== undefined ? (
          <Text
            variant="caption"
            tone="secondary"
            testID={`${testID}-counter`}
            accessibilityLabel={COPY.accessibility.nameCounter(value.length, maxCount)}
          >
            {COPY.profile.edit.counter(value.length, maxCount)}
          </Text>
        ) : null}
      </View>

      <TextInput
        testID={testID}
        value={value}
        placeholderTextColor={TOKENS.palette['plum-600']}
        className={`h-[52px] w-full rounded-full border-2 bg-cream px-4 font-sans-medium text-[15px] text-plum-900 ${
          hasError ? 'border-danger' : 'border-pink-200'
        }`}
        {...rest}
      />

      {resolvedError ? (
        <Text
          variant="caption"
          testID={`${testID}-error`}
          accessibilityRole="alert"
          className="text-plum-900"
        >
          {resolvedError}
        </Text>
      ) : null}
    </View>
  );
}
