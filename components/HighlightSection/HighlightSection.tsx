import Image from 'next/image';

export default function ServicesSection() {
  const pillars = [
    { title: "Comfort", desc: "A cozy, home-like setting where residents feel at ease." },
    { title: "Community", desc: "A warm, family-oriented environment that fosters friendships and meaningful connections." },
    { title: "Care", desc: "Compassionate, personalized support tailored to individual needs." }
  ];

  const offers = [
    { title: "24/7 Compassionate Care", desc: "Professional, dedicated caregivers available around the clock." },
    { title: "Personalized Assistance", desc: "Help with daily activities, including medication management, mobility support, and personal care." },
    { title: "Home-Cooked Meals", desc: "Nutritious, delicious meals tailored to dietary needs." },
    { title: "Engaging Activities", desc: "Social, recreational, and therapeutic programs designed to enhance well-being." },
    { title: "Safe, Comfortable Living", desc: "A peaceful setting with private and shared accommodations." },
    { title: "Family Involvement", desc: "Open communication and collaboration with families to ensure the best care for their loved ones." }
  ];

  return (
    <section className="bg-[#1a365d] text-white py-16 px-6 md:px-20 font-sans">
      <div className="max-w-6xl mx-auto space-y-24">
        
        {/* Our Approach Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight text-blue-300">
              Our Approach:<br />A Place to Thrive
            </h2>
            <p className="text-lg">
              We are more than just a residence—we are a community. 
              <span className="font-bold ml-1">Ada Grace</span> is built on three pillars:
            </p>
            <ul className="space-y-4">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="flex gap-2">
                  <span className="font-bold">• {pillar.title} – <span className="font-normal">{pillar.desc}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm">
              <Image src="/images/width_800.webp" alt="Cozy bedroom" fill className="object-cover" />
            </div>
            <p className="text-xs italic font-light leading-relaxed opacity-90">
              Our rooms are like a cozy retreat filled with warm natural light, soft textures, and timeless charm—perfect for rest, relaxation, and feeling at home.
            </p>
          </div>
        </div>

        {/* What We Offer Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* List of Offers */}
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-serif mb-10 text-blue-300">What We Offer</h2>
            <div className="space-y-4">
              {offers.map((item) => (
                <div key={item.title}>
                  <p className="font-bold text-lg ">{item.title} – <span className="font-normal">{item.desc}</span></p>
                  
                </div>
              ))}
            </div>
          </div>

          {/* Images Column */}
          <div className="space-y-12 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="relative h-64 w-full rounded-sm overflow-hidden">
                <Image src="/images/width_800 (1).webp" alt="Backyard oasis" fill className="object-cover" />
              </div>
              <p className="text-xs italic font-light opacity-90">
                Our serene backyard oasis with vibrant autumn colors, open space, and a touch of rustic charm—perfect for peaceful moments and outdoor enjoyment.
              </p>
            </div>
            <div className="space-y-4">
              <div className="relative h-64 w-full rounded-sm overflow-hidden">
                <Image src="/images/width_800.jpg" alt="Wheelchair accessible ramp" fill className="object-cover" />
              </div>
              <p className="text-xs italic font-light opacity-90">
                Our home is fully wheelchair accessible, featuring a sturdy, easy-to-navigate ramp to ensure safe and smooth entry. Inside, wide doorways and open spaces allow residents to move comfortably and independently throughout the home. We prioritize accessibility to create a welcoming environment where every resident can enjoy freedom of movement and personalized care.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}