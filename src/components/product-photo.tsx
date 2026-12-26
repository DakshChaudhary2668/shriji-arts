import Image from "next/image";
import type { CSSProperties } from "react";
import type { Product } from "@/types/commerce";
import studioAssets from "@/data/product-studio.json";
import { studioGeometry } from "@/lib/product-photo";

type StudioAsset = {
  source: string;
  mask: string;
  bounds: number[];
  width: number;
  height: number;
};
export const studioFor = (id: string): StudioAsset | undefined =>
  (studioAssets as Record<string, StudioAsset>)[id];

export function ProductPhoto({
  product,
  sizes,
  priority = false,
}: {
  product: Product;
  sizes: string;
  priority?: boolean;
}) {
  const studio = studioFor(product.id);
  if (!studio)
    return (
      <Image
        src={product.images[0]}
        alt={product.shortName}
        fill
        sizes={sizes}
        quality={90}
        priority={priority}
      />
    );
  const { scale, x, y } = studioGeometry(
    studio.bounds,
    studio.width,
    studio.height,
  );
  const style = {
    "--product-mask": `url("${studio.mask}")`,
    "--subject-scale": scale,
    "--subject-x": `${x}%`,
    "--subject-y": `${y}%`,
  } as CSSProperties;
  return (
    <div className="studio-photo" style={style} data-product-photo={product.id}>
      <div className="studio-canvas">
        <span className="studio-contact-shadow" aria-hidden="true" />
        <span className="studio-subject">
          <Image
            src={studio.source}
            alt={product.shortName}
            fill
            sizes={sizes}
            quality={90}
            priority={priority}
          />
        </span>
      </div>
    </div>
  );
}
