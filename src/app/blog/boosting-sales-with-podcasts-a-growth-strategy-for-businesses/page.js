import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog7Section from '@/app/components/blog7-section/blog7section'
import React from 'react'

export const metadata = {
  title: 'How to Start a Podcast for Business Growth in 2025',
  description:
    'Explore how to start a podcast to grow your business, build audience trust and enhance your digital presence through podcasting and social media integration.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Boosting Sales with Podcasts: A Growth Strategy for Businesses'
        description="Podcasts have grown into effective tools for companies trying to connect, convert and expand. They are no longer just for entertainment. Whether you're a small business owner or an established brand, integrating podcasting into your strategy can open the door to new audiences and deeper engagement."
        imagePath='/imgs/blogs/Boosting-Sales-with-Podcasts-A-Growth-Strategy-for-Businesses.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog7Section />
    </>
  )
}
