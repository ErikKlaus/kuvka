import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { Button } from '@components/Button/Button';
import { LoadingDots } from '@components/LoadingDots/LoadingDots';
import { Kuvi } from '@components/Mascot/Kuvi';
import { ScreenContainer } from '@components/ScreenContainer/ScreenContainer';
import { Text } from '@components/Text/Text';
import { COPY } from '@copy/copy';
import { TOKENS } from '@theme/tokens';

export interface LoginScreenProps {
  readonly onSignInWithGoogle: () => Promise<void>;
  readonly errorCode?: string | null;
}

// Ikon huruf G empat warna resmi Google dalam SVG ringan.
function GoogleMark() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" aria-hidden>
      <Path
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.45Z"
        fill="#4285F4"
      />
      <Path
        d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.66 0-4.91-1.8-5.71-4.21H2.89v2.64A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <Path
        d="M6.29 13.74a5.98 5.98 0 0 1 0-3.48V7.62H2.89a10 10 0 0 0 0 8.76l3.4-2.64Z"
        fill="#FBBC05"
      />
      <Path
        d="M12 6.05c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 3.01 14.74 2 12 2a10 10 0 0 0-9.11 5.62l3.4 2.64C7.09 7.85 9.34 6.05 12 6.05Z"
        fill="#EA4335"
      />
    </Svg>
  );
}

// Hiasan kilau bintang dan hati kecil untuk bagian atas layar Login.
function LoginSparkles() {
  return (
    <View pointerEvents="none" className="absolute inset-x-0 top-4 items-center">
      <Svg width={330} height={150} viewBox="0 0 330 150" aria-hidden>
        <Path d="M276 16L280 26L290 30L280 34L276 44L272 34L262 30L272 26Z" fill="#FFFDF9" />
        <Path
          d="M40 94L45 107L58 112L45 117L40 130L35 117L22 112L35 107Z"
          fill={TOKENS.palette['butter-300']}
        />
        <Path
          d="M274 128C274 128 264 121 264 114C264 111 266.5 109 269.5 109C271.5 109 273 110 274 111.5C275 110 276.5 109 278.5 109C281.5 109 284 111 284 114C284 121 274 128 274 128Z"
          fill={TOKENS.palette['pink-400']}
        />
      </Svg>
    </View>
  );
}

// Hiasan daun mint dan bunga periwinkle yang mengapit Kuvi di atas bukit mint.
function MeadowBotanicals() {
  return (
    <>
      <View pointerEvents="none" className="absolute -top-[54px] left-3 z-[1]">
        <Svg width={86} height={86} viewBox="0 0 86 86" aria-hidden>
          <Ellipse
            cx="32"
            cy="52"
            rx="17"
            ry="32"
            transform="rotate(-20 32 52)"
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
      </View>
      <View pointerEvents="none" className="absolute -top-[54px] right-3 z-[1]">
        <Svg width={72} height={86} viewBox="0 0 72 86" aria-hidden>
          <Ellipse
            cx="40"
            cy="50"
            rx="17"
            ry="34"
            transform="rotate(18 40 50)"
            fill={TOKENS.palette.success}
            opacity={0.55}
          />
        </Svg>
      </View>
    </>
  );
}

// Layar Login (01) dan keadaan gagal login (N2) berlatar hero pink-200 dengan Kuvi di atas bukit mint dan tombol Google.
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
        <View className="flex-1 justify-between pt-6">
          <LoginSparkles />

          <View className="items-center gap-3 px-1">
            <Text variant="display" className="text-center">
              {COPY.auth.title}
            </Text>
            <View className="mb-3.5 w-full items-center gap-2 rounded-card border-2 border-pink-300 bg-cream px-5 py-4 shadow-md">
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

          <View className="z-[2] -mb-7 items-center">
            <View className="mb-3.5 rounded-bubble bg-cream px-4 py-2 shadow-md">
              <Text variant="bodyBold">Coba sekali lagi yuk!</Text>
            </View>
            <View className="h-[192px] w-[192px] items-center justify-center rounded-full bg-pink-50">
              <Kuvi pose="softShock" size={164} />
            </View>
          </View>

          <View className="relative -mx-5 rounded-t-[44px] bg-mint-300 px-6 pb-8 pt-11">
            <MeadowBotanicals />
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
      <View className="flex-1 justify-between pt-8">
        <LoginSparkles />

        <View className="items-center gap-3 pt-2">
          <Text variant="display" className="text-center text-[58px] leading-[64px] text-plum-900">
            {COPY.brand.name}
          </Text>
          <View className="flex-row flex-wrap items-center justify-center gap-2">
            <View className="rounded-full bg-cream px-3 py-1">
              <Text variant="caption" className="font-bold text-plum-900">
                2–4 Pemain
              </Text>
            </View>
            <View className="rounded-full bg-cream px-3 py-1">
              <Text variant="caption" className="font-bold text-plum-900">
                8 Mode Seru
              </Text>
            </View>
            <View className="rounded-full bg-cream px-3 py-1">
              <Text variant="caption" className="font-bold text-plum-900">
                3–5 Menit
              </Text>
            </View>
          </View>
        </View>

        <View className="z-[2] -mb-7 items-center">
          <View className="mb-3.5 self-end rounded-bubble bg-cream px-4 py-2 shadow-md">
            <Text variant="bodyBold">Hai, yuk main!</Text>
          </View>
          <View className="h-[228px] w-[228px] items-center justify-center rounded-full bg-pink-50">
            <Kuvi pose="greeting" size={198} />
          </View>
        </View>

        <View className="relative -mx-5 gap-3 rounded-t-[44px] bg-mint-300 px-6 pb-8 pt-11">
          <MeadowBotanicals />
          <Pressable
            testID="login-google-btn"
            accessibilityRole="button"
            accessibilityLabel={COPY.login.buttons.signInGoogle}
            accessibilityState={{ disabled: loading, busy: loading }}
            disabled={loading}
            onPress={() => void handlePress()}
            className="min-h-[58px] w-full flex-row items-center justify-center gap-3 rounded-full border-2 border-pink-100 bg-cream px-6 py-3.5 shadow-md"
          >
            {loading ? (
              <LoadingDots />
            ) : (
              <>
                <GoogleMark />
                <Text variant="button" className="text-plum-900">
                  {COPY.login.buttons.signInGoogle}
                </Text>
              </>
            )}
          </Pressable>
          <Text variant="caption" tone="secondary" className="text-center">
            Cuma pakai nama depanmu · Tanpa iklan & tanpa spam
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
