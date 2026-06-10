import React from 'react'

function Unauthorized() {
  return (
    <div className='flex flex-col items-center justify-center h-screen bg-gray-100'>

        <h1 className='text-3xl text-red-600 font-bold'>Access Denied 🚫</h1>
        <p className='text-gray-700 mt-2'>You can not access this page.</p>
    </div>
  )
}

export default Unauthorized