import Image from "next/image";
import type { ImageAsset } from "@/types/content";
import { cn } from "@/lib/utils";

interface FigmaImageProps {
  asset: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function FigmaImage({ asset, className, priority = false, sizes = "100vw" }: FigmaImageProps) {
  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      unoptimized={asset.src.endsWith(".svg")}
      sizes={sizes}
      className={cn("select-none object-cover", className)}
    />
  );
}
