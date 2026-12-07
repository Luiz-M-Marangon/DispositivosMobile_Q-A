import Image from "next/image";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageBannerProps {
  imageSrc: string;
  imageWrapperClassName?: string;
  overlayClassName: string;
  children: ReactNode;
}

export function PageBanner({
  imageSrc,
  imageWrapperClassName,
  overlayClassName,
  children,
}: PageBannerProps) {
  return (
    <section className="relative flex h-[296px] w-full flex-col items-start justify-between overflow-hidden rounded-b-[20px] px-5 pt-5 pb-10">
      <div className={cn("absolute inset-0", imageWrapperClassName)}>
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className={cn("absolute inset-0", overlayClassName)} />
      <span className="relative font-anton text-[22px] leading-[1.15] text-background uppercase">
        Fit.ai
      </span>
      <div className="relative flex w-full items-end justify-between">
        {children}
      </div>
    </section>
  );
}
