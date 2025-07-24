import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog10Section from '@/app/components/blog10-section/blog10section'
import React from 'react'

export const metadata = {
  title: 'Why White Label Services Are a Smart Investment for Business Growth',
  description:
    'Explore how white label services help businesses save costs, scale faster and expand offerings without investing in product development from scratch.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Why White Label Services Might Be the Best Investment for Your Business'
        description="In today's fast-paced business world, companies are constantly looking for ways to save time, reduce costs, and expand their service offerings. One strategy that has been gaining popularity is the use of white label services. But what exactly are white label services, and how can they benefit your business?"
        imagePath='/imgs/blogs/Why-White-Label-Services-Might-Be-the-Best-Investment-for-Your-Business.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog10Section />
    </>
  )
}
