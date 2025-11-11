import React from 'react'
import Link from 'next/link'
import blogposts from '@/mockdata/post';

const BlogPage = () => {
  return (
    <div>
        <h1>Welcome to Blog Page</h1>
        <div className='flex gap-3 flex-wrap'>
          {blogposts.map((post)=>(
            <div key={post.id} className='w-[350px] h-auto p-3 border' >
                <h2>{post.title}</h2>
                <Link href={`/blog/${post.title}`}>Read More</Link>
            </div>
          ))}
        </div>
    </div>
  )
}

export default BlogPage