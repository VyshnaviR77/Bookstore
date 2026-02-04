import React, { useContext } from 'react'
import Header from '../../Users/components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { homeBooksAPI } from '../../Services/allAPI'
import { useState, useEffect } from 'react'
import { serachkeyContext } from '../../context/Contextshare'
import { toast } from 'react-toastify'

function Home() {
  const [homeBook, sethomeBook] = useState([])
  console.log(homeBook);
  const navigate = useNavigate()
  const { serachkey, setSearchkey } = useContext(serachkeyContext)

  console.log(serachkey);


  const getHomeBooks = async () => {
    console.log("inside displayallbooks");


    try {
      const result = await homeBooksAPI()
      console.log(result);
      if (result.status === 200) {
        sethomeBook(result.data);
      }

    }
    catch (err) {
      console.log(err);

    }

  }
  // serach working
  const handleSearch = () => {
    const token = sessionStorage.getItem("token")
    if (serachkey == "") {
      toast.warning(" plsease Enter the title of the book")
    }
    else if (!token) {
      toast.warning(" plsease login")
      navigate('/login')
    }
    else if (serachkey && token) {
      navigate("/all-books")
    }
    else {
      toast.error('somethong went wrong')
    }


  }
  useEffect(() => {
    setSearchkey("")
    getHomeBooks()

  }, [])


  return (
    <div>
      <Header />
      {/* landing Page */}
      <div className=' text-white bg-[url(/background-image.svg)]  bg-cover '
        style={{ height: "800px" }}>
        <div style={{ height: "800px", backgroundColor: "rgba(0,0,0,0.5)" }}
          className='flex items-center justify-center flex-col '>
          <h1 className='text-5xl font-bold mb-5'>Wonderful Gifts</h1>
          <p className='font-bold '> Give your family and friends a book</p>
          <div className='mt-9'>
            <input type="text"
              placeholder='Serach Box' className='bg-white w-100 p-3 placeholder-gray-500 rounded-3xl text-gray-800'
              onChange={(e) => setSearchkey(e.target.value)} />
            <FontAwesomeIcon icon={faMagnifyingGlass} className='text-gray-500' style={{ marginLeft: '-40px' }}
              onClick={handleSearch} />
          </div>
        </div>

      </div>
      {/* arrival */}
      <div className='flex flex-col items-center justify-center'>
        <h3 className='font-bold text-2xl'>NEW ARRIVAL</h3>
        <p className='font-bold text-3xl'>Expore our Lastest Collection </p>

        <div className="grid grid-cols-4  width-full mt-5">
          {homeBook.length > 0 ?

            homeBook?.map(book => (
              <div className='p-3'>
                <div className='shadow py-3 rounded'>
                  <img src={book.ImgeUrl} alt="" width={"450px"} height={"450px"} />
                  <div className='flex items-center justify-center flex-col mt-3'>
                    <p className='text-blue-400 text-xl'>{book.title}</p>
                    <p className='text-xl'>{book.author}</p>
                    <p>${book.price}</p>
                  </div>
                </div>
              </div>

            )

            ) :
            <p>loading</p>
          }



        </div>
        <div className='text-center my-5'>
          <Link to='/all-books' className='bg-blue-900 p-3 text-white hover:white'>
            <button className='btn w-25'>Explore</button> </Link>
        </div>
      </div>

      {/* author */}
      <div className='grid grid-cols-2 my-5 p-5 gap-10 ms-9'>
        <div className='text-center'>
          <h1 className='text-lg font-bold'>FEATURED AUTHORS</h1>
          <h1 className='text-lg font-bold'>Captivates with every word</h1>

          <div className='flex flex-col items-center mt-6 justify-center'>
            <p className='text-justify my-5 text-500'>  Authors in a bookstore application are the visionaries behind the books that fill the shelves, each contributing their own unique voice, creativity, and perspective to the world of literature. Whether writing fiction, non-fiction, poetry, or educational works, authors bring stories, ideas, and knowledge to life in ways that resonate with readers of all backgrounds.</p>



            <p className='text-justify my-5 text-500'> Their work spans a wide array of genres, from thrilling mysteries and heartwarming romances to thought-provoking memoirs and insightful self-help books. Through their words, authors not only entertain and inform but also inspire and challenge readers to think deeply, reflect, and grow. In a bookstore application, authors' works become accessible to readers everywhere, offering a diverse and rich tapestry of voices and experiences, all of which contribute to the evolving landscape of modern literature.</p>

          </div>

        </div>
        <div>
          <img src="/author-image.png" alt="" />
        </div>

      </div>

      {/* testimony */}
      <div className='flex flex-col items-center my-5 p-5 md:px-20 justify-center'>
        <div className="text-center">
          <h1 className='text-lg font-bold'> TESTIMONIALS</h1>
          <h1 className='text-lg font-bold'> See What Others Are Saying</h1>
          <div className='flex flex-col items-center my-5 justify-center'>
            <img src="/user_icon.png" alt="" />

          </div>
        </div>
        <div className='text-center'>
          <h1 className='my-3 font-bold'>  Treesa Joseph</h1>
          <p className='text-justify'> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consectetur impedit distinctio similique ea voluptas. Optio fuga magni, enim, molestiae nemo molestias deserunt reprehenderit reiciendis qui cupiditate, velit similique mollitia! Expedita. Lorem ipsum dolor sit amet consectetur adipisicing elit Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod dolore error, sapiente necessitatibus suscipit, aperiam, odio fuga excepturi ab minus quasi facilis mollitia ullam delectus quaerat aliquam! Esse, nihil exercitationem!</p>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Home
