import Image from "next/image";

/** Served from /public — intrinsic 1000×600 (5:3). */
export const BRAND_LOGO_SRC = "/לוגו פרואקטיב.png";

export function BrandLogo({
  variant,
  priority,
}: {
  variant: "header" | "footer";
  priority?: boolean;
}) {
  const box =
    variant === "header"
      ? "relative h-12 w-[5rem] shrink-0 sm:h-14 sm:w-[5.8333rem] lg:h-16 lg:w-[6.6667rem]"
      : "relative h-9 w-[3.75rem] shrink-0 sm:h-11 sm:w-[4.5833rem] md:h-12 md:w-[5rem]";

  return (
    <div className={box}>
      <Image
        src={BRAND_LOGO_SRC}
        alt="פרואקטיב"
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={
          variant === "header"
            ? "(max-width: 640px) 200px, (max-width: 1024px) 240px, 320px"
            : "(max-width: 480px) 120px, (max-width: 768px) 144px, 176px"
        }
        className="object-contain object-center"
      />
    </div>
  );
}
