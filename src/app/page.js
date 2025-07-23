'use client'

import { useEffect, useState } from 'react'
import AOSInitializer from './components/global-components/AOSInitializer'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './styles/globals.css'
import Slider1 from './components/global-components/white-slider/slider1'
import SpottedSlider from './components/global-components/spotted-slider/spottedslider'
import OrangeBar from './components/global-components/counter/Orangebar'
import TestimonialCarousel from './components/global-components/testimonial-slider/Testimonialcarousel'
import CaseStudyBanner from './components/case-study-sec/casestudy'
import BlogCards from './components/global-components/recent-blogs/blogcards'
import GalaxySection from './components/global-components/galaxy-section/galaxysection'
import Contactsec from '@/app/components/global-components/contact-section/contact'
import TypewriterEffect from '@/app/components/global-components/typewriter-text/TypewriterText'
import Link from 'next/link'

export default function Home () {
  const [dir, setDir] = useState('ltr')

  useEffect(() => {
    setDir(document.documentElement.dir || 'ltr')
    const observer = new MutationObserver(() => {
      setDir(document.documentElement.dir || 'ltr')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir']
    })
    return () => observer.disconnect()
  }, [])

  return (
    <main className='min-h-screen flex flex-col'>
      {/* === Hero Section with Background Video === */}
      <section className='relative w-full h-screen overflow-hidden'>
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className='absolute top-0 left-0 w-full h-full object-cover z-0'
        >
          <source src='/videos/video-bg.mp4' type='video/mp4' />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className='absolute inset-0 bg-black/50 z-10'></div>
        <div
          className='relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4'
          data-aos='fade-up'
        >
          <h1 className='text-4xl md:text-6xl font-bold mb-4 text-white'>
            <TypewriterEffect
              text='Welcome to Crescentic'
              speed={60} // typing speed (ms per char)
              pause={8000} // pause after typing before restarting (in ms)
            />
          </h1>
          <p className='text-lg md:text-xl max-w-xl mb-6'>
            We blend creativity with strategy to build bold digital experiences.
          </p>
          <Link
            href='/services'
            className='bg-orange-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-transparent hover:border hover:text-orange-600 transition'
          >
            Explore Services
          </Link>
        </div>
      </section>

      {/* === White Badge Slider Section === */}
      <section className='relative z-30'>
        <Slider1 />
      </section>
      <section
        className='relative w-full py-14 bg-white bg-cover bg-center overflow-hidden'
        style={{ backgroundImage: "url('/imgs/3d-bg.png')" }}
      >
        <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-12 items-center gap-6'>
          {/* Left Image */}
          <div className='flex col-span-12 sm:col-span-6 md:col-span-3 justify-center md:justify-start'>
            <img
              src='/imgs/section-left.png'
              alt='Left Side'
              data-aos='fade-right'
              className='md:w-40 w-sm lg:w-60 xl:w-72'
            />
          </div>

          {/* Center Content */}
          <div
            className='col-span-12 md:col-span-6 text-center z-10'
            data-aos='zoom-in'
          >
            <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4'>
              Elevate Your Digital Experience
            </h2>
            <p className='text-base sm:text-lg md:text-xl text-black mb-6'>
              We specialize in delivering tailored solutions that align with
              your unique business needs. By combining advanced technology with
              proven best practices, we consistently exceed expectations,
              empowering businesses to achieve new heights of success and
              growth.
            </p>
            <Link
              href='/contact#contact-section'
              className='inline-block bg-transparent border border-black text-black px-6 py-3 rounded-full font-medium hover:bg-orange-600 hover:text-white hover:border-orange-600 transition'
            >
              Get Started Now
            </Link>
          </div>

          {/* Right Image */}
          <div className='flex col-span-12 sm:col-span-6 md:col-span-3 justify-center md:justify-end'>
            <img
              data-aos='fade-left'
              src='/imgs/section-right.png'
              alt='Right Side'
              className='md:w-40 w-sm lg:w-60 xl:w-72'
            />
          </div>
        </div>
      </section>

      <section>
        <SpottedSlider />
      </section>
      <section
        className='body-font bg-white bg-no-repeat bg-cover bg-center'
        style={{ backgroundImage: "url('/imgs/curve-bg.png')" }}
      >
        <div className='container px-5 py-24 mx-auto'>
          <h2
            className='text-3xl text-center mb-10 md:text-5xl font-bold text-gray-900'
            data-aos='zoom-in-down'
          >
            Elevate Your Digital Experience
          </h2>
          <div className='flex flex-col'></div>
          <div className='flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4'>
            <div className='p-4 md:w-1/3 sm:mb-0 mb-6' data-aos='zoom-in-right'>
              <div className='rounded-lg h overflow-hidden'>
                <img
                  src='/imgs/card-1.png'
                  alt=''
                  className='object-cover object-center h-full w-full'
                />
              </div>
              <div className='flex items-center justify-between px-4 gap-3 mt-5'>
                <h2 className='text-3xl font-medium title-font text-black'>
                  Digital Solutions
                </h2>
                <span className='w-8 h-8 flex items-center justify-center rounded-full bg-white border border-black text-black hover:bg-orange-600 hover:border-white hover:text-white transition'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-4 h-4'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </span>
              </div>
              <p className='leading-relaxed px-4 text-black mt-2 text-lg'>
                Want to craft responsive, simple-to-use websites and apps or to
                perform SEO/PPC or to do social media management for your
                business digital expansion, we will be your partner in every
                step of the way — from idea to launch.
              </p>
            </div>
            <div className='p-4 md:w-1/3 sm:mb-0 mb-6' data-aos='zoom-out-up'>
              <div className='rounded-lg h overflow-hidden'>
                <img
                  src='/imgs/card-2.png'
                  alt=''
                  className='object-cover object-center h-full w-full'
                />
              </div>
              <div className='flex items-center justify-between px-4 gap-3 mt-5'>
                <h2 className='text-3xl font-medium title-font text-black'>
                  App Development
                </h2>
                <span className='w-8 h-8 flex items-center justify-center rounded-full bg-white border border-black text-black hover:bg-orange-600 hover:border-white hover:text-white transition'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-4 h-4'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </span>
              </div>
              <p className='leading-relaxed text-black mt-2 text-lg px-4'>
                Want to craft responsive, simple-to-use websites and apps or to
                perform SEO/PPC or to do social media management for your
                business digital expansion, we will be your partner in every
                step of the way — from idea to launch.
              </p>
            </div>
            <div className='p-4 md:w-1/3 sm:mb-0 mb-6' data-aos='zoom-in-left'>
              <div className='rounded-lg h overflow-hidden'>
                <img
                  src='/imgs/card-3.png'
                  alt=''
                  className='object-cover object-center h-full w-full'
                />
              </div>
              <div className='flex items-center justify-between px-4 gap-3 mt-5'>
                <h2 className='text-3xl font-medium title-font text-black'>
                  IT Solutions
                </h2>
                <span className='w-8 h-8 flex items-center justify-center rounded-full bg-white border border-black text-black hover:bg-orange-600 hover:border-white hover:text-white transition'>
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-4 h-4'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M9 5l7 7-7 7'
                    />
                  </svg>
                </span>
              </div>
              <p className='px-4 leading-relaxed text-black mt-2 text-lg'>
                Want to craft responsive, simple-to-use websites and apps or to
                perform SEO/PPC or to do social media management for your
                business digital expansion, we will be your partner in every
                step of the way — from idea to launch.
              </p>
            </div>
          </div>
        </div>
      </section>
      <GalaxySection />
      <section>
        <OrangeBar />
      </section>
      <section>
        <TestimonialCarousel />
      </section>
      <section>
        <CaseStudyBanner />
      </section>
      <section>
        <BlogCards />
      </section>
      <section>
        <Contactsec />
      </section>
    </main>
  )
}
