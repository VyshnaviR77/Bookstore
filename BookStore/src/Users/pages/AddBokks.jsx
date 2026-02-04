import React, { useContext, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { allBooksAPI } from '../../Services/allAPI'
import { useEffect } from 'react'
import { serachkeyContext } from '../../context/Contextshare'
function AddBokks() {
  // for contextshare 
  const { serachkey, setSearchkey } = useContext(serachkeyContext)

  console.log(serachkey);

  const [gettoken, setgettoken] = useState("")
  const [listStatus, setListstatus] = useState(false)

  const [allbooks, setAllBooks] = useState([])
  console.log(allbooks);
  // dummpyfor books filter
  const [dummpyAllBooks, setDummpAllBooks] = useState("")

  const getAllBooks = async () => {
    console.log("inside getallbooks");
     const token = sessionStorage.getItem("token")
    const reqHeader = {
      'authorization': `Beare ${token}`
    }

    try {
      const result = await allBooksAPI(serachkey, reqHeader)
      console.log(result);

      if (result.status === 200) {
        setAllBooks(result.data);
        setDummpAllBooks(result.data)
      }
      


    }
    catch (err) {
      console.log(err);

    }

  }
  useEffect(() => {
    setgettoken(sessionStorage.getItem("token"))
    getAllBooks()

  }, [serachkey])

  const filter = (cat) => {

    setAllBooks(dummpyAllBooks.filter(book => book.category.toLowerCase() == cat.toLowerCase())
    )
  }

  return (
    <div>
      <Header />
      {gettoken ?
        (
          <>
        <div className='flex flex-col items-center justify-center'>
          <h1 className='text-2xl font-bold'>Collections</h1>
          <div className='flex my-5 w-full justify-center '>
            <input type="text"
              placeholder='Serach By Title'
              className='bg-white 
           rounded p-2 w-80 placeholder-gray-500 my-3'
              onChange={(e) => setSearchkey(e.target.value)} />
            {/* <button  className='bg-blue-500 text-white mt-3 h-full rounded p-2'>Serach</button> */}
          </div>
        </div>

      {/* grid */}
      <div className='grid grid-cols-4 md:px-10'>
        {/* filter */}
        <div className='col-span-1'>
          <h1 className='text-xl'>Filters</h1>

          <div className='md:hidden flex justify-between items-centre'>
            <button onClick={() => setListstatus(!listStatus)}>
              <FontAwesomeIcon icon={faBars} className='text-2xl' /></button>


          </div>

          <div className={listStatus ? 'block px-3' : 'md:block hidden'}>


            <div className='mt-3 '>
              <label className="flex items-center gap-2">
                <input onClick={() => filter('literary-fiction')} type="radio" name="genre" value="literary-fiction" />
                Literary Fiction
              </label>

              <label className="flex items-center gap-2">
                <input onClick={() => filter('romantic')} type="radio" name="genre" value="romantic-novels" />
                Romantic Novels
              </label>

              <label className="flex items-center gap-2">
                <input onClick={() => filter('philosophy')} type="radio" name="genre" value="philosophy" />
                Philosophy
              </label>

              <label className="flex items-center gap-2">
                <input onClick={() => filter('mystery-thriller')} type="radio" name="genre" value="mystery-thriller" />
                Mystery/Thriller
              </label>

              <label className="flex items-center gap-2">
                <input onClick={() => filter('self-help')} type="radio" name="genre" value="self-help" />
                Self-help
              </label>

              <label className="flex items-center gap-2">
                <input onClick={() => filter('politics')} type="radio" name="genre" value="politics" />
                Politics
              </label>
              <label className="flex items-center gap-2">
                <input onClick={() => filter('novel')} type="radio" name="genre" value="politics" />
                Novel
              </label>
              <label className="flex items-center gap-2">
                <input onClick={getAllBooks} type="radio" name="genre" value="no-filter" />
                No Filter
              </label>
            </div>
          </div>
        </div>


        {/* merge two cols using span */}
        {/* display books */}
        <div className='col-span-3'>
          <div className="grid-cols-4 md:grid gap-1 gap-5">
            {/* first  */}

            {
              allbooks.length > 0 ?
                allbooks.map(items => (
                  <div hidden={items?.status == "pending" || items?.status == "sold"} className='shadow py-3 rounded' style={{ height: "400px" }}>
                    <Link to={'/books/:id/view'}> <div className="flex justify-center">
                      <img
                        src={items.ImgeUrl}
                        alt=""
                        width="150"
                        height="150"
                        className="object-cover"
                      />
                    </div></Link>
                    <div className='flex items-center text-center justify-center flex-col mt-3'>
                      <p className='text-blue-400 text-xl'>{items.title}</p>
                      <p className='text-xl'>{items.author} </p>
                      <p>${items.price}</p>
                      <Link to={`/books/${items._id}/view`}>
                        <button className='text-black-400 bg-green-500 rounded'>View Details</button>
                      </Link>
                    </div>
                  </div>

                ))

                :
                <p>No Books get</p>
            }


          </div>


        </div>
      </div>
          </>
          )
      :
      (<div className='min-h-screen  flex flex-col justify-center'>
        <img src="" alt="" />
        <p>Plsease Login</p>
      </div>)
      }
      <Footer />
    </div>
  )
}

export default AddBokks
