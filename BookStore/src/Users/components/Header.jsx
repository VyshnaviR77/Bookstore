import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faTwitter, faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function Header() {

  const navigate = useNavigate()
  const [listStatus, setListstatus] = useState(false)
  // state for dropdown
  const [dropDownstatus, setdropDownStatus] = useState(false)
  // user login by  checking the token 
  const [token, setToken] = useState("")
  const [userDp, setUserDp] = useState("")
  // console.log(userDp);  //https://lh3.googleusercontent.com/a/ACg8ocLWotbTp5xkEvlNXsdPyzvSuzP9HpvntGQpowBS9_s-rrb9J9fj=s96-c


  useEffect(() => {
    if (sessionStorage.getItem('token')) {

      const Token = sessionStorage.getItem("token")
      setToken(Token)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDp(user?.profile)
    }

  }, [])

  // logout
  const logout = () => {
    sessionStorage.clear()
    setToken("")
    setUserDp("")
    navigate("/")

  }

  return (
    <>

      <div className='md:grid grid-cols-3 p-3'>

        {/* logo */}
        <div className='flex items-center'>
          <img src="/logo.svg" alt="" />
          <h1 className='text-2xl ms-2 font-bold md:hidden'>BookStore</h1>
        </div>

        {/* title */}
        <div className='md:flex items-center justify-center hidden'>
          <h3 className='text-2xl font-bold'>BookStore</h3>
        </div>

        {/* Login */}
        <div className='md:flex items-center justify-end hidden'>
          <FontAwesomeIcon icon={faInstagram} className='me-1 text-xl' />
          <FontAwesomeIcon icon={faTwitter} className='me-1 text-xl' />
          <FontAwesomeIcon icon={faFacebook} className='me-1 text-xl' />

          {/* login link */}
          {/* conditional rendering forif  token  is there   not to show login */}

          {!token ?
            <Link to={'/login'}>
              <button className='bg-white text-black border hover:bg-black hover:text-white px-2 py-2 rounded me-2'>
                <FontAwesomeIcon icon={faUser} className='me-1' />Login</button>
            </Link>

            :

            // shows a dropdown to view logout

            <div>
              <button onClick={() => setdropDownStatus(!dropDownstatus)} className='rounded-md bg-white '>
                <img src={userDp == "" ? "user_icon.png " : userDp} alt="" style={{ width: "40px", height: "40px" }} className='mx-2' />
              </button>

              {dropDownstatus &&

                <div className='absolute right-0 z-10 mt-2  w-30 origin-top-right rounded-md bg-white shadow-lg flex flex-col
      items-center border  border-gray-400' aria-orientation='vertical'>
                  <div className='py-1'>
                    <Link to="/profile">
                      <p className='px-4 py-2 text-sm text-gray-900'>Profile</p>
                    </Link>
                    <button onClick={(e) => logout(e)} className='px-4 py-2 text-sm text-gray-900'>
                      Logout
                    </button>

                  </div>
                </div>
              }

            </div>



          }






        </div>
      </div>

      {/* navbar */}
      <nav className='bg-gray-900 text-white p-3 '>

        {/* menubar and login page */}

        <div className='md:hidden flex justify-between items-centre'>
          <button onClick={() => setListstatus(!listStatus)}>
            <FontAwesomeIcon icon={faBars} className='text-2xl' />
          </button>

          {!token ?

            <Link to={'/login'}>
              <button className='bg-white text-black border hover:bg-black hover:text-white px-2 py-2 rounded'>
                <FontAwesomeIcon icon={faUser} className='me-1' />Login</button>
            </Link>

            :
            <div>
              <button onClick={() => setdropDownStatus(!dropDownstatus)} className='rounded-md bg-white '>
                <img src={userDp == "" ? "user_icon.png " : userDp} alt="" style={{ width: "40px", height: "40px" }} className='mx-2 ' />
              </button>

              {dropDownstatus &&

                <div className='absolute right-0 z-10 mt-2  w-30 origin-top-right rounded-md bg-white shadow-lg flex flex-col
      items-center border  border-gray-400' aria-orientation='vertical'>
                  <div className='py-1'>
                    <Link to="/profile">
                      <p className='px-4 py-2 text-sm text-gray-900'>Profile</p>
                    </Link>
                    <button onClick={(e) => logout(e)} className='px-4 py-2 text-sm text-gray-900'>
                      Logout
                    </button>

                  </div>
                </div>
              }

            </div>
          }
        </div>

        <ul className={listStatus ? 'flex flex-col' : 'md:flex items-center justify-center hidden'}>
          <li><Link to={'/'} className='mx-2 md:mt-0 mt-5'>Home</Link></li>
          <li><Link to={'/all-books'} className='mx-2 md:mt-0 mt-3'>Books</Link></li>
          <li><Link to={'/careers'} className='mx-2 md:mt-0 mt-3'>Careers</Link></li>
          <li><Link to={'/contact'} className='mx-2 md:mt-0 mt-3'>Contact</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Header
