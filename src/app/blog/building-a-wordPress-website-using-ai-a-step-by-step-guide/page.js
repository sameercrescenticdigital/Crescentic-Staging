import BlogDetailBanner from '@/app/components/global-components/blog-banner/blogDetailPage'
import Blog5Section from '@/app/components/blog5-section/blog5section'
import React from 'react'

export const metadata = {
  title: 'How to Make a WordPress Website Using AI: A Step-by-Step Guide',
  description:
    'Learn how to make a WordPress website fast using smart tools like Divi and AI assistants. A beginner-friendly guide from setup to launch with Crescentic Digital.'
}

export default function BlogInner () {
  return (
    <>
      <BlogDetailBanner
        title='Building a WordPress Website Using AI: A Step-by-Step Guide'
        description='Making a website used to seem like a complex process that involved coding, developing and optimizing.  But in today’s world, building a website has become easier than ever, thanks to powerful tools and smart platforms.'
        imagePath='/imgs/blogs/Building-a-WordPress-Website-Using-AI-A-Step-by-Step-Guide.png'
        link='#blog-section'
        containerClass=''
      />
      <Blog5Section />
    </>
  )
}
