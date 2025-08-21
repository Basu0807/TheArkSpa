"use client"
import React from 'react'
const error = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-red-500 text-2xl">An error occurred</div>
      <span className="ml-4 text-lg text-gray-700">Please try again later.</span>
    </div>
  )
}

export default error