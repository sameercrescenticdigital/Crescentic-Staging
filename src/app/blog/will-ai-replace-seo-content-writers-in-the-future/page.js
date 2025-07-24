import Blog1Section from '@/app/components/blog1-section/blog1section'
import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import React from 'react'

export const metadata = {
  title: "Will AI Replace SEO Content Writers? Here's the Truth in 2025",
  description:
    'Will AI replace SEO content writers? Discover why human creativity still matters and how smart tools plus skilled writers create the best content together.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Will AI Replace SEO Content Writers in the Future?'
        description='The question on many minds today: Will technology take over human writing jobs? Especially when it comes to digital marketing, people are wondering if tools can now do what once took hours of brainstorming, research, and writing.'
        imagePath='/imgs/blogs/will-ai-replace.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog1Section />
    </>
  )
}
