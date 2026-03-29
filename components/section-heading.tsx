type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body: string;
};

export function SectionHeading({ eyebrow, title, body }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="mt-4 max-w-4xl text-5xl leading-[0.92] md:text-7xl xl:text-[5.75rem]">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-5 lg:justify-self-end">
        <p className="luxury-copy">{body}</p>
      </div>
    </div>
  );
}