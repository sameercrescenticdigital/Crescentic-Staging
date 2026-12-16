import { sharedOpenGraph } from "@/app/utils/sharedMetadata";
export const metadata = {
  openGraph: { ...sharedOpenGraph, url: "https://www.crescenticdigital.com/services/speech-recognition" },
  title: ' Speech Recognition That Boosts Efficiency | Crescentic Digital',
  description:
    ' Our speech recognition technology converts spoken words into text, saving time, effort and simplifying daily activities.',
  alternates: {
    canonical: "https://www.crescenticdigital.com/services/speech-recognition",
  },
  keywords: [
    ' Speech Recognition services ',
    ' speech to text ',
    ' voice recognition ',
    ' real-time captions ',
    ' voice command control ',
    ' call transcriptions ',
    ' hands-free workflows ',
    ' multi-language support ',
  ]
}

import React from 'react'
import ServicesBanner from '@/app/components/global-components/services-banner/servicesbanner'
import TwoColumnSection from '@/app/components/global-components/two-column/twocolumn'
import InlineBoxes from '@/app/components/global-components/inline-boxes/inlineboxes'
import Slider from '@/app/components/global-components/white-slider/slider1'
import FaqSection from '@/app/components/global-components/Q-A/faq'
import OrangeBar from '@/app/components/global-components/counter/Orangebar'
import CaseStudyBanner from '@/app/components/case-study-sec/casestudy'
import TestimonialCarousel from '@/app/components/global-components/testimonial-slider/Testimonialcarousel'
import BlogCards from '@/app/components/global-components/recent-blogs/blogcards'
import Contactsec from '@/app/components/global-components/contact-section/contact'
import GalaxySection from '@/app/components/global-components/galaxy-section/galaxysection'

export default function SpeechRecognition () {
  return (
    <>
      <ServicesBanner
        bgImage='/imgs/services/services-main.avif'
        heading='Speech Recognition That Boosts Efficiency'
        paragraph='Our speech recognition technology converts spoken words into text, saving time, effort and simplifying daily activities.'
        buttonText='Request a Custom Quote'
        buttonLink='/contact#contact-section'
        headingClass='typewriter-effect'
        imageSrc='/imgs/services/title-21-1.png'
        imageAlt='Custom Contact'
        reverse={true}
        useTypewriter={true}
      />
      <TwoColumnSection
        heading='Our Speech Recognition Services'
        paragraph='We assist you in properly and quickly converting speech to readable text.  Across several sectors, our voice recognition services simplify, expedite and free up hands for everyday tasks.'
        imageSrc='/imgs/services/img-21-1.png'
        imageAlt='E-commerce Illustration'
        backgroundImage='/imgs/3d-bg.png'
        cards={[
          {
            image: '/imgs/services/speech-recognition/icon-1-1.png',
            title: 'Voice to Text',
            description:
              "We rapidly and clearly translate spoken speech into written copy.  For notes, emails or reports, it's ideal because it eliminates the need for manual typing."
          },
          {
            image: '/imgs/services/speech-recognition/icon-1-2.png',
            title: 'Real-Time Captions',
            description:
              'We offer subtitles in real time for events, movies and meetings.  This makes it easier for everyone to follow along, especially those who have hearing or language difficulties.'
          },
          {
            image: '/imgs/services/speech-recognition/icon-1-3.png',
            title: 'Smart Command Control',
            description:
              'To operate tools or applications, use your voice.  To assist you in doing chores without using a keyboard or screen, our system will understand basic voice instructions.'
          },
          {
            image: '/imgs/services/speech-recognition/icon-1-4.png',
            title: 'Call Transcriptions',
            description:
              'We convert support and phone calls into readable text.  After every interaction, it helps in training, documentation and figuring out what your clients need or feel.'
          },
          {
            image: '/imgs/services/speech-recognition/icon-1-5.png',
            title: 'Hands-Free Workflows',
            description:
              "You may search files, send messages and fill out forms by speaking.  For busy individuals who wish to work more quickly without typing or using their hands, it's fantastic."
          },
          {
            image: '/imgs/services/speech-recognition/icon-1-6.png',
            title: 'Multiple Language Support',
            description:
              'Many languages and accents are supported by our system, which makes it easier to collaborate across borders and connect with more people without encountering communication difficulties or language barriers.'
          }
        ]}
      />
      <CaseStudyBanner />
      <TestimonialCarousel />
      <Slider />
      <InlineBoxes
        heading='Why Choose Crescentic Digital for Speech Recognition?'
        paragraph='We provide fast, accurate and simple voice recognition services to organizations.  We convert speech to text in order to decrease typing, save time and make daily tasks less stressful and more efficient.'
        boxes={[
          {
            image: '/imgs/circle/circle-icon-84.png',
            title: 'We Understand Real Everyday Voice Patterns Clearly',
            description:
              'Our tools are made to manage the accents, tempo and tone of genuine conversations.  In this manner, your speech is converted into accurate and clear text without any misunderstanding or repetition.'
          },
          {
            image: '/imgs/circle/circle-icon-85.png',
            title: 'Custom Solutions That Fit Your Workflow Perfectly',
            description:
              "We don't only provide a tool.  It is designed around your everyday activities.  Whether it's notes, reports or forms, we make sure everything functions just as you desire.",
            reverse: true
          },
          {
            image: '/imgs/circle/circle-icon-86.png',
            title: 'Fast Results That Save Your Time Daily',
            description:
              'When you talk, things happen quickly.  Our system is designed to provide exact text in a timely manner, enabling you to do tasks more quickly and maintain concentration on the important things.'
          },
          {
            image: '/imgs/circle/circle-icon-87.png',
            title: 'Support Team That’s Always There to Help',
            description:
              'Do you need assistance or have a question?  Our customer service representatives are kind, prompt in their responses and always available to assist you with any issue, no matter how little.',
            reverse: true
          }
        ]}
      />
      <GalaxySection />
      <OrangeBar />
      <FaqSection
        heading='FAQS'
        faqs={[
          {
            question: ' What is Speech Recognition? ',
            answer:
              'Speech Recognition is technology that converts spoken words into written text. It allows computers to understand and process what people say.'
          },
          {
            question: ' How can Speech Recognition help my business? ',
            answer:
              'It can improve customer service through voice assistants, automate tasks like transcribing calls, and make your services more accessible by allowing voice commands.'
          },
          {
            question:
              ' What are the main benefits of using Speech Recognition? ',
            answer:
              'Key benefits include faster data entry, hands-free operation, better accessibility for users, and the ability to analyze spoken data from customer interactions.'
          },
          {
            question:
              'Can Speech Recognition understand different voices or accents?',
            answer:
              'Modern Speech Recognition systems are designed to be robust and can handle a variety of voices, accents, and speaking styles, though performance can vary.'
          },
          {
            question: 'Is Speech Recognition accurate? ',
            answer:
              'Yes, with advanced AI and machine learning, Speech Recognition can achieve high accuracy. We work to optimize solutions for clarity and precision in your specific environment.'
          },
          {
            question:
              'How does Crescentic Digital ensure the quality of Speech Recognition solutions? ',
            answer:
              'We use robust development methods, including data analysis, model training, and continuous testing, to ensure our Speech Recognition solutions are highly effective and reliable.'
          }
        ]}
      />
      <BlogCards />
      <Contactsec />
    </>
  )
}
