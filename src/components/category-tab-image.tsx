import Image from "next/image";

export type SpiritualCategory =
  "all" | "krishna" | "ganesh" | "hanuman" | "shiva" | "buddha" | "lakshmi";

export function CategoryTabImage({
  category,
}: {
  category: SpiritualCategory;
}) {
  return (
    <Image
      className="category-tab-image"
      src={`/images/category-tabs/${category}-v1.webp`}
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      sizes="40px"
    />
  );
}
