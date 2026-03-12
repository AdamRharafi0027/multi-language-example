import React from 'react'
import LanguageSelector from './LanguageSelectors'

const Header = () => {
  return (
    <header className='sticky top-0 z-50 bg-gray-900 border-b border-gray-700 text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
        <div className='flex items-center justify-between'>
          {/* Logo */}
          <div className='flex-shrink-0'>
            <h1 className='text-xl sm:text-2xl font-bold text-white'>My App</h1>
          </div>
          
          {/* Navigation */}
          <nav className='hidden sm:block flex-grow mx-8'>
            <ul className='flex gap-6 text-gray-300'>
              <li><a href="/" className='hover:text-white transition-colors duration-200'>Home</a></li>
              <li><a href="/about" className='hover:text-white transition-colors duration-200'>About</a></li>
            </ul>
          </nav>
          
          {/* Language Selector */}
          <div className='flex-shrink-0'>
            <LanguageSelector />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header