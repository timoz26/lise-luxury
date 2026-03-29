import Image from "next/image";
import { MotionReveal } from "@/components/motion-reveal";
import { FloatingImage } from "@/components/floating-image";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-24 md:pt-28">
      <FloatingImage
        src="/images/float-01.png"
        alt="Decorative floating image"
        className="left-[-2rem] top-28 w-56 xl:left-8 xl:w-72"
        priority
      />

      <FloatingImage
        src="/images/float-02.png"
        alt="Decorative floating image"
        className="right-[-2rem] top-44 w-52 xl:right-8 xl:w-64"
      />

      <div className="container-editorial grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
        <MotionReveal className="relative z-10 lg:col-span-6 xl:col-span-5">
          <span className="eyebrow">Maison LISE</span>
          <h1 className="mt-5 max-w-3xl text-6xl leading-[0.88] md:text-8xl xl:text-[7.5rem]">
            Quiet luxury,
            <br />
            sculpted for
            <br />
            modern presence.
          </h1>
          <p className="luxury-copy mt-6 max-w-xl">
            A premium editorial landing page for a fashion-led luxury label — refined, minimal,
            and intentionally calm. Large typography, layered imagery and thoughtful spacing
            create a brand experience that feels curated rather than commercial.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#collection"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-sand transition-luxury hover:-translate-y-0.5"
            >
              Explore collection
            </a>
            <a
              href="#story"
              className="rounded-full border border-black/10 px-6 py-3 text-sm font-medium text-ink transition-luxury hover:-translate-y-0.5 hover:bg-white/60"
            >
              Enter the world
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={150} className="relative lg:col-span-6 lg:col-start-7 xl:col-span-7">
          <div className="relative w-full h-[80vh]">
            <Image
              src="/images/hero-main.jpg"
              alt="Hero"
              fill
              className="object-cover"
            />

            {/* 🔥 DAS HIER NEU */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          </div>

          <div className="absolute -bottom-5 left-4 max-w-xs rounded-[1.75rem] border border-black/8 bg-white/70 p-5 shadow-soft backdrop-blur-md md:left-10 md:max-w-sm md:p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-black/45">Capsule I</p>
            <p className="mt-2 text-sm leading-6 text-black/60 md:text-[15px] md:leading-7">
              Elevated silhouettes, quiet contrast, and a visual rhythm inspired by editorial print.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}