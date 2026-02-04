import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faEye } from '@fortawesome/free-solid-svg-icons'
import { ViewjobDetailsAPI } from '../../Services/allAPI'
import { applyJobAPI } from '../../Services/allAPI'
import { toast } from 'react-toastify'

function Careers() {
  const [modalstatus, setmodalstatus] = useState(false)
  const [alljobs, setAlljobs] = useState([])
  const [serachKey, setSerachKey] = useState("")
  console.log(serachKey);

  const [appliactionDetails, setApplicationDetails] = useState({
    fullname: "",
  
    qualification: "",
    email: "",
    phone: "",
    coverLetter: "",
    resume: ""

  })
  console.log(appliactionDetails);
  // create the state for holding jotitle and loaction
  const [jobTitle, setJobTitle] = useState("")
  const [location, setJobLocation] = useState("")
  console.log(jobTitle, location);

  const getJobs = async () => {
    const token = sessionStorage.getItem("token")
    console.log(token);
    const reqHeader = {
      'authorization': `Beare ${token}`
    }
    try {
      const result = await ViewjobDetailsAPI(serachKey, reqHeader)
      console.log(result); // { data: Array(4), status: 200, statusText: 'OK', headers: AxiosHeaders, config: { …}, …}

      if (result.status == 200) {
        setAlljobs(result.data)

      }

    }
    catch (err) {
      console.log(err);

    }

  }

  useEffect(() => {
    getJobs()
  }, [serachKey])

  // apply job modal
  const handleSubmit = async () => {
    console.log(jobTitle, location);
  

    // destructed all key if data 
    const { fullname,  qualification, email, phone, coverLetter, resume } = appliactionDetails
    if (fullname && qualification && email && phone && coverLetter && resume) 
      {

      const reqBody=new FormData()
      for(let key in appliactionDetails){
        reqBody.append(key,appliactionDetails[key])
      }
      reqBody.append("jobTitle", jobTitle)
      reqBody.append("location", location)


      const token = sessionStorage.getItem("token")
      console.log(token);
      const reqHeader = {
        'authorization': `Beare ${token}`
      }
     

      try {
        const result = await applyJobAPI(reqBody,reqHeader)
        console.log(result);
        if(result.status==200){
         toast.success("Application submiiteed completely")
         setmodalstatus(false)
         handleReset()
        }
        else if (result.status == 409){
          toast.info(result.response.data)
          setmodalstatus(false)
          handleReset()
        }
        else{
          toast.warning("something went wrong")
          setmodalstatus(false)
          handleReset()
        }
        


      }
      catch (err) {
        console.log(err);

      }
    }
   else {
      toast.warning("Fill the form completely.....")
    }


  
  }

  const handleReset = () => {
    setApplicationDetails({
      fullname: "",
      jobTitle: "",
      location: "",
      qualification: "",
      email: "",
      phone: "",
      coverLetter: "",
      resume: ""
    })
    document.getElementById("fileType").value=""
  }

  const openModal = (title, location) => {
    setmodalstatus(true)
    setJobTitle(title)
    setJobLocation(location)

  }

  return (
    <div>
      <Header />
      <div className='md:px-40 p-5'>
        <div className='text-center my-5'>
          <h1 className='text-2xl font-bold'>Careers</h1>
          <button onClick={() => setmodalstatus(true)}>
            <FontAwesomeIcon icon={faEye} className='justify-end' /></button>
          <div className='mt-3'>
            <p className='text-justify text-center'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Corrupti delectus, sed repellat odit omnis totam aliquid ipsa voluptatum placeat nesciunt, officiis soluta eum autem explicabo distinctio officia! Cum, necessitatibus ipsum. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima, nobis dolorem consequatur dolorum maxime odit est nisi magni quos blanditiis praesentium libero numquam magnam et. Sint ea labore reprehenderit omnis.</p>
          </div>
        </div>

        <div className='my-10'>
          <h1 className='text-2xl font-bold'>Currents Openings</h1>
          <div className='my-5 w-full justify-center flex'>
            <input onChange={(e) => setSerachKey(e.target.value)} type="text" placeholder='Job title ' className='bg-white 
           rounded p-2 w-80 placeholder-gray-500 my-3'/>
            <button className='bg-green-800 text-white mt-3 h-full rounded p-2'>Serach</button>
          </div>
        </div>
        {/* job post */}
        {alljobs.length > 0 ?
          alljobs.map(job => (
            <div className='border border-gray-500 p-5  md:mx-20 shadow my-5 '>
              <div className='flex my-5'>
                <div className='w-full '>
                  <h2 className='text-2xl  '>{job.title}  </h2>
                  <br />

                </div>
                <button onClick={() => openModal(job.title, job.location)} className=' bg-blue-800 p-2 text-white flex items-center  ms-3 rounded'>Apply
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='ms-1' />
                </button>
              </div>

              <p className='text-lg my-2'><FontAwesomeIcon icon={faLocationDot} className='text-blue-700' />Calicut
              </p>
              <p className='text-md my-2'>Job type:{job.jobType}</p>
              <p className='text-md my-2'>salary:{job.salary}</p>
              <p className='text-md my-2'>Qualification:{job.qualification}</p>
              <p className='text-md my-2'>Experience:{job.experience}</p>

              <p className='text-md ny-2'>Description:{job.description}
              </p>

            </div>

          ))
          :
          <p>Loading.....</p>

        }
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
                  <input type="text" onChange={(e) => setApplicationDetails({ ...appliactionDetails, fullname: e.target.value })}
                    value={appliactionDetails.fullname} placeholder="Full name" className="border border-gray-300 rounded px-3 py-2 w-full" />
                  <input type="text" placeholder="Qualification"
                    className="border border-gray-300 rounded px-3 py-2 w-full"
                    onChange={(e) => setApplicationDetails({ ...appliactionDetails, qualification: e.target.value })}
                    value={appliactionDetails.qualification} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <input type="email" placeholder="Email ID" className="border border-gray-300 rounded px-3 py-2 w-full"
                    onChange={(e) => setApplicationDetails({ ...appliactionDetails, email: e.target.value })}
                    value={appliactionDetails.email} />
                  <input type="tel" placeholder="Phone" className="border border-gray-300 rounded px-3 py-2 w-full"
                    onChange={(e) => setApplicationDetails({ ...appliactionDetails, phone: e.target.value })}
                    value={appliactionDetails.phone} />
                </div>

                <textarea placeholder="Cover Letter" className="border border-gray-300 rounded px-3 py-2 w-full h-24 mb-4"
                  onChange={(e) => setApplicationDetails({ ...appliactionDetails, coverLetter: e.target.value })}
                  value={appliactionDetails.coverLetter}
                ></textarea>

                <div className="mb-4 flex items-center border border-gray-300 rounded">
                  <label className="bg-gray-200 text-gray-700 px-4 py-2 cursor-pointer">
                    Choose File
                    <input type="file" className="hidden" id='fileType'
                      onChange={(e) => setApplicationDetails({ ...appliactionDetails,resume: e.target.files[0] })}
                       />
                  </label>
                  <p className="px-3 text-gray-500 text-sm"> {appliactionDetails.resume ? appliactionDetails.resume.name : "No file chosen"}</p>
                </div>

                <div className="flex justify-end gap-4">
                  <button type="reset" onClick={handleReset} className="bg-yellow-400 text-black px-6 py-2 rounded">Reset</button>
                  <button type="submit" onClick={handleSubmit} className="bg-green-700 text-white px-6 py-2 rounded">Submit</button>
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

export default Careers
