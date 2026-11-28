import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { Button } from '@components/Button/Button';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export interface LoginScreenProps {
  readonly onSignInWithGoogle: () => Promise<void>;
  readonly errorCode?: string | null;
}

const WORDMARK_STYLE = { fontSize: 56, lineHeight: 62 } as const;
const HALO_STYLE = { width: 224, height: 224, borderRadius: 9999 } as const;
const FAILED_HALO_STYLE = { width: 196, height: 196, borderRadius: 9999 } as const;
const BUBBLE_SHADOW_STYLE = {
  shadowColor: '#4A1D35',
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
} as const;

// Hiasan kilau bintang dan hati kecil untuk area atas layar Login sesuai kanvas 01 Login.
function LoginSparkles() {
  return (
    <View pointerEvents="none" className="absolute inset-x-0 top-6 items-center">
      <Svg width={320} height={150} viewBox="0 0 320 150" aria-hidden>
        <Path d="M266 14L270 24L280 28L270 32L266 42L262 32L252 28L262 24Z" fill="#FFFDF9" />
        <Path
          d="M44 96L49 109L62 114L49 119L44 132L39 119L26 114L39 109Z"
          fill={TOKENS.palette['butter-300']}
        />
        <Path
          d="M258 134C258 134 248 127 248 120C248 117 250.5 115 253.5 115C255.5 115 257 116 258 117.5C259 116 260.5 115 262.5 115C265.5 115 268 117 268 120C268 127 258 134 258 134Z"
          fill={TOKENS.palette['pink-400']}
        />
      </Svg>
    </View>
  );
}

// Hiasan daun mint dan bunga periwinkle di kanan-kiri bukit bawah layar Login.
function MeadowAccents() {
  return (
    <View
      pointerEvents="none"
      className="absolute -top-[58px] inset-x-0 flex-row items-end justify-between px-2"
    >
      <Svg width={86} height={86} viewBox="0 0 86 86" aria-hidden>
        <Ellipse
          cx="34"
          cy="52"
          rx="18"
          ry="34"
          transform="rotate(-18 34 52)"
          fill={TOKENS.palette.success}
          opacity={0.55}
        />
        <Circle cx="52" cy="40" r="9" fill={TOKENS.palette['periwinkle-300']} />
        <Circle cx="64" cy="48" r="9" fill={TOKENS.palette['periwinkle-300']} />
        <Circle cx="58" cy="60" r="9" fill={TOKENS.palette['periwinkle-300']} />
        <Circle cx="44" cy="58" r="9" fill={TOKENS.palette['periwinkle-300']} />
        <Circle cx="42" cy="46" r="9" fill={TOKENS.palette['periwinkle-300']} />
        <Circle cx="52" cy="50" r="7" fill={TOKENS.palette['butter-300']} />
      </Svg>
      <Svg width={72} height={86} viewBox="0 0 72 86" aria-hidden>
        <Ellipse
          cx="40"
          cy="50"
          rx="18"
          ry="36"
          transform="rotate(16 40 50)"
          fill={TOKENS.palette.success}
          opacity={0.55}
        />
      </Svg>
    </View>
  );
}

// Layar Login (01) dan keadaan gagal login (N2) berlatar hero pink-200 dengan Kuvi, bukit mint, dan balon sapa.
export function LoginScreen({ onSignInWithGoogle, errorCode = null }: LoginScreenProps) {
  const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await onSignInWithGoogle();
    } finally {
      setLoading(false);
    }
  };

  if (errorCode) {
    return (
      <ScreenContainer variant="hero" blobVariant="login" testID="login-failed-screen">
        <View className="flex-1 justify-between pt-8">
          <LoginSparkles />
          <View className="items-center gap-3 px-2">
            <View className="rounded-full bg-cream px-3.5 py-1">
              <Text variant="caption" className="font-bold tracking-wider text-pink-500">
                GAGAL MASUK
              </Text>
            </View>
            <Text variant="display" className="text-center">
              {COPY.auth.title}
            </Text>
            <View
              style={BUBBLE_SHADOW_STYLE}
              className="w-full items-center gap-2 rounded-card border-2 border-pink-300 bg-cream px-5 py-4"
            >
              <Text variant="body" tone="secondary" className="text-center">
                {COPY.auth.body}
              </Text>
              <View className="rounded-full bg-pink-100 px-3 py-1">
                <Text variant="caption" className="font-bold text-plum-600">
                  {COPY.auth.codeLabel(errorCode)}
                </Text>
              </View>
            </View>
          </View>

          <View className="items-center">
            <View
              style={BUBBLE_SHADOW_STYLE}
              className="mb-2 self-end rounded-bubble bg-cream px-4 py-2"
            >
              <Text variant="bodyBold">Coba sekali lagi yuk!</Text>
            </View>
            <View
              style={FAILED_HALO_STYLE}
              className="items-center justify-center rounded-full bg-pink-50"
            >
              <Kuvi pose="softShock" size={168} />
            </View>
          </View>

          <View className="relative -mx-5 rounded-t-sheet bg-mint-300 px-5 pb-8 pt-6">
            <MeadowAccents />
            <Button
              label={COPY.auth.retry}
              variant="heroLight"
              onPress={() => void handlePress()}
              loading={loading}
              testID="login-retry-btn"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer variant="hero" blobVariant="login" testID="login-screen">
      <View className="flex-1 justify-between pt-10">
        <LoginSparkles />

        <View className="items-center pt-4">
          <Text variant="display" style={WORDMARK_STYLE} className="text-center text-plum-900">
            {COPY.brand.name}
          </Text>
        </View>

        <View className="items-center">
          <View
            style={BUBBLE_SHADOW_STYLE}
            className="mb-2 mr-2 self-end rounded-bubble bg-cream px-4 py-2"
          >
            <Text variant="bodyBold">Hai, yuk main!</Text>
          </View>
          <View style={HALO_STYLE} className="items-center justify-center rounded-full bg-pink-50">
            <Kuvi pose="greeting" size={196} />
          </View>
        </View>

        <View className="relative -mx-5 rounded-t-sheet bg-mint-300 px-5 pb-8 pt-6">
          <MeadowAccents />
          <Button
            label={COPY.login.buttons.signInGoogle}
            variant="heroLight"
            onPress={() => void handlePress()}
            loading={loading}
            testID="login-google-btn"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}
