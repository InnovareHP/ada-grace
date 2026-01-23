import { Mail, Phone, Printer, Facebook, Linkedin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="bg-[#2EB3D5] py-20 px-6 md:px-20 font-sans text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* LEFT SIDE */}
        <div className="space-y-10">

          {/* Logo */}
          <div className="flex items-center gap-6">
            <img
              src="/images/icon.png"
              alt="Ada Grace Logo"
              className="w-24 h-24 object-contain"
            />
            <div>
              <h2 className="text-3xl font-serif tracking-widest uppercase leading-none">
                Ada Grace
              </h2>
              <p className="text-sm font-semibold">
                Comfort. Community. Care.
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="space-y-6 max-w-xl">
            <h3 className="text-3xl font-bold uppercase tracking-wide">
              Schedule a Tour Today!
            </h3>

            <p className="leading-relaxed font-medium">
              Discover a place where comfort, care, and community come together at Ada Grace.
              We understand how important it is to find the perfect home where your loved one
              feels safe, valued, and supported.
            </p>

            <p className="leading-relaxed font-medium">
              Come see the difference for yourself—schedule a tour today and experience the heart of Ada Grace.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm">
              Be part of Ada Grace Community!
            </h4>

            <div className="space-y-3 pt-2 text-sm">
              <a href="mailto:smwcareservices@gmail.com" className="flex items-center gap-3">
                <Mail size={18} /> smwcareservices@gmail.com
              </a>
              <div className="flex items-center gap-3">
                <Phone size={18} /> (574) 276-8612
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} /> (616) 284-8651
              </div>
              <div className="flex items-center gap-3">
                <Printer size={18} /> (616) 333-7647
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-4 pt-6">
              <a className="bg-white text-[#2EB3D5] p-3 rounded-full">
                <Facebook size={20} />
              </a>
              <a className="bg-white text-[#2EB3D5] p-3 rounded-full">
                <Linkedin size={20} />
              </a>
              <div className="bg-white text-[#2EB3D5] p-3 rounded-full font-bold w-11 h-11 flex items-center justify-center">
                G
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE – GOOGLE FORM */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-xl justify-self-end">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSd73RsBXcwcMaUI-JbjSTu6uYPFd2COB80iIHdohtIU7s7YXg/viewform"
            className="w-full h-[900px] border-0"
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>

      </div>
    </section>
  );
}
