import React from 'react'
import Link from 'next/link'

const Header = () => {
  return (
    <header>
        <nav>
            <ul className='flex gap-2 justify-between'>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/services">Services</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
            </ul>
         
        </nav>
    </header>
  )
}

export default Header