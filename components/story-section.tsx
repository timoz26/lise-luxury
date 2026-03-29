import Image from "next/image";
import { MotionReveal } from "@/components/motion-reveal";

type StorySectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  reverse?: boolean;
  mask?: "soft" | "alt";
};

export function StorySection({
  id,
  eyebrow,
  title,
  body,
  image,
  alt,
  reverse = false,
  mask = "soft"
}: StorySectionProps) {
  const imageMaskClass = mask === "alt" ? "image-mask-alt" : "image-mask-soft";

  return (
    <section id={id} className="section-space">
      <div className="container-editorial grid-asymmetric items-center">
        <MotionReveal className={reverse ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
          <div className="luxury-card p-7 md:p-10 xl:p-12">
            <span className="eyebrow">{eyebrow}</span>
            <h3 className="mt-5 text-4xl leading-[0.95] md:text-6xl xl:text-[4.5rem]">{title}</h3>
            <p className="luxury-copy mt-5">{body}</p>
          </div>
        </MotionReveal>

        <MotionReveal
          delay={120}
          className={reverse ? "lg:col-span-6 lg:col-start-1 lg:row-start-1" : "lg:col-span-6 lg:col-start-7"}
        >
          <div className={`relative aspect-[0.9] overflow-hidden rounded-[2.3rem] border border-black/8 bg-white/40 shadow-soft ${imageMaskClass}`}>
            <Image src={image} alt={alt} fill className="object-cover" />
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}