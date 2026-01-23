import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans">

      {/* Top Banner */}
      <div className="bg-[#2EB3D5] py-3 px-8 flex justify-end z-20">
        <Link
          href="https://docs.google.com/forms/d/e/1FAIpQLSf8n0dUHhYWlZvwpYX11j5zMX4ZujVlkJGJA8gs9IXMS_tQkQ/viewform"
          className="text-white font-bold text-sm tracking-widest hover:underline underline-offset-4 underline"
        >
          CAREERS
        </Link>
      </div>

      {/* Hero */}
      <section className="relative flex-grow flex items-center justify-center overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/width_1280.webp"
            alt="Ada Grace Exterior"
            fill
            priority
            className="object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-[#1a365d]/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl w-full px-6 text-white">
          
          <p className="text-center tracking-[0.35em] text-2xl mb-10 uppercase">
            Welcome To
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12">

            {/* Logo Column */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 md:w-40 md:h-40">
                <Image
                  src="/images/icon.png"
                  alt="SMW Care Services Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <p className="mt-3 text-xl tracking-widest uppercase opacity-90">
                SMW Care Services
              </p>
            </div>

            {/* Text Column */}
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-serif tracking-[0.25em] uppercase">
                Ada Grace
              </h1>

              <p className="mt-4 text-lg font-semibold">
                Comfort. Community. Care.
              </p>

              <p className="mt-2 text-lg opacity-90">
                855 Maplehill Avenue SE, Ada, MI 49301
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="mt-14 flex justify-center">
            <button className="border border-white px-10 py-3 text-xs uppercase tracking-widest hover:bg-white hover:text-[#1a365d] transition">
              Schedule a Tour
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}
