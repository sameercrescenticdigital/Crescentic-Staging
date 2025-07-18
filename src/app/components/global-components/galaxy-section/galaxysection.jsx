
import Image from "next/image";

// ✅ Card Component
const Card = ({ title, description, icon }) => (
  <div className="bg-transparent p-6 w-full lg:w-72 text-center">
    <Image
      src={icon}
      alt={title}
      width={120}
      height={120}
      className="mx-auto mb-4"
    />
    <h3 className="text-3xl font-semibold mb-2">{title}</h3>
    <p className="text-lg text-gray-300">{description}</p>
  </div>
);

// ✅ Data
const processData = [
  {
    title: "Project Research",
    description:
      "Diving deep into your vision to craft tailored strategies and actionable insights.",
    icon: "/imgs/galaxy-1.png", // ✅ fixed path
  },
  {
    title: "Start Working",
    description:
      "Turning ideas into reality with meticulous planning and expert execution.",
    icon: "/imgs/galaxy-2.png",
  },
  {
    title: "Quality Products",
    description:
      "Delivering innovative solutions built with precision and the latest technologies.",
    icon: "/imgs/galaxy-3.png",
  },
  {
    title: "Final Launch",
    description:
      "Ensuring your product is polished, optimized, and ready to shine.",
    icon: "/imgs/galaxy-4.png",
  },
];

// ✅ Section
export default function GalaxySection() {
  return (
    <section
      className="relative bg-black text-white py-48 overflow-hidden pt-16"
      style={{
        backgroundImage: "url('/imgs/galaxy-bg.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto text-center relative z-10">
        <h2 className="text-4xl lg:text-5xl font-bold mb-24" data-aos="fade-up">
          Our Proven Process for Delivering Results
        </h2>

        {/* ---- Desktop Layout ---- */}
        <div className="hidden lg:block relative h-[400px] w-full">
          {/* 1st Card - Bottom Left */}
          <div className="absolute left-0 top-1/2 bottom-0" data-aos="fade-right">
            <Card {...processData[0]} />
          </div>

          {/* Center Row - 2nd and 3rd Cards */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex gap-48">
            <Card {...processData[1]} />
            <Card {...processData[2]} />
          </div>

          {/* 4th Card - Bottom Right */}
          <div className="absolute right-0 top-1/2 bottom-0" data-aos="fade-left">
            <Card {...processData[3]} />
          </div>
        </div>

        {/* ---- Mobile Layout ---- */}
        <div className="flex flex-col gap-6 lg:hidden">
          {processData.map((item, index) => (
            <Card key={index} {...item} />
          ))}
        </div>
      </div>

      {/* Glowing Rotating Sun/Orb */}
      <div className="relative">
        <div className="absolute inset-x-0 h-auto flex justify-center -top-8 z-0 animate-spin rounded-full">
          <Image
            src="/imgs/sun-orb.png"
            alt="Orbiting Orb"
            width={500}
            height={500}
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
