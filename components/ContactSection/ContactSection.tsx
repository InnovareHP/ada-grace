import Image from "next/image";
import { Mail, Phone, Printer, Smartphone } from "lucide-react";

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd73RsBXcwcMaUI-JbjSTu6uYPFd2COB80iIHdohtIU7s7YXg/viewform?embedded=true";

const contacts = [
  { icon: Mail, label: "smwcareservices@gmail.com", href: "mailto:smwcareservices@gmail.com" },
  { icon: Smartphone, label: "(574) 276-8612", href: "tel:+15742768612" },
  { icon: Phone, label: "(616) 284-8651", href: "tel:+16162848651" },
  { icon: Printer, label: "(616) 333-7647", href: undefined, title: "Fax" },
];

const socials = [
  { src: "/images/social-facebook.png", label: "Facebook", href: "https://www.facebook.com/adagraceafc" },
  {
    src: "/images/social-linkedin.png",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/adagraceafc",
  },
  { src: "/images/social-google.png", label: "Google Maps", href: "https://maps.app.goo.gl/1tAd66K5dXYj5hK37" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-4 bg-cyan px-6 py-20 text-white md:px-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-20 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-10">
          {/* Logo lockup */}
          <div className="flex items-center gap-6">
            <div className="flex shrink-0 flex-col items-center">
              <Image
                src="/images/logo-footer.png"
                alt="Ada Grace by SMW Care Services logo"
                width={271}
                height={260}
                className="h-auto w-24"
              />
              <p className="mt-1 font-display text-[8px]">SMW Care Services</p>
            </div>
            <div>
              <p className="font-display text-3xl uppercase leading-none tracking-widest">Ada Grace</p>
              <p className="text-sm font-bold">Comfort. Community. Care.</p>
            </div>
          </div>

          {/* Copy */}
          <div className="max-w-xl space-y-6">
            <h2 className="font-display text-3xl uppercase tracking-wide">Schedule a Tour Today!</h2>
            <p className="font-medium leading-relaxed">
              Discover a place where comfort, care, and community come together at Ada Grace. We
              understand how important it is to find the perfect home where your loved one feels
              safe, valued, and supported. Nestled in a peaceful setting, Ada Grace offers
              personalized care, engaging activities, and a warm, family-like atmosphere that truly
              feels like home. Our dedicated team is here to provide compassionate support tailored
              to each individual&rsquo;s needs.
            </p>
            <p className="font-medium leading-relaxed">
              Come see the difference for yourself—schedule a tour today and experience the heart of
              Ada Grace.
            </p>
          </div>

          {/* Community + contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm uppercase tracking-widest text-cream">
              Be part of Ada Grace Community!
            </h3>
            <p className="text-sm text-cream">
              <strong>Follow</strong> us for updates, heartwarming moments, and a glimpse into daily
              life at our home!
            </p>

            <address className="not-italic">
            <ul className="space-y-3 pt-2 text-sm">
              {contacts.map(({ icon: Icon, label, href, title }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon aria-hidden size={18} className="shrink-0" />
                  {href ? (
                    <a href={href} className="hover:underline">
                      {label}
                    </a>
                  ) : (
                    <span>
                      <span className="sr-only">{title}: </span>
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            </address>

            <div className="flex gap-4 pt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="transition hover:scale-105"
                >
                  <Image src={s.src} alt="" width={85} height={85} className="size-11" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Google Form */}
        <div className="w-full max-w-xl justify-self-end overflow-hidden rounded-xl bg-white shadow-2xl">
          <iframe
            src={FORM_URL}
            title="Contact Us form"
            className="h-[900px] w-full border-0"
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>
      </div>
    </section>
  );
}
