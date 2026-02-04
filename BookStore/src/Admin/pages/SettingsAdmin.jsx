import React, { useState, useEffect, useContext } from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import SERVER_URL from '../../Services/Server_url'
import { updateAdminAPI } from '../../Services/allAPI'
import { toast } from 'react-toastify'
import {adminProfileUpdateStatusContext } from '../../context/Contextshare'

function SettingsAdmin() {

  const [userData, setUserData] = useState({
    username: "",
    password: "",
    confirmpwd: "",
    profile: ""

  })
  console.log(userData);


  const [exitingProfile, setExitingProfile] = useState('')

  const { setadminProfileUpdateStatus }= useContext(adminProfileUpdateStatusContext)



  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserData({
      username: user.username, password: user.password, confirmpwd: user.password
    })
    setExitingProfile(user.profile)
  }, [])

  const [preview, setPreview] = useState("")
  console.log(preview); //blob:http://localhost:5173/50e21656-1c90-408a-b143-7da8cf40f395

  const handleimgAdd = async (e) => {


    setUserData({ ...userData, profile: e.target.files[0] })
    const url = URL.createObjectURL(e.target.files[0])
    console.log(e.target.files[0])
    setPreview(url)

  }

  const handleReset = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserData({
      username: user.username, password: user.password, confirmpwd: user.password
    })
    setExitingProfile(user.profile)
    console.log(user);
    setPreview("")
    

  }
  const handleupdate = async () => {
    const { username, password, confirmpwd } = userData
    if (username && password && confirmpwd) {
      if (password != confirmpwd) {
        toast.warning("password must watch")
      }


      else {
        const token = sessionStorage.getItem("token")
        const reqHeader = {
          'authorization': `Beare ${token}`
        }
        // new image added then update
        if (preview) {
          const reqBody = new FormData()
          for (let key in userData) {
            reqBody.append(key, userData[key])

          }
          const result = await updateAdminAPI(reqBody, reqHeader)
          console.log(result); //{data: {…}, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
          // new data store to sessionstorage
          if (result.status == 200) {
            toast.success("profile upadted")
            sessionStorage.setItem("user", JSON.stringify(result.data))
            setadminProfileUpdateStatus(result.data)
          }

        }
        // if without new profile upadtion
        else {
          const result = await updateAdminAPI(userData, reqHeader)
          console.log(result); //{data: {…}, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
          sessionStorage.setItem("user", JSON.stringify(result.data))
          setadminProfileUpdateStatus(result.data)

        }

      }
    }
    else {
      toast.warning("Fill the form completely")
    }

  }
  return (
    <div>
      <AdminHeader />
      <div className=' flex flex-col md:grid grid-cols-4 '>
        <div className='md:col-span-1   flex justify-center items-center '>
          <AdminSidebar />
        </div>


        <div className='md:col-span-3 p-4'>

          <div className='mt-10'>
            <h1 className='text-2xl font-bold text-center '>Settings</h1>
            <div className="md:grid md:grid-cols-4 mt-5 gap-20">
              <div className='md:col-span-1'>
                <div>
                  <p className='mt-10 text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi, eligendi asperiores! Nam aliquam culpa molestias animi consequatur! Esse, architecto provident vero eligendi, maiores minus quia, asperiores nesciunt itaque doloremque molestiae?</p>
                  <br />
                  <p className='mt-6 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis id maxime quia asperiores in cupiditate voluptatum quisquam nemo vitae odio, facilis aperiam. Ipsum incidunt labore asperiores! Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed neque, facilis?</p>
                </div>
              </div>

              <div className='col-span-3'>

                <div className="flex items-center flex-col gap-6 bg-blue-100 rounded shadow mt-4 p-6">
                  <div >
                    {/* created a label while clicking choose a file opens */}
                    <label htmlFor="adminPic">
                      {
                        exitingProfile == "" ?
                          <img src={preview ? preview : "user_icon.png"} alt="" style={{ width: "100px", height: '100px', borderRadius: "50%" }} className='rounded border border-white-500' />


                          :
                          <img src={preview ? preview : `${SERVER_URL}/uploads/${exitingProfile}`} alt="" style={{ width: "100px", height: '100px', borderRadius: "50%" }} className='rounded border border-white-500' />

                      }

                    </label>
                    <input onChange={(e) => handleimgAdd(e)} type="file" className='hidden' id='adminPic' />
                  </div>


                  <div className='flex flex-col w-100   gap-4'>
                    <input type="text" placeholder='Username'
                      onChange={(e) => setUserData({ ...userData, username: e.target.value })} value={userData.username} className=' border p-2 rounded bg-white placeholder-gray-500' />
                    <input type="password" placeholder='password '
                      onChange={(e) => setUserData({ ...userData, password: e.target.value })} value={userData.password} className=' border p-2 rounded bg-white placeholder-gray-500' />
                    <input type="password" placeholder='Confirm password' className='border p-2 rounded bg-white placeholder-gray-500'
                      onChange={(e) => setUserData({ ...userData, confirmpwd: e.target.value })} value={userData.confirmpwd} />

                  </div>
                  <div className='flex flex-row  items-center gap-4'>
                    <button className='bg-yellow-500 p-2 rounded w-50' onClick={handleReset}>Reset</button>
                    <button className='bg-green-500 p-2 rounded w-50' onClick={handleupdate}>Update</button>

                  </div>



                </div>

              </div>
            </div>
          </div>
        </div>


      </div>



      <Footer />
    </div>
  )
}

export default SettingsAdmin
