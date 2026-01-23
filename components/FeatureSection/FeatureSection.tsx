import Image from "next/image";

export default function GallerySection() {
  const images = [
    {
      src: "/images/width_765.webp",
      alt: "Dining area",
      caption:
        "A welcoming space where great meals and meaningful connections come together",
    },
    {
      src: "/images/width_600.webp",
      alt: "Accessible bathroom",
      caption:
        "A bright, modern, and thoughtfully designed bathroom offering both comfort and accessibility for a refreshing and stress-free experience",
    },
  ];

  return (
    <section className="bg-[#B6D7E8] py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {images.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col space-y-4 ${
                index === 1 ? "col-span-1" : ""
              }`}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden shadow-lg rounded-lg">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Caption */}
              <div className="border border-[#2EB3D5] bg-[#B6D7E8] p-4 min-h-[96px] flex items-center justify-center rounded-md">
                <p className="text-[#1a365d] text-sm md:text-base italic text-center leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
