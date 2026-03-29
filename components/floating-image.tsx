import Image from "next/image";
import { cn } from "@/lib/cn";

type FloatingImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function FloatingImage({ src, alt, className, priority }: FloatingImageProps) {
  return (
    <div className={cn("pointer-events-none absolute hidden lg:block", className)}>
      <div className="animate-drift rounded-[1.75rem] bg-white/50 p-2 shadow-float backdrop-blur-sm">
        <div className="overflow-hidden rounded-[1.2rem]">
          <Image
            src={src}
            alt={alt}
            width={320}
            height={420}
            priority={priority}
            className="h-auto w-full object-cover opacity-80"
          />
        </div>
      </div>
    </div>
  );
}