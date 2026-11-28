# Kuvka Assets

Asset tracking table per `AGENTS.md` section 18. All content images are stored in Cloudflare R2 (`kuvka-assets`). Fonts, app icons, and splash art live in `assets/`.

## Needed

| File | Dimensions | Format | Max Size | Description |
|---|---|---|---|---|
| `assets/fonts/PlusJakartaSans-Medium.ttf` | - | TTF | 150 KB | Plus Jakarta Sans weight 500 (DEP-04) |
| `assets/fonts/PlusJakartaSans-Bold.ttf` | - | TTF | 150 KB | Plus Jakarta Sans weight 700 (DEP-04) |
| `assets/fonts/LilitaOne-Regular.ttf` | - | TTF | 150 KB | Lilita One weight 400 display font (DEP-04) |
| `assets/icon.png` | 1024 x 1024 px | PNG | 200 KB | App icon using plum K monogram on pink-200 (DEP-05) |
| `assets/adaptive-icon.png` | 1024 x 1024 px | PNG | 200 KB | Android adaptive icon foreground (DEP-05) |
| `assets/splash.png` | 1284 x 2778 px | PNG | 200 KB | Splash screen on pink-200 background (DEP-05) |
| `flags/{iso}.svg` | <= 320 x 240 px | Optimized SVG | 10 KB | Country flags for Guess the Country questions in R2 (DEP-03, DEP-06) |
| `questions/{slug}.webp` | <= 640 x 480 px | WebP q75 | 40 KB | Question images in R2 (DEP-03, DEP-06) |
| `illustrations/{name}.webp` | <= 720 x 720 px | WebP q80 | 50 KB | Optional screen illustrations in R2 (DEP-03, DEP-06) |

## Installed

| Path | Source | Status | File Size |
|---|---|---|---|
| `assets/brand/kuvka-wordmark-*.png` | Original Kuvka brand artwork | final | - |
| `assets/brand/kuvka-monogram-*.png` | Original Kuvka brand artwork | final | - |

## Legal Links Status (DEP-07)

- Privacy Policy URL: pending owner text (`W2`).
- Terms of Play URL: pending owner text (`W2`).
