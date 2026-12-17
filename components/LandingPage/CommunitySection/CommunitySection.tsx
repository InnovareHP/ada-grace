import Image from "next/image";

export default function CommunitySection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-4 bg-sky px-6 py-16 text-navy md:px-20 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-2 font-display text-5xl uppercase tracking-tight md:text-6xl">Ada Grace:</p>
          <p className="mb-6 text-3xl font-bold text-white md:text-4xl">Comfort. Community. Care.</p>
          <h2 id="about-heading" className="mb-8 text-2xl font-bold leading-tight text-royal md:text-3xl">
            We are your trusted Adult Foster Care (AFC) Home in Ada, Michigan!
          </h2>

          <div className="space-y-6 text-lg font-medium leading-relaxed">
            <p>
              At <strong>Ada Grace</strong>, we believe every individual deserves a warm, welcoming
              environment where they feel safe, valued, and at home. Nestled in the heart of Ada,
              Michigan, our adult foster care home provides compassionate, personalized care for
              seniors and adults who need assistance with daily living while maintaining their
              dignity and independence.
            </p>
            <p>
              Our home is <strong>fully wheelchair accessible</strong>, ensuring all residents can
              move comfortably and safely throughout the space. We are committed to providing an
              inclusive environment where everyone feels empowered and supported in their daily
              lives.
            </p>
          </div>
        </div>

        <div className="relative h-[500px] w-full shadow-2xl lg:h-[600px]">
          <Image
            src="/images/caregiver-with-senior-resident.webp"
            alt="Caregiver helping a senior resident at Ada Grace adult foster care in Ada, Michigan"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
