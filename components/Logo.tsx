import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/">
     <h2 className={cn("text-2xl text-shop-dark_green font-black tracking-wider uppercase hover:text-shop-light_green hoverEffect group font-sans", className)}>
      Shopcar<span className='text-shop-light_green group-hover:text-shop-dark_green hoverEffeect'>t</span>
      </h2>
    </Link>
  )
}

export default Logo
