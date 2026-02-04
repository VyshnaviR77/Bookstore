import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import { Link } from 'react-router-dom'
import { getAdminBookAPI } from '../../Services/allAPI'
import { approvedAdminBookAPI } from '../../Services/allAPI'
import { getAllUsersAPI } from '../../Services/allAPI'

function ResourceAdmin() {
  const [booklist, setBooklist] = useState(true)
  const [usersStatus, setusersStatus] = useState(false)
  const [adminBooks, setAdminBooks] = useState([])
  const [allusers, setAllUsers] = useState([])

  const displayadminBooks = async () => {
    console.log("inside getadminbooks");
    const token = sessionStorage.getItem("token")

    const reqHeader = {
      'authorization': `Beare ${token}`
    }
    try {
      const result = await getAdminBookAPI(reqHeader)
      console.log(result);


      if (result.status === 200) {
        setAdminBooks(result.data);

      }


    }
    catch (err) {
      console.log(err);

    }
  }

  const approvedBooks = async (id) => {
    console.log("inside approvedadminbooks");
    const token = sessionStorage.getItem("token")

    const reqHeader = {
      'authorization': `Beare ${token}`
    }
    try {
      const result = await approvedAdminBookAPI(id, reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAdminBooks(result.data)
        // displayadminBooks()  approved reflect

      }

    }
    catch (err) {
      console.log(err);


    }


  }

  const handleUser = () => {
    setBooklist(false)
    setusersStatus(true)
    getAllUser()
  }



  const getAllUser = async () => {
    console.log("inside getallusers");

    const token = sessionStorage.getItem("token")

    const reqHeader = {
      'authorization': `Beare ${token}`
    }

    try {
      const result = await getAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAllUsers(result.data)


      }

    }
    catch (err) {
      console.log(err);


    }

  }

  useEffect(() => {
    displayadminBooks(),
      getAllUser()
  }, [])

  return (
    <div>
      <AdminHeader />
      <div className=' flex flex-col md:grid grid-cols-4 '>
        <div className='md:col-span-1   flex justify-center items-center '>
          <AdminSidebar />
        </div>

        <div className='col-span-3'>
          <h1 className='text-2xl text-center font-bold my-10 '>Careers</h1>

          <div className='md:px-40 mt-10'>
            <div className='md:px-40'>
              {/* tabs */}
              <div className='flex items-center justify-center my-5'>


                <p onClick={() => { setBooklist(true); setusersStatus(false) }}
                  className={booklist ? 'text-blue-700 p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer ' :
                    'p-4 border-b  border-gray-200 cursor-pointer '}>Book List</p>
                <p onClick={handleUser}
                  className={usersStatus ? 'text-blue-700 p-4 border-gray-200 border-t  border-1 border-r rounded cursor-pointer '
                    : 'p-4 border-b  border-gray-200 cursor-pointer '}>Users</p>
              </div>
            </div>

            {/* users contents */}
            <div>
              {
                usersStatus &&
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full mt-5 p-5'>

                  {
                    allusers.length > 0 ?
                      allusers.map(user => (

                        <div className='shadow p-5 border rounded bg-gray-300 border flex flex-col w-full overflow-hidden' >
                          <p className='text-center text-red-400 '>{user._id}</p>
                          <div className='grid grid-cols-2 gap-4'>
                            <div className=''>
                              <img alt="" style={{ width: "80px", height: "80px", borderRadius: "50%" }}
                                src={user?.profile == "" ? "user_icon.png" : user.profile}
                                className='h-50 w-50' />
                            </div>
                            <div className='flex flex-col'>
                              <p className='font-bold text-gray-800'>{user.username}</p>
                              <p className='text-sm text-gray-600'>{user.email}</p>
                            </div>

                          </div>
                        </div>

                      ))
                      :
                      <p>No users</p>




                  }
                </div>



              }
            </div>

            {/* booklist */}
            {
              booklist &&

              <div className="grid-cols-4 md:grid gap-8 p-5">
                {/* first  */}

                {
                  adminBooks.length > 0 ?
                    adminBooks.map(book => (


                      <div className={
                        book.status === "sold"
                          ? "opacity-50 shadow py-3 rounded border border-white-800"
                          : "shadow py-3 rounded border border-white-800"
                      } style={{ height: "450px" }}>
                        <Link to={'/books/:id/view'}> <img src={book?.ImgeUrl} alt="" /></Link>
                        <div className='flex items-center text-center justify-center flex-col mt-3'>
                          <p className='text-blue-400 text-xl'> {book?.title}</p>
                          <p className='text-xl'> {book?.author}</p>
                          <p>{book?.price}</p>
                          {
                            book?.status == "pending" &&
                            <button onClick={() => approvedBooks(book?._id)}
                              className='text-white-800 bg-green-800 w-full hover:border hover:border-green-800 hover:text-white-800
                             rounded'>Approved</button>
                          }

                          {
                            book?.status == "Approved" &&
                            <img src="https://thumbs.dreamstime.com/b/d-check-icon-done-mark-tick-vector-button-isolated-realistic-plastic-style-checklist-checkmark-symbol-sign-selection-321616556.jpg"
                              alt="" width={"50px"} />
                          }
                        </div>

                      </div>

                    ))




                    :
                    <p>No Books get</p>

                }

              </div>
            }


          </div>

        </div>




      </div>
      <Footer />
    </div>
  )
}

export default ResourceAdmin

