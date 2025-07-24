import Blog2Section from '@/app/components/blog2-section/blog2section'
import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import React from 'react'

export const metadata = {
  title: 'Staff Augmentation: A Smarter Way to Scale Your Business',
  description:
    'Discover how staff augmentation helps growing businesses scale fast, stay agile, reduce costs, and access top global talent for short-term project needs.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='The Role of Staff Augmentation in Driving Business Growth'
        description='If you run a growing business or manage a digital team, you’ve probably faced this dilemma: you need more talent, but hiring full-time employees feels slow, expensive, and sometimes unnecessary.This is where staff augmentation steps in.'
        imagePath='/imgs/blogs/The-Role-of-Staff-Augmentation.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog2Section />
    </>
  )
}
