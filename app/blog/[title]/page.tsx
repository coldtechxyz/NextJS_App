"use client";
import {useParams} from 'next/navigation';
import blogposts from '@/mockdata/post';



const BlogDetails = () => {
    const {title}  = useParams();
  return (
    <div>
        <h1>Welcome to Blog Details Page{title}</h1>
       
    </div>
  )
}

export default BlogDetails