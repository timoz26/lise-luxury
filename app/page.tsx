"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Hero } from "@/components/hero";
import { LuxuryDivider } from "@/components/luxury-divider";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { StorySection } from "@/components/story-section";

const collectionItems = [
  {
    id: "raven-coat",
    title: "Raven Coat",
    description: "Structured outerwear with a softened silhouette and sculptural volume.",
    image: "/images/detail-01.jpg",
    price: 289,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "veil-dress",
    title: "Veil Dress",
    description: "Fluid drape, refined restraint, and a silhouette that moves with light.",
    image: "/images/detail-02.jpg",
    price: 249,
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "ash-knit",
    title: "Ash Knit",
    description: "An essential reimagined through texture, proportion and quiet luxury.",
    image: "/images/detail-03.jpg",
    price: 179,
    sizes: ["S", "M", "L", "XL"],
  },
];

export default function Page() {
  const [selectedItem, setSelectedItem] = useState<(typeof collectionItems)[number] | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [cart, setCart] = useState<{ id: string; title: string; size: string; price: number }[]>([]);

  const cartCount = useMemo(() => cart.length, [cart]);

  const openProduct = (item: (typeof collectionItems)[number]) => {
    setSelectedItem(item);
    setSelectedSize(item.sizes[0]);
  };

  const closeProduct = () => {
    setSelectedItem(null);
    setSelectedSize("");
  };

  const addToCart = () => {
    if (!selectedItem || !selectedSize) return;

    setCart((prev) => [
      ...prev,
      {
        id: selectedItem.id,
        title: selectedItem.title,
        size: selectedSize,
        price: selectedItem.price,
      },
    ]);

    closeProduct();
  };

  return (
    <>
      <div className="fixed right-5 top-5 z-50 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-sm text-white backdrop-blur-md">
        Cart ({cartCount})
      </div>

      <main className="page-shell">
        <Hero />

        <div className="mt-16 md:mt-24">
          <LuxuryDivider />
        </div>

        <section id="story" className="section-space">
          <div className="container-editorial">
            <MotionReveal>
              <SectionHeading
                eyebrow="Editorial vision"
                title="A landing page designed like a modern luxury editorial."
                body="The structure balances asymmetry, restraint and image presence. Each section feels composed, not crowded — with deliberate whitespace, premium typography and subtle motion that supports the brand instead of distracting from it."
              />
            </MotionReveal>
          </div>
        </section>

        <StorySection
          eyebrow="Material language"
          title="Soft contrast, elevated detail, effortless clarity."
          body="This layout uses layered imagery, serif headlines and a muted palette to create a premium rhythm. The composition borrows from fashion campaigns and design-forward product storytelling rather than traditional landing page tropes."
          image="/images/detail-01.jpg"
          alt="Luxury editorial section image"
        />

        <StorySection
          reverse
          mask="alt"
          eyebrow="Spatial rhythm"
          title="Asymmetry creates presence without sacrificing calm."
          body="The alternating grid lets each section breathe. Images overlap slightly, text blocks stay concise, and subtle cards add depth. It feels directional and high-end, while still remaining highly readable and responsive."
          image="/images/detail-02.jpg"
          alt="Luxury editorial image with asymmetrical layout"
        />

        <section id="collection" className="section-space">
          <div className="container-editorial">
            <MotionReveal>
              <SectionHeading
                eyebrow="Selected pieces"
                title="A curated collection with room for image and silence."
                body="The card system stays restrained and tactile. Large visuals, elegant captions and generous spacing make the products feel more premium, while a soft glass surface keeps the composition modern."
              />
            </MotionReveal>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
              {collectionItems.map((item, index) => (
                <MotionReveal key={item.id} delay={index * 90}>
                  <article className="luxury-card overflow-hidden">
                    <div className="relative aspect-[0.82] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-luxury hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 md:p-7">
                      <h3 className="text-3xl leading-none text-white md:text-4xl">{item.title}</h3>
                      <p className="mt-3 text-white/60">{item.description}</p>
                      <p className="mt-4 text-lg font-medium text-white">{item.price} €</p>

                      <button
                        onClick={() => openProduct(item)}
                        className="mt-6 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-white transition-luxury hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
                      >
                        View piece
                      </button>
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-4 md:mt-10">
          <LuxuryDivider />
        </div>

        <section className="section-space">
          <div className="container-editorial grid gap-8 lg:grid-cols-12 lg:items-center xl:gap-12">
            <MotionReveal className="lg:col-span-5">
              <div className="luxury-card p-7 md:p-10 xl:p-12">
                <span className="eyebrow">Maison philosophy</span>
                <h3 className="mt-5 text-4xl leading-[0.95] text-white md:text-6xl xl:text-[4.5rem]">
                  Luxury is often what you leave out.
                </h3>
                <p className="luxury-copy mt-5">
                  Quiet transitions, layered imagery and refined surfaces give the page its sense of
                  value. Nothing flashes. Nothing shouts. The brand feels confident because the design
                  does not need to over-explain itself.
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={120} className="lg:col-span-7">
              <div className="relative aspect-[1.3] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-soft">
                <Image
                  src="/images/hero-main.jpg"
                  alt="Luxury campaign still"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-5 right-5 max-w-xs rounded-[1.5rem] border border-white/10 bg-black/40 p-5 backdrop-blur-md md:bottom-8 md:right-8 md:p-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/40">Season note</p>
                  <p className="mt-2 text-sm leading-6 text-white/60 md:text-[15px] md:leading-7">
                    Tailored motion, tactile depth and a deliberately composed visual narrative.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
          <div className="grid w-full max-w-5xl gap-0 overflow-hidden rounded-[2rem] border border-white/10 bg-[#111114] shadow-2xl md:grid-cols-2">
            <div className="relative min-h-[360px]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-8 md:p-10">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/40">Selected piece</p>
                    <h3 className="mt-3 text-4xl leading-none text-white md:text-5xl">
                      {selectedItem.title}
                    </h3>
                  </div>

                  <button
                    onClick={closeProduct}
                    className="rounded-full border border-white/10 px-3 py-2 text-sm text-white/70 transition-luxury hover:bg-white/10 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                <p className="mt-5 text-white/60">{selectedItem.description}</p>
                <p className="mt-4 text-lg font-medium text-white">{selectedItem.price} €</p>

                <div className="mt-8">
                  <p className="mb-3 text-sm uppercase tracking-[0.18em] text-white/40">
                    Choose size
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {selectedItem.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-full border px-4 py-2 text-sm transition-luxury ${
                          selectedSize === size
                            ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                            : "border-white/10 text-white/70 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <button
                  onClick={addToCart}
                  className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-luxury hover:-translate-y-0.5 hover:bg-[var(--accent-soft)]"
                >
                  Add to cart
                </button>

                <button
                  onClick={closeProduct}
                  className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white transition-luxury hover:bg-white/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}