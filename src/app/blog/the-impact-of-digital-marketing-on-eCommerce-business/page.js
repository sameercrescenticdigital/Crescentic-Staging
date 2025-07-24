import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog8Section from '@/app/components/blog8-section/blog8section'
import React from 'react'

export const metadata = {
  title: 'How Digital Marketing Shapes eCommerce Business in 2025',
  description:
    'Discover how digital marketing drives growth for eCommerce businesses, from B2B and B2C strategies to essential tools like SEO, content and social media.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='The Impact of Digital Marketing on eCommerce Business'
        description="To be honest, operating an eCommerce company in the modern day without a strong digital marketing strategy is like setting up shop in the middle of nowhere. Sure, your products may be great, but if no one knows where to find them, what’s the point?"
        imagePath='/imgs/blogs/The-Impact-of-Digital-Marketing-on-eCommerce-Business.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog8Section />
    </>
  )
}
