import Image from "next/image";

const pillars = [
  { title: "Comfort", desc: "A cozy, home-like setting where residents feel at ease." },
  {
    title: "Community",
    desc: "A warm, family-oriented environment that fosters friendships and meaningful connections.",
  },
  { title: "Care", desc: "Compassionate, personalized support tailored to individual needs." },
];

const offers = [
  {
    title: "24/7 Compassionate Care",
    desc: "Professional, dedicated caregivers available around the clock.",
  },
  {
    title: "Personalized Assistance",
    desc: "Help with daily activities, including medication management, mobility support, and personal care.",
  },
  { title: "Home-Cooked Meals", desc: "Nutritious, delicious meals tailored to dietary needs." },
  {
    title: "Engaging Activities",
    desc: "Social, recreational, and therapeutic programs designed to enhance well-being.",
  },
  {
    title: "Safe, Comfortable Living",
    desc: "A peaceful setting with private and shared accommodations.",
  },
  {
    title: "Family Involvement",
    desc: "Open communication and collaboration with families to ensure the best care for their loved ones.",
  },
];

const offerPhotos = [
  {
    src: "/images/ada-grace-backyard.webp",
    alt: "Backyard lawn and autumn trees at Ada Grace in Ada, Michigan",
    caption:
      "Our serene backyard oasis with vibrant autumn colors, open space, and a touch of rustic charm—perfect for peaceful moments and outdoor enjoyment.",
  },
  {
    src: "/images/ada-grace-wheelchair-ramp.jpg",
    alt: "Wheelchair-accessible ramp at the entrance of Ada Grace adult foster care home",
    caption:
      "Our home is fully wheelchair accessible, featuring a sturdy, easy-to-navigate ramp to ensure safe and smooth entry. Inside, wide doorways and open spaces allow residents to move comfortably and independently throughout the home. We prioritize accessibility to create a welcoming environment where every resident can enjoy freedom of movement and personalized care.",
  },
];

export default function HighlightSection() {
  return (
    <section id="services" aria-label="Our approach and services" className="scroll-mt-4 bg-navy px-6 py-16 text-white md:px-20">
      <div className="mx-auto max-w-6xl space-y-24">
        {/* Our Approach */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h2 className="font-display text-4xl leading-tight text-sky-text md:text-5xl">
              Our Approach:
              <br />A Place to Thrive
            </h2>
            <p className="text-lg">
              We are more than just a residence—we are a community. <strong>Ada Grace</strong> is
              built on three pillars:
            </p>
            <ul className="list-disc space-y-4 pl-6">
              {pillars.map((p) => (
                <li key={p.title}>
                  <strong>{p.title}</strong> – {p.desc}
                </li>
              ))}
            </ul>
          </div>
          <figure className="space-y-4">
            <div className="relative h-64 w-full overflow-hidden rounded-sm md:h-80">
              <Image
                src="/images/ada-grace-resident-bedroom.webp"
                alt="Private resident bedroom at Ada Grace adult foster care home"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-xs italic leading-relaxed opacity-90">
              Our rooms are like a cozy retreat filled with warm natural light, soft textures, and
              timeless charm—perfect for rest, relaxation, and feeling at home.
            </figcaption>
          </figure>
        </div>

        {/* What We Offer */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <div className="order-2 space-y-8 lg:order-1">
            <h2 className="mb-10 font-display text-4xl text-sky-text md:text-5xl">What We Offer</h2>
            <div className="space-y-4">
              {offers.map((o) => (
                <p key={o.title} className="text-lg">
                  <strong>{o.title}</strong> – {o.desc}
                </p>
              ))}
            </div>
          </div>

          <div className="order-1 space-y-12 lg:order-2">
            {offerPhotos.map((photo) => (
              <figure key={photo.src} className="space-y-4">
                <div className="relative h-64 w-full overflow-hidden rounded-sm">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="text-xs italic opacity-90">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
