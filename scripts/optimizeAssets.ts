import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import {
  ASSET_FOLDERS,
  ASSET_LIMITS,
  isValidAssetName,
  type AssetFolder,
} from '../src/constants/app/assets.ts';

const BYTES_PER_KB = 1024;
const RAW_DIR = 'assets_raw';
const OUT_DIR = 'assets_out';
const RASTER_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

type AssetPlan = {
  readonly folder: AssetFolder;
  readonly outputPath: string;
  readonly format: 'svg' | 'webp';
  readonly quality: number;
  readonly maxWidthPx: number;
  readonly maxHeightPx: number;
};

type AssetCheckInput = {
  readonly relativePath: string;
  readonly folder: AssetFolder;
  readonly widthPx: number;
  readonly heightPx: number;
  readonly sizeBytes: number;
};

type AssetCheckResult = { readonly ok: boolean; readonly errors: readonly string[] };

// Ambil folder konten dari path relatif, null bila bukan folder bucket. O(1)
function folderOf(relativePath: string): AssetFolder | null {
  const first = relativePath.split('/')[0];
  const known = Object.values(ASSET_FOLDERS) as string[];
  return first !== undefined && known.includes(first) ? (first as AssetFolder) : null;
}

// Susun rencana keluaran: format, kualitas, dan batas dimensi per folder. O(1)
export function planAssetOutput(relativePath: string): AssetPlan | null {
  const folder = folderOf(relativePath);
  if (folder === null) return null;
  const parsed = path.posix.parse(relativePath);
  const limits = ASSET_LIMITS[folder];
  const isSvg = parsed.ext.toLowerCase() === '.svg';
  const keepSvg = folder === 'flags' && isSvg;
  const format = keepSvg ? 'svg' : 'webp';
  const quality = 'quality' in limits ? limits.quality : ASSET_LIMITS.questions.quality;
  return {
    folder,
    format,
    quality,
    maxWidthPx: limits.maxWidthPx,
    maxHeightPx: limits.maxHeightPx,
    outputPath: path.posix.join(parsed.dir, `${parsed.name}.${format}`),
  };
}

// Periksa nama, dimensi, dan ukuran berkas terhadap tabel 18.3, sebut berkas dan nilainya. O(1)
export function checkAssetLimits(input: AssetCheckInput): AssetCheckResult {
  const limits = ASSET_LIMITS[input.folder];
  const errors: string[] = [];
  const name = path.posix.parse(input.relativePath).name.replace(/-v\d+$/, '');
  const sizeKb = Math.ceil(input.sizeBytes / BYTES_PER_KB);
  if (!isValidAssetName(name)) errors.push(`${input.relativePath}: name must be kebab-case`);
  if (input.widthPx > limits.maxWidthPx || input.heightPx > limits.maxHeightPx) {
    errors.push(
      `${input.relativePath}: ${input.widthPx}x${input.heightPx}px exceeds ${limits.maxWidthPx}x${limits.maxHeightPx}px`,
    );
  }
  if (sizeKb > limits.maxSizeKb) {
    errors.push(`${input.relativePath}: ${sizeKb} KB exceeds ${limits.maxSizeKb} KB`);
  }
  return { ok: errors.length === 0, errors };
}

// Daftar semua berkas di bawah folder secara rekursif. O(n) untuk n berkas
function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

// Ubah ukuran dan format satu berkas, buang EXIF, lalu periksa batasnya. O(1) per berkas
async function processFile(rawPath: string, root: string): Promise<string[]> {
  const relative = path.relative(root, rawPath).split(path.sep).join('/');
  const plan = planAssetOutput(relative);
  if (plan === null) return [`${relative}: not inside flags/, questions/ or illustrations/`];
  const outFile = path.join(OUT_DIR, plan.outputPath);
  mkdirSync(path.dirname(outFile), { recursive: true });
  if (plan.format === 'svg') {
    const svg = readFileSync(rawPath);
    writeFileSync(outFile, svg);
    return checkSize(plan, relative, svg.length, null);
  }
  const { default: sharp } = await import('sharp');
  const buffer = await sharp(rawPath)
    .resize(plan.maxWidthPx, plan.maxHeightPx, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: plan.quality })
    .toBuffer({ resolveWithObject: true });
  writeFileSync(outFile, buffer.data);
  return checkSize(plan, plan.outputPath, buffer.info.size, buffer.info);
}

// Terapkan checkAssetLimits pada hasil olahan. O(1)
function checkSize(
  plan: AssetPlan,
  relativePath: string,
  sizeBytes: number,
  info: { width: number; height: number } | null,
): string[] {
  return [
    ...checkAssetLimits({
      relativePath,
      folder: plan.folder,
      widthPx: info?.width ?? 0,
      heightPx: info?.height ?? 0,
      sizeBytes,
    }).errors,
  ];
}

// Olah seluruh assets_raw ke assets_out dan keluar dengan kode 1 bila ada pelanggaran. O(n)
export async function main(): Promise<void> {
  const files = listFiles(RAW_DIR).filter((f) => {
    const ext = path.extname(f).toLowerCase();
    return RASTER_EXTENSIONS.has(ext) || ext === '.svg';
  });
  const errors = (await Promise.all(files.map((f) => processFile(f, RAW_DIR)))).flat();
  errors.forEach((message) => console.error(message));
  console.warn(`optimized ${files.length - errors.length} of ${files.length} files`);
  if (errors.length > 0) process.exitCode = 1;
}
