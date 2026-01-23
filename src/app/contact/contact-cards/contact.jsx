"use client";
import Image from "next/image";

const ContactCards = () => {
  return (
    <section className="body-font bg-white ">
      <div className="container px-5 py-24 mx-auto">
        <h4 className="w-full text-xl text-center mb-4 text-black " data-aos="zoom-in">Our Locations</h4>
        <h2 className="max-w-5xl mx-auto text-3xl text-center mb-10 md:text-5xl font-bold text-black"  data-aos="zoom-in">
          Expanding Our Global Footprint Across Key Markets
        </h2>
        <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
          <div className="p-4 w-full md:w-1/2 lg:w-1/4 sm:mb-0 mb-6" data-aos="flip-right">
            <div className="rounded overflow-hidden border text-center border-gray-400 p-10 h-full">
              <div className="flex flex-wrap">
                <div className="w-full flex justify-center mb-4">
                  <Image
                    src="/imgs/contact/contact-icon1.png"
                    alt="Contact Icon"
                    width={80}
                    height={80}
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="text-center justify-between px-4 gap-3 mt-5">
                <h2 className="text-2xl font-medium title-font text-black">
                  USA
                </h2>
                <p className="leading-relaxed px-4 text-black mt-2 text-lg">
                  1606 Headway Cir STE 9595 Austin, TX 78754
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 w-full md:w-1/2 lg:w-1/4 sm:mb-0 mb-6" data-aos="flip-up">
            <div className="rounded overflow-hidden border text-center border-gray-400 p-10 h-full content-around">
              <div className="flex flex-wrap">
                <div className="w-full flex justify-center mb-4">
                  <Image
                    src="/imgs/contact/contact-icon2.png"
                    alt="Contact Icon"
                    width={120}
                    height={120}
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="text-center justify-between px-4 gap-3 mt-5">
                <h2 className="text-2xl font-medium title-font text-black">
                  Singapore
                </h2>
                <p className="leading-relaxed px-4 text-black mt-2 text-lg">
                  160 Robinson Road #14-04 Singapore (068914)
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 w-full md:w-1/2 lg:w-1/4 sm:mb-0 mb-6" data-aos="flip-up">
            <div className="rounded overflow-hidden border text-center border-gray-400 p-10 h-full content-around">
              <div className="flex flex-wrap">
                <div className="w-full flex justify-center mb-4">
                  <Image
                    src="/imgs/contact/contact-icon4.png"
                    alt="Contact Icon"
                    width={120}
                    height={120}
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="text-center justify-between px-4 gap-3 mt-5">
                <h2 className="text-2xl font-medium title-font text-black">
                 UAE
                </h2>
                <p className="leading-relaxed px-4 text-black mt-2 text-lg">
                  Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, United Arab Emirates
                </p>
              </div>
            </div>
          </div>
          <div className="p-4 w-full md:w-1/2 lg:w-1/4 sm:mb-0 mb-6" data-aos="flip-left">
            <div className="rounded overflow-hidden border text-center border-gray-400 p-10 h-full content-baseline">
              <div className="flex flex-wrap">
                <div className="w-full flex justify-center mb-4">
                  <Image
                    src="/imgs/contact/contact-icon3.png"
                    alt="Contact Icon"
                    width={120}
                    height={120}
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="text-center justify-between px-4 gap-3 mt-5">
                <h2 className="text-2xl font-medium title-font text-black">
                  Pakistan
                </h2>
                <p className="leading-relaxed px-4 text-black mt-2 text-lg">
                  Business Center, Shahra-e-Faisal, Block 6 PECHS, Karachi,
                  74600
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCards;
