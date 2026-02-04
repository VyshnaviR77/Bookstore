import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faTwitter, faFacebook, faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    
   
    <>
      <div className='md:grid grid-cols-3 md:gap-15 bg-gray-900 text-white p-10'>
        <div>
          <h4 className='font-bold'>ABOUT US</h4>
          <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt quisquam ipsum vel explicabo, delectus natus. Eius molestias dolorum impedit neque harum, accusantium corporis nobis tempore dolor inventore commodi soluta nostrum.</p>
        </div>
        <div className='mt-10 md:mt-0'>
          <h4 className='font-bold'>NEWSLETTER</h4>
          <p className='my-5'>Stay updated with our latest trends</p>
          <div className='flex'>
            <input type="text" placeholder='Email ID' className='bg-white p-2 text-black' />
            <button className='bg-yellow-400 px-2 text-gray-900'><FontAwesomeIcon icon={faArrowRight} /></button>
          </div>
        </div>
        <div className='mt-10 md:mt-0'>
          <h4 className='font-bold '>FOLLOW US</h4>
          <p className='my-5'>Let us be social</p>
          <div className='flex'>
            <FontAwesomeIcon icon={faInstagram} className='me-2 text-xl' />
            <FontAwesomeIcon icon={faTwitter} className='me-2 text-xl' />
            <FontAwesomeIcon icon={faFacebook} className='me-2 text-xl' />
            <FontAwesomeIcon icon={faLinkedin} className='me-2 text-xl' />
          </div>
        </div>
      </div>
      <div className='bg-black text-white p-3 text-center '>
        <p>Copyright © 2023 All rights reserved | This website is made with &#128155;by     Amiya kiran</p>
      </div>

    </>
    
    
  )
}

export default Footer
