import React from 'react'

const Container = ({ children }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-full xl:max-w-[1280px]">
      {children}
    </div>
  )
}

export default Container