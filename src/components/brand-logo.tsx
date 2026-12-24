import Image from "next/image";

export function BrandLogo() {
  return (
    <span className="brand-lockup" aria-hidden="true">
      <span className="brand-emblem">
        <Image src="/images/brand/logo.png" alt="" width={1400} height={497} />
      </span>
      <span className="brand-wordmark">
        Shri&ensp;Ji Art<sup>™</sup>
      </span>
    </span>
  );
}
