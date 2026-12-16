import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services" },
  title: 'Crescentic Digital Services – Where Strategy Meets Impact',
  description:
    'Grow your business with Crescentic Digital’s development, Marketing, Design & AI solutions. Get smart strategies that make an impact and boost your brand.',
  alternates: {
    canonical: 'https://www.crescenticdigital.com/services',
  },
  keywords: [
    'Crescentic Digital services',
    'digital solutions',
    'web development',
    'mobile app development',
    'AI integration',
  ],
}

import React from 'react'
import { preload } from 'react-dom'
import ServicesSection2 from '../components/global-components/service-section2/servicesection2'
import ServicesSection3 from '../components/global-components/service-section3/servicesection3'
import ServiceSection4 from '../components/global-components/service-section4/servicesection4'
import BarSection from '../components/global-components/bar-section/barsection'

const ServicesPage = () => {
  // Start downloading the hero background right away (it is the largest
  // thing on screen), instead of waiting for the browser to find it in CSS.
  preload('/imgs/services/main-bg.webp', { as: 'image', fetchPriority: 'high' })

  return (
    <>
      <section
        className='relative w-full overflow-hidden py-44  bg-center bg-cover bg-no-repeat'
        style={{
          backgroundImage: "url('/imgs/services/main-bg.webp')"
        }}
      >
        <div className='absolute inset-0 bg-black/80 z-10'></div>

        {/* Content */}
        <div
          className='relative z-20 flex flex-col justify-center text-center items-center text-white max-w-7xl mx-auto px-4'
          data-aos='fade-up'
        >
          <h5 className='text-1xl md:text-4xl mb-6'>Services</h5>
          <h1 className='text-4xl md:text-6xl font-bold mb-4'>
            Helping Brands to Grow with Digital Products and Solutions
          </h1>
        </div>
      </section>
      <ServicesSection2 />
      <ServicesSection3 />
      <ServiceSection4 />
      <BarSection />
    </>
  )
}

export default ServicesPage
