import React, { useState, useEffect, useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import { faBagShopping } from '@fortawesome/free-solid-svg-icons'
import { faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import SERVER_URL from '../../Services/Server_url'
import {adminProfileUpdateStatusContext} from '../../context/Contextshare'


function AdminSidebar() {

  const [listStatus, setListstatus] = useState(false)
  const [adminId, setAdminId] = useState({username: "", profile: ""})
  const {adminProfileUpdateStatus} = useContext(adminProfileUpdateStatusContext)

  
  useEffect(()=>{
    const user = JSON.parse(sessionStorage.getItem("user"))
    setAdminId({
      username: user.username, profile: user.profile
    })
  

  }, [adminProfileUpdateStatus])

  return (

    <div className='bg-blue-100 flex min-h-screen items-center  w-100 flex-col  py-10'>
      <img src={adminId.profile == "user_icon.png" ? "" : `${SERVER_URL}/uploads/${adminId.profile}`}

        alt=""
        style={{ width: "100px", height: '100px', borderRadius: "50%" }}
        className='rounded border border-white-500' />
      <h1 className='text-xl font-bold mt-4'>{adminId?.username}</h1>

      <div className='md:hidden flex justify-between items-centre'>
        <button onClick={() => setListstatus(!listStatus)}>
          <FontAwesomeIcon icon={faBars} className='text-2xl' />
        </button>
      </div>

      <div className={listStatus ? 'flex flex-col' : 'md:flex items-center justify-center hidden mt-10'}>
        <div className='mt-3 '>
          <label className="flex items-center my-4 gap-2">
            <Link to={'/admin-dashboard'}> <input type="radio" name="genre" value="Home" />
              <FontAwesomeIcon icon={faBook} /> Home</Link>
          </label>

          <label className="flex items-center mt-3  gap-2">
            <Link to={'/admin-resources'}> <input type="radio" name="genre" value="All-Books" />
              <FontAwesomeIcon icon={faBook} />   All-Books</Link>
          </label>

          <label className="flex items-center mt-3  gap-2">
            <Link to={'/admin-careers'}><input type="radio" name="genre" value="philosophy" />
              <FontAwesomeIcon icon={faBagShopping} />Careers</Link>
          </label>

          <label className="flex items-center mt-3  gap-2">
            <Link to={'/admin-setting'}>  <input type="radio" name="genre" value="Setting" />
              <FontAwesomeIcon icon={faScrewdriverWrench} />Setting</Link>
          </label>
        </div>
      </div>

    </div>


  )
}

export default AdminSidebar
