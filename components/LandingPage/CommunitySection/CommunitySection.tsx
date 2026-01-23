import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="bg-[#B6D7E8] py-16 px-6 md:py-24 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content Column */}
        <div className="text-[#1a365d]">
          <h2 className="text-5xl md:text-6xl font-serif tracking-tight mb-2">
            ADA GRACE:
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-white mb-6">
            Comfort. Community. Care.
          </p>
          
          <h3 className="text-2xl md:text-3xl font-bold mb-8 leading-tight">
            We are your trusted Adult Foster Care (AFC) Home in Ada, Michigan!
          </h3>

          <div className="space-y-6 text-lg leading-relaxed font-medium">
            <p>
              At <span className="font-bold">Ada Grace</span>, we believe every individual deserves a warm, 
              welcoming environment where they feel safe, valued, and at home. 
              Nestled in the heart of Ada, Michigan, our adult foster care home 
              provides compassionate, personalized care for seniors and adults 
              who need assistance with daily living while maintaining their dignity 
              and independence.
            </p>
            
            <p>
              Our home is <span className="font-bold">fully wheelchair accessible</span>, 
              ensuring all residents can move comfortably and safely throughout the space. 
              We are committed to providing an inclusive environment where everyone 
              feels empowered and supported in their daily lives.
            </p>
          </div>
        </div>

        {/* Right Image Column */}
        <div className="relative h-[500px] w-full lg:h-[600px] shadow-2xl">
          <Image
            src="/images/uri_ifs___M_nHMb7CousAomFuRkksYDUFIsrcymFymO3gvzfg8VoYA.webp" // Replace with your image path
            alt="Caregiver assisting senior resident"
            fill
            className="object-cover object-center"
          />
        </div>

      </div>
    </section>
  );
}