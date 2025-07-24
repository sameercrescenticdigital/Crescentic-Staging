import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog6Section from '@/app/components/blog6-section/blog6section'
import React from 'react'

export const metadata = {
  title: 'Why You Need an eCommerce Website to Sell Products in 2025',
  description:
    'Discover how having an eCommerce website can boost your sales, build a strong brand identity, and power up marketing strategies for lasting eCommerce growth.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Is an eCommerce Website Necessary for Selling Your Products?'
        description="Most entrepreneurs wake up one morning and wonder, Do I really need my own online store? That is a perfectly logical moment of doubt, especially when Instagram checkouts, Etsy listings and a dozen other quick-sell platforms dangle in front of you."
        imagePath='/imgs/blogs/Is-an-eCommerce-Website-Necessary-for-Selling-Your-Products.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog6Section />
    </>
  )
}
