import Image from "next/image";
import Link from "next/link";

const CAREERS_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf8n0dUHhYWlZvwpYX11j5zMX4ZujVlkJGJA8gs9IXMS_tQkQ/viewform";
const MAPS_URL = "https://g.co/kgs/BamD616";

export default function HeroSection() {
  return (
    <header className="relative flex min-h-screen flex-col bg-navy text-white">
      {/* Top bar */}
      <div className="relative z-20 flex justify-end bg-cyan px-8 py-3">
        <Link
          href={CAREERS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold uppercase tracking-widest underline underline-offset-4 hover:opacity-80"
        >
          Careers
        </Link>
      </div>

      {/* Hero */}
      <section className="relative flex flex-grow items-center justify-center overflow-hidden">
        <Image
          src="/images/ada-grace-afc-home-exterior.webp"
          alt="Ada Grace adult foster care home exterior at 855 Maplehill Avenue SE, Ada, Michigan"
          fill
          priority
          quality={40}
          sizes="100vw"
          className="object-cover opacity-[0.23]"
        />

        <div className="relative z-10 w-full max-w-7xl px-6 py-16">
          <p className="mb-10 text-center text-xl font-bold uppercase tracking-[0.35em] sm:text-2xl lg:mb-12 lg:text-3xl">
            Welcome to
          </p>

          <div className="flex flex-col items-center justify-center gap-12 md:flex-row lg:gap-16">
            {/* Logo */}
            <div className="flex shrink-0 flex-col items-center">
              <Image
                src="/images/logo-hero.png"
                alt="SMW Care Services logo"
                width={362}
                height={380}
                priority
                className="h-auto w-36 md:w-44 lg:w-52 xl:w-60"
              />
              <p className="mt-4 whitespace-nowrap font-display text-xl uppercase tracking-widest lg:text-2xl">
                SMW Care Services
              </p>
            </div>

            {/* Title */}
            <div className="text-center md:text-left">
              <h1 className="whitespace-nowrap font-display text-[34px] uppercase leading-none tracking-[0.25em] sm:text-5xl lg:text-7xl xl:text-8xl">
                Ada Grace
              </h1>
              <p className="mt-6 text-lg font-bold lg:text-2xl">Comfort. Community. Care.</p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-lg hover:underline lg:text-xl"
              >
                855 Maplehill Avenue SE, Ada, MI 49301
              </a>
            </div>
          </div>

          <div className="mt-14 flex justify-center lg:mt-16">
            <a
              href="#contact"
              className="bg-white px-10 py-3 text-xs font-bold lg:px-12 lg:py-4 lg:text-sm uppercase tracking-widest text-brown transition hover:bg-cream"
            >
              Schedule a Tour
            </a>
          </div>
        </div>
      </section>
    </header>
  );
}
