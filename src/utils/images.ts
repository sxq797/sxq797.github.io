import type { ImageMetadata } from 'astro';

const uploadedImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/uploads/**/*.{jpeg,jpg,png,webp,gif,avif}',
  { eager: true }
);

/**
 * 将 site.json 中的图片路径（兼容 Pages CMS 写入的相对路径或完整路径）解析为 Astro ImageMetadata，
 * 以便在构建期自动压缩并转换为 WebP。
 */
export function resolveUploadImage(rawPath?: string | null): ImageMetadata | undefined {
  if (!rawPath || typeof rawPath !== 'string') return undefined;
  const trimmed = rawPath.trim();
  if (!trimmed) return undefined;

  let normalized = trimmed.replace(/\\/g, '/');
  try {
    normalized = decodeURIComponent(normalized);
  } catch {
    // 保持原路径
  }
  const marker = 'assets/uploads/';
  const markerIndex = normalized.indexOf(marker);

  const lookupKey =
    markerIndex !== -1
      ? `/src/${normalized.slice(markerIndex)}`
      : `/src/assets/uploads/${normalized.replace(/^\.?\//, '')}`;

  if (uploadedImages[lookupKey]) {
    return uploadedImages[lookupKey].default;
  }

  const fileName = normalized.split('/').pop();
  if (!fileName) return undefined;

  const fallbackEntry = Object.entries(uploadedImages).find(([key]) =>
    key.endsWith(`/${fileName}`)
  );
  return fallbackEntry?.[1].default;
}
