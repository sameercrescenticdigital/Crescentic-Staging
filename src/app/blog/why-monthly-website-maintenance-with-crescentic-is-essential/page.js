import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog4Section from '@/app/components/blog4-section/blog4section'
import React from 'react'

export const metadata = {
  title: 'Why Monthly Website Maintenance with Crescentic Digital Is Essential',
  description:
    'Discover why monthly website maintenance matters. Keep your site secure, fast, and error-free with Crescentic Digital’s expert ongoing care and support.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Why Monthly Website Maintenance with Crescentic is Essential'
        description="Imagine you’re running a beautiful shop in the heart of a busy city. Your products are top-notch, the design is stunning, and the foot traffic is great. But what if you never cleaned it? Never fixed the lights or checked the locks on your doors? Eventually, customers would stop coming."
        imagePath='/imgs/blogs/Why-Monthly-Website-Maintenance-with-Crescentic-is-Essential.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog4Section />
    </>
  )
}
