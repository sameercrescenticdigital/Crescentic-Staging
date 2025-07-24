import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog9Section from '@/app/components/blog9-section/blog9section'
import React from 'react'

export const metadata = {
  title: 'How Social Media Improves Customer Retention and Brand Loyalty',
  description:
    'Discover how social media boosts brand visibility, builds customer relationships and drives ongoing retention through engagement, loyalty programs, and UGC.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='The Impact of Social Media on Retention: Why It Works'
        description="In today’s digital world, social media is essential for business growth and customer engagement. It’s not just about gaining followers or posting content. It’s about building strong relationships, enhancing brand visibility and offering personalized experiences."
        imagePath='/imgs/blogs/The-Impact-of-Social-Media-on-Retention-Why-It-Works.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog9Section />
    </>
  )
}
