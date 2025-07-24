import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog3Section from '@/app/components/blog3-section/blog3section'
import React from 'react'

export const metadata = {
  title:
    'Top Magento eCommerce Trends to Watch in 2024 for Smarter Online Selling',
  description:
    'Explore 2024’s top Magento eCommerce trends like PWAs, headless commerce, and voice shopping. Learn how to future-proof your store with expert insights.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Staying Ahead: Magento eCommerce Trends to Watch in 2024'
        description="In the world of online shopping, staying ahead of the curve can
                make or break a business. Whether you're selling fashion,
                gadgets, or even handmade soap, your online store needs to
                evolve with customer behavior and technology."
        imagePath='/imgs/blogs/Staying-Ahead-Magento-eCommerce.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog3Section />
    </>
  )
}
