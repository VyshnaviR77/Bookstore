import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'


function AdminHeader() {
  const navigate = useNavigate()
  const logout = () => {
    sessionStorage.clear()
    navigate('/')
  }

  return (
    <div>
      <div className='md:grid grid-cols-2 p-3'>

        {/* logo */}
        <div className='flex items-center '>
          <img src="/logo.svg" alt="" />
          <h1 className='text-2xl ms-2 font-bold md:hidden'>BookStore</h1>
        </div>


        {/* Login */}
        <div className='md:flex items-center justify-end '>


          {/* login link */}
          <button onClick={() => logout()} className='bg-white text-black border hover:bg-black hover:text-white px-2 py-2 rounded'>
            <FontAwesomeIcon icon={faUser} className='me-1' />Logout</button>
        </div>

      </div>

      {/* navbar */}
      <div className='bg-gray-800 text-white p-3'>
        <marquee className='text-center'>Welcome, Admin! You're all set to manage and monitor the system. Let's get to work!

        </marquee>
      </div>



    </div>
  )
}

export default AdminHeader
