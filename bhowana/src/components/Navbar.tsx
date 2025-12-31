import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
         <Link href="/about">About me</Link>
          <Link href="/contect">Contect us</Link>
    </div>
  )
}

export default Navbar