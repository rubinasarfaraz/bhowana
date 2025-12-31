import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <div className='flex gap-6 p-6 justify-center item-center space-x-9 bg-black-200 text-white-200'>
        <Link href="/">Home</Link>
         <Link href="/about">About me</Link>
          <Link href="/contect">Contect us</Link>
          </div>
    </div>
  )
}

export default Navbar