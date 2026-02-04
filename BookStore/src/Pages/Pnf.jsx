import React from 'react'
import { Link } from 'react-router-dom'
function Pnf() {
    return (
        <div>
           <div className='flex items-center justify-center flex-col'>
            <img src="/pagenotFound.png" alt="" />
            <p className='text-sm'>Oh No!</p>
                <p className=' md:text-3xl text-lg font-bold'>Look Like You're Lost</p>
                <p className='text-xl my-2'>The page you are looking for is not available</p>
                <Link to='/'>  <button className=' p-2  bg-blue-800 text-white w-25'> Back Home</button></Link>
           </div>
            
        </div>
    )
}

export default Pnf
