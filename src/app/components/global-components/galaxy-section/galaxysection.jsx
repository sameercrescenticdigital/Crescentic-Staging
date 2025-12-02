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

// ✅ Default Card Data
const defaultData = [
  {
    title: "Smart Strategy",
    description:
      "Setting clear goals and smart steps to kickstart your digital success the right way.",
    icon: "/imgs/galaxy-1.png",
  },
  {
    title: "Bold Design",
    description:
      "Creating eye-catching, easy-to-use designs that people love to click, scroll, and explore.",
    icon: "/imgs/galaxy-2.png",
  },
  {
    title: "Smooth Launch",
    description:
      "Turning ideas into smooth, fast websites and digital tools that work beautifully on every screen.",
    icon: "/imgs/galaxy-3.png",
  },
  {
    title: "Growth Boost",
    description:
      "Boosting traffic, improving Google rankings, and helping your business grow with real results.",
    icon: "/imgs/galaxy-4.png",
  },
];

// ✅ Section Component
export default function GalaxySection({
  heading = "Our Proven Process to Unlock Digital Growth",
  data = defaultData,
}) {
  return (
    <section
      className="relative bg-black text-white py-48 overflow-hidden pt-16"
      style={{
        backgroundImage: "url('/imgs/galaxy-bg.avif')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto text-center relative z-10">
        <h2 className="text-4xl lg:text-5xl font-bold mb-24" data-aos="fade-up">
          {heading}
        </h2>

        {/* ---- Desktop Layout ---- */}
        <div className="hidden lg:block relative h-[400px] w-full">
          <div
            className="absolute left-0 top-1/2 bottom-0"
            data-aos="fade-right"
          >
            <Card {...data[0]} />
          </div>
          <div data-aos="fade-up">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex gap-48">
              <Card {...data[1]} />
              <Card {...data[2]} />
            </div>
          </div>

          <div
            className="absolute right-0 top-1/2 bottom-0"
            data-aos="fade-left"
          >
            <Card {...data[3]} />
          </div>
        </div>

        {/* ---- Mobile Layout ---- */}
        <div className="flex flex-col gap-6 lg:hidden">
          {data.map((item, index) => (
            <Card key={index} {...item} />
          ))}
        </div>
      </div>

      {/* Glowing Rotating Orb */}
      <div className="relative">
        <div className="absolute inset-x-0 h-auto flex justify-center md:-top-40 lg:-top-60 z-0 animate-spin">
          <Image
            src="/imgs/sun-orb.png"
            alt="Orbiting Orb"
            width={1000}
            height={1000}
            unoptimized
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
