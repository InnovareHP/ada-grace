import Image from "next/image";

const items = [
  {
    src: "/images/ada-grace-dining-room.webp",
    alt: "Dining room for home-cooked meals at Ada Grace adult foster care home",
    caption: "A welcoming space where great meals and meaningful connections come together",
  },
  {
    src: "/images/ada-grace-accessible-bathroom.webp",
    alt: "Accessible bathroom with grab bars at Ada Grace adult foster care home",
    caption:
      "A bright, modern, and thoughtfully designed bathroom offering both comfort and accessibility for a refreshing and stress-free experience",
  },
];

export default function FeatureSection() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-4 bg-sky px-6 py-16 text-navy md:px-20">
      <h2 id="gallery-heading" className="sr-only">
        Inside Ada Grace adult foster care home
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} className="flex flex-col space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-lg">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex min-h-[96px] items-center justify-center rounded-md border-2 border-cyan p-4 text-center text-sm italic leading-relaxed md:text-base">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
