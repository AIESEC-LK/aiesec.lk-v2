import type { ImgHTMLAttributes } from "react";
import type { PhotoAsset } from "@/constants/photos";

const WIDTHS = [640, 1280, 2000] as const;

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt" | "width" | "height"> & {
  photo: PhotoAsset;
  /** Layout hint for the browser, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes?: string;
  /** Load eagerly with high priority. Use for the first visible image only. */
  priority?: boolean;
};

/**
 * Responsive photo served from pre-optimised WebP files in public/photos
 * (see scripts/optimize-photos.mjs), so no runtime image optimisation is needed.
 */
export function Photo({ photo, sizes = "100vw", priority = false, ...rest }: PhotoProps) {
  const widths = WIDTHS.filter((w) => w <= photo.width);
  const largest = widths[widths.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/${photo.name}-${largest}.webp`}
      srcSet={widths.map((w) => `/photos/${photo.name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      {...rest}
    />
  );
}
