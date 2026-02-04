import React, { useState, useEffect } from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSidebar from '../components/AdminSidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { jobListAPI } from '../../Services/allAPI'
import { toast } from 'react-toastify'
import { ViewjobDetailsAPI } from '../../Services/allAPI'
import { deletejobDetailsAPI } from '../../Services/allAPI'
import { getAllAppAPI } from '../../Services/allAPI'
import { Link } from 'react-router-dom'
import SERVER_URL from '../../Services/Server_url'

function Careeradmin() {

  const [jobPost, setJobpost] = useState(true)
  const [viewApplicant, setviewApplicant] = useState(false)
  const [modalstatus, setmodalstatus] = useState(false)
  const [jobDetails, setJobDetails] = useState({
    title: "",
    location: "",
    jobType: "",
    salary: "",
    qualification: "",
    experience: "",
    description: ""
  })
  console.log(jobDetails);

  const [viewjob, setViewJob] = useState([])
  const [addjob, setAddJob] = useState(false)

  const [serachKey, setSerachKey] = useState("")
  console.log(serachKey);

  const [getusers, setGetUsers] = useState([])
  // viewjob detaisl
  const viewJobdetails = async () => {
    console.log("inside displayJob details");
    const token = sessionStorage.getItem("token")

    const reqHeader = {
      'authorization': `Beare ${token}`
    }

    try {
      const result = await ViewjobDetailsAPI(serachKey, reqHeader)
      console.log(result);  //{data: Array(4), status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
      if (result.status == 200) {
        setViewJob(result.data)
      }

    }
    catch (err) {
      console.log(err);

    }
  }
  useEffect(() => {
    viewJobdetails()
    getApplicants()

  }, [addjob, serachKey])
  

  const getJobDetails = async () => {
    const { title, location, jobType, salary, qualification, experience, description } = jobDetails
    if (title && location && jobType && salary && qualification && experience && description) {
      const token = sessionStorage.getItem("token")
      console.log(token);


      const reqHeader = {
        'authorization': `Beare ${token}`
      }
      try {
        const result = await jobListAPI(jobDetails, reqHeader)
        console.log(result); //{data: {…}, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
        if (result.status === 200) {
          setJobDetails(result.data)
          setmodalstatus(false)
          toast.success("job already successfully")
          handleReset()
          setAddJob(!addjob)
        }
        else if (result.status === 404) {
          toast.info(result.response.data)
          handleReset()
        }
        else {
          toast.error("something went wrong")
          handleReset()
        }


      }
      catch (err) {
        console.log(err);

      }

    }

  }

  // delete
  const handleDelete = async (id) => {
    console.log("inside deleteJob");

    const token = sessionStorage.getItem("token")
    console.log(token);
    const reqHeader = {
      'authorization': `Beare ${token}`
    }

    try {
      const result = await deletejobDetailsAPI(id, reqHeader)
      console.log(result);  //{data: {…}, status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
      if (result.status == 200) {
        toast.success("Job deleted successfully")

        setViewJob()
      }


    }
    catch (err) {
      console.log(err);
      toast.error("failed")
    }
  }


  const handleReset = () => {
    setJobDetails({
      title: "",
      location: "",
      jobType: "",
      salary: "",
      qualification: "",
      experience: "",
      description: ""

    })

  }

  const getApplicants = async () => {
    console.log("inside getapplicants");

    const token = sessionStorage.getItem("token")
    console.log(token);


    const reqHeader = {
      'authorization': `Beare ${token}`
    }

    try {
      const result = await getAllAppAPI(reqHeader)
      console.log(result); //{data: Array(4), status: 200, statusText: 'OK', headers: AxiosHeaders, config: {…}, …}
      if (result.status == 200) {
        setGetUsers(result.data)
      }


    }
    catch (err) {
      console.log(err);

    }

  }

  return (
    <div>
      <AdminHeader />
      <div className=' flex flex-col md:grid grid-cols-4 '>
        <div className='md:col-span-1 gap-10   flex justify-center items-center '>
          <AdminSidebar />
        </div>

        <div className='col-span-3'>
          <h1 className='text-2xl text-center font-bold my-10 '>Careers</h1>

          <div className='md:px-40 mt-10'>
            <div className='md:px-40'>
              {/* tabs */}
              <div className='flex items-center justify-center my-5'>


                <p onClick={() => { setJobpost(true); setviewApplicant(false) }}
                  className={jobPost ? 'text-blue-700 p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer ' :
                    'p-4 border-b  border-gray-200 cursor-pointer '}>Job Post</p>
                <p onClick={() => { setJobpost(false); setviewApplicant(true) }}
                  className={viewApplicant ? 'text-blue-700 p-4 border-gray-200 border-t  border-1 border-r rounded cursor-pointer '
                    : 'p-4 border-b  border-gray-200 cursor-pointer '}>view Applicant</p>
              </div>

              {/* serach */}
              <div className='my-5 w-full justify-between items-center flex'>
                <input onChange={(e) => setSerachKey(e.target.value)} type="text" placeholder='Job title ' className='bg-white 
           rounded p-2 w-80 placeholder-gray-500 my-3'/>
                {/* <button className='bg-green-800 text-white h-full rounded ms-1 p-2'>Serach</button> */}
                {viewApplicant &&
                  <button onClick={() => setmodalstatus(true)} className='bg-blue-800 text-white h-full rounded p-2 text-end'>
                    apply job
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='ms-1' />

                  </button>}
              </div>


            </div>
            {/* contents */}

            {/* post content */}

            <div>
              {
                jobPost && (
                  viewjob?.length > 0 ? (
                    viewjob.map(job => (
                      <div key={job._id} className='border border-gray-500 p-5 md:mx-20 shadow my-5'>
                        <div className='flex my-5 items-center'>
                          <div className='w-full '>
                            <h2 className='text-2xl'>{job.title}</h2>
                          </div>
                          <button
                            onClick={() => handleDelete(job?._id)}
                            className='bg-red-800 p-2 text-white flex items-center ms-3 rounded'>
                            Delete
                            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='ms-1' />
                          </button>
                        </div>

                        <p className='text-lg my-2'>
                          <FontAwesomeIcon icon={faLocationDot} className='text-blue-700' />
                          {job.location}
                        </p>
                        <p className='text-md my-2'>Job Type: {job.jobType}</p>
                        <p className='text-md my-2'>Salary: {job.salary}</p>
                        <p className='text-md my-2'>Qualification: {job.qualification}</p>
                        <p className='text-md my-2'>Experience: {job.experience}</p>

                        <p className='text-md ny-2'>Description: {job.description}</p>
                      </div>
                    ))
                  ) : (
                    <p> No jobs .....Loading...</p>
                  )
                )
              }
            </div>


            {
              viewApplicant &&
              <div className='p-10'>
                <table className='w-full my-shadow' >
                  <thead>
                    <tr >
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400'  >Si No</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Job Title</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Name</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Qualification</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Email</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >phone</th>

                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Cover letter</th>
                      <th className='bg-blue-800 text-center p-4 text-white border border-gray-400' >Resume</th>
                    </tr>
                  </thead>
                  {
                    getusers.length > 0 ?
                      getusers.map((item, index) => (
                        <tbody>
                          <tr>
                            <td className='text-center p-2 border border-gray-500'>{index + 1}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.jobTitle}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.fullname}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.qualification}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.email}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.phone}</td>
                            <td className='text-center p-2 border border-gray-500'>{item.coverLetter}</td>
                            <td className='text-center p-2 border border-gray-500'>
                              <Link to={`${SERVER_URL}/pdfuploads/${item?.resume}`} target='_blank' className='text-center p-2 border border-gray-500'>
                                resume
                              </Link>
                            </td>


                          </tr>

                        </tbody>

                      ))
                      :
                      <p>No Applications Found... loading.....</p>
                  }
                </table>
              </div>


            }
          </div>
        </div>

      </div>

      {/* createing moadal */}
      {
        modalstatus && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-gray-500/75"
              onClick={() => setmodalstatus(false)}
            ></div>

            {/* Modal Box */}
            <div className="relative bg-white rounded shadow-lg w-[400px] h-[450px] z-50">
              {/* Modal Header */}
              <div className="bg-black text-white flex justify-between items-center px-4 py-2 rounded-t">
                <h2>Application Form</h2>
                <button onClick={() => setmodalstatus(false)} className="text-white">
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="m-4 p-2 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input onChange={(e) => setJobDetails({ ...jobDetails, title: e.target.value })} value={jobDetails.title} type="text" placeholder="Job Title" className="border border-gray-300 rounded px-3 py-2 w-full" />
                  <input type="text"
                    onChange={(e) => setJobDetails({ ...jobDetails, location: e.target.value })} value={jobDetails.location}
                    placeholder="Loaction" className="border border-gray-300 rounded px-3 py-2 w-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="text"
                    onChange={(e) => setJobDetails({ ...jobDetails, jobType: e.target.value })} value={jobDetails.jobType}
                    placeholder="JobType" className="border border-gray-300 rounded px-3 py-2 w-full" />
                  <input type="text"
                    onChange={(e) => setJobDetails({ ...jobDetails, salary: e.target.value })} value={jobDetails.salary}
                    placeholder="salary" className="border border-gray-300 rounded px-3 py-2 w-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="text"
                    onChange={(e) => setJobDetails({ ...jobDetails, qualification: e.target.value })} value={jobDetails.qualification}
                    placeholder="Qualification" className="border border-gray-300 rounded px-3 py-2 w-full" />
                  <input type="text"
                    onChange={(e) => setJobDetails({ ...jobDetails, experience: e.target.value })} value={jobDetails.experience}
                    placeholder="Experience" className="border border-gray-300 rounded px-3 py-2 w-full" />
                </div>

                <textarea placeholder="Descirption"
                  onChange={(e) => setJobDetails({ ...jobDetails, description: e.target.value })} value={jobDetails.description}
                  className="border border-gray-300 rounded px-3 py-2 w-full h-24 mb-4"></textarea>

                {/* <div className="mb-4 flex items-center border border-gray-300 rounded">
                  <label className="bg-gray-200 text-gray-700 px-4 py-2 cursor-pointer">
                    Choose File
                    <input type="file" className="hidden" />
                  </label>
                  <p className="px-3 text-gray-500 text-sm">No file chosen</p>
                </div> */}

                <div className="flex justify-end gap-4">
                  <button type="reset" onClick={handleReset} className="bg-yellow-400 text-black px-6 py-2 rounded">Reset</button>
                  <button type="submit" onClick={getJobDetails} className="bg-green-700 text-white px-6 py-2 rounded">Add job</button>
                </div>
              </div>
            </div>
          </div>
        )
      }


      <Footer />
    </div>
  )
}

export default Careeradmin
